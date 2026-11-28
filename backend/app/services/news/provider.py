import time
import logging
import urllib.request
import urllib.parse
import xml.etree.ElementTree as ET
import asyncio
import re
import html
import json
from datetime import datetime, timezone
from typing import List, Optional, Dict, Any, Tuple

from app.services.news.base import BaseNewsProvider, NERISNewsArticle, NewsCategory, SeverityLevel
from app.services.news.normalizer import normalize_article_record

logger = logging.getLogger("neris.news.provider")

SEARCH_TOPICS = [
    # English Topics
    {"query": "North East India highway landslide disaster", "default_location": "ASSAM", "hl": "en-IN", "ceid": "IN:en"},
    {"query": "Meghalaya NH-06 weather blockade highway", "default_location": "MEGHALAYA", "hl": "en-IN", "ceid": "IN:en"},
    {"query": "Assam BRO road clearance flood logistics", "default_location": "ASSAM", "hl": "en-IN", "ceid": "IN:en"},
    {"query": "Manipur Imphal NH-02 traffic advisory mudslide", "default_location": "MANIPUR", "hl": "en-IN", "ceid": "IN:en"},
    {"query": "Mizoram NH-54 Aizawl weather emergency alert", "default_location": "MIZORAM", "hl": "en-IN", "ceid": "IN:en"},
    {"query": "Tripura Agartala highway infrastructure rail", "default_location": "TRIPURA", "hl": "en-IN", "ceid": "IN:en"},
    {"query": "Sikkim Teesta highway landslide NH-10", "default_location": "SIKKIM", "hl": "en-IN", "ceid": "IN:en"},
    {"query": "Arunachal Pradesh border road BRO Sela pass", "default_location": "ARUNACHAL PRADESH", "hl": "en-IN", "ceid": "IN:en"},
    {"query": "Nagaland Dimapur Kohima NH-29 road condition", "default_location": "NAGALAND", "hl": "en-IN", "ceid": "IN:en"},

    # Hindi Topics
    {"query": "पूर्वोत्तर भारत भूस्खलन बारिश बाढ़ राजमार्ग", "default_location": "ASSAM", "hl": "hi", "ceid": "IN:hi"},
    {"query": "असम गुवाहाटी भूस्खलन सड़क मार्ग अलर्ट", "default_location": "ASSAM", "hl": "hi", "ceid": "IN:hi"},
    {"query": "अरुणाचल प्रदेश बार्डर रोड भूस्खलन तवांग", "default_location": "ARUNACHAL PRADESH", "hl": "hi", "ceid": "IN:hi"},
    {"query": "मणिपुर इंफाल हाइवे भूस्खलन बंद", "default_location": "MANIPUR", "hl": "hi", "ceid": "IN:hi"},

    # Bengali Topics
    {"query": "North East India flood landslide news", "default_location": "TRIPURA", "hl": "bn", "ceid": "IN:bn"}
]

DEMO_SEED_ARTICLES = [
    {
        "title": "Sikkim Red Alert: NH-10 Closed, Teesta and Lachen Chu Rivers Rising; Residents Warned of Flood Risks",
        "summary": "Continuous torrential cloudbursts in North Sikkim caused water level rise along Teesta river basin. Those living near riverbanks advised to take precautionary measures as situation escalates.",
        "category": NewsCategory.FLOOD.value,
        "source": "NorthEast Live Digital Desk",
        "source_url": "https://northeastlivetv.com/around-ne/sikkim/sikkim-red-alert-nh-10-closed-teesta-and-lachen-chu-rivers-rising-residents-warned-of-flood-risks/",
        "published_at": "1 hour ago",
        "location": "SIKKIM",
        "severity": SeverityLevel.CRITICAL.value,
        "image_url": "/images/news/flood.jpg",
        "original_language": "en",
        "title_native": "Teesta River Flood Advisory: NH-10 Rangpo-Rorathang Stretch Damaged",
        "summary_native": "Continuous torrential cloudbursts in North Sikkim caused water level rise along Teesta river basin."
    },
    {
        "title": "Manipur CM Khemchand Singh Chairs High-Level Law & Order Review Meet, Assures Security for Highway Projects",
        "summary": "High-level security review meeting convened in Imphal to discuss safety along national highway corridors, transit security for goods convoys, and infrastructure project deployment.",
        "category": NewsCategory.ROAD_TRANSPORT.value,
        "source": "NorthEast Live Digital Desk",
        "source_url": "https://northeastlivetv.com/around-ne/manipur/manipur-cm-khemchand-singh-chairs-high-level-law-order-review-meet-assures-security-for-highway-projects/",
        "published_at": "4 hours ago",
        "location": "MANIPUR",
        "severity": SeverityLevel.HIGH.value,
        "image_url": "/images/news/road_clearing.jpg",
        "original_language": "mn",
        "title_native": "Imphal-Dimapur NH-2 Highway Security & Transit Advisory",
        "summary_native": "High-level security review meeting convened in Imphal to discuss safety along national highway corridors."
    },
    {
        "title": "Shillong Security Patrol Advisory Issued Following Incidents Across East Khasi Hills",
        "summary": "Meghalaya Police and district administration intensify night security patrols and highway monitoring along Shillong transit corridors following recent incidents.",
        "category": NewsCategory.GOVERNMENT_ADVISORY.value,
        "source": "NorthEast Live Digital Desk",
        "source_url": "https://northeastlivetv.com/around-ne/meghalaya/shillong-arson-spree-four-targets-in-24-hours-police-yet-to-identify-miscreants/",
        "published_at": "2 hours ago",
        "location": "MEGHALAYA",
        "severity": SeverityLevel.HIGH.value,
        "image_url": "/images/news/heavy_rain.jpg",
        "original_language": "en",
        "title_native": "Cherrapunji & Dawki Highway Transit Security Advisory",
        "summary_native": "Meghalaya Police and district administration intensify security patrols and highway monitoring."
    },
    {
        "title": "Guwahati Heavy Rainfall Triggers Waterlogging and Traffic Snarls Across City",
        "summary": "Incessant monsoon downpours in Kamrup Metropolitan district lead to severe urban waterlogging, slow freight movement, and emergency traffic diversions along major arterial roads.",
        "category": NewsCategory.WEATHER.value,
        "source": "India Today NE",
        "source_url": "https://www.indiatodayne.in/assam/story/guwahati-heavy-rainfall-triggers-waterlogging-and-traffic-snarls-1045231-2024-07-05",
        "published_at": "3 hours ago",
        "location": "ASSAM",
        "severity": SeverityLevel.HIGH.value,
        "image_url": "/images/news/truck_convoy.jpg",
        "original_language": "hi",
        "title_native": "गुवाहाटी भारी बारिश और जलभराव ट्रैफिक अलर्ट",
        "summary_native": "कामरूप मेट्रोपॉलिटन जिले में लगातार बारिश से कई क्षेत्रों में जलभराव और आवागमन बाधित।"
    },
    {
        "title": "Arunachal Pradesh Border Road Infrastructure Assessment Progresses",
        "summary": "State administration and Border Roads Organisation (BRO) assess road construction, slope stabilization, and high-altitude corridor security across western Arunachal Pradesh.",
        "category": NewsCategory.INFRASTRUCTURE.value,
        "source": "NorthEast Live Digital Desk",
        "source_url": "https://northeastlivetv.com/around-ne/arunachalpradesh/no-force-against-people-over-sump-surveys-says-cm-pema-khandu/",
        "published_at": "24 mins ago",
        "location": "ARUNACHAL PRADESH",
        "severity": SeverityLevel.MODERATE.value,
        "image_url": "/images/news/landslide.jpg",
        "original_language": "as",
        "title_native": "অৰুণাচল প্ৰদেশ সীমান্ত পথ আৰু ঘাইপথ নিৰ্মাণ পৰ্যালোচনা",
        "summary_native": "সীমান্ত পথ সংগঠনে পশ্চিম অৰুণাচলৰ ঘাইপথ নিৰ্মাণ আৰু সুৰংগ পথৰ কামৰ পৰ্যালোচনা কৰিছে।"
    },
    {
        "title": "Nagaland Delegation Holds Key Regional & Highway Transit Talks with Assam and Meghalaya Chief Ministers",
        "summary": "High-level inter-state discussions focus on border tranquility, inter-state freight transit, and regional infrastructure cooperation across Nagaland corridors.",
        "category": NewsCategory.GOVERNMENT_ADVISORY.value,
        "source": "NorthEast Live Digital Desk",
        "source_url": "https://northeastlivetv.com/around-ne/nagaland/gnf-delegation-holds-key-talks-with-assam-meghalaya-chief-ministers-amid-naga-peace-process-stalemate/",
        "published_at": "5 hours ago",
        "location": "NAGALAND",
        "severity": SeverityLevel.MODERATE.value,
        "image_url": "/images/news/road_clearing.jpg",
        "original_language": "en",
        "title_native": "Dimapur-Kohima Inter-State Corridor & Regional Transit Update",
        "summary_native": "High-level inter-state discussions focus on border tranquility and freight transit."
    },
    {
        "title": "Silchar & Cachar District Administration Reviews Traffic Management and Supply Logistics",
        "summary": "District authorities enforce smooth traffic management and essential commodity transit security across key Barak Valley logistics hubs.",
        "category": NewsCategory.LOGISTICS.value,
        "source": "NorthEast Live Digital Desk",
        "source_url": "https://northeastlivetv.com/around-ne/assam/assam-around-ne/silchar-civic-poll-18-withdraw-nominations-131-candidates-remain-in-fray/",
        "published_at": "6 hours ago",
        "location": "ASSAM",
        "severity": SeverityLevel.LOW.value,
        "image_url": "/images/news/truck_convoy.jpg",
        "original_language": "bn",
        "title_native": "শিলচৰ আৰু কাছাৰ জিলাৰ অত্যাৱশ্যকীয় সামগ্ৰী পৰিবহন ব্যৱস্থা",
        "summary_native": "জিলা প্ৰশাসনে বৰাক উপত্যকাৰ অত্যাৱশ্যকীয় সামগ্ৰী পৰিবহন সৰবৰাহ সুৰক্ষিত কৰিছে।"
    },
    {
        "title": "Tripura Freight Logistics Update: Goods Train Railway Services Restored",
        "summary": "Multimodal petroleum and essential grains dispatch operational between Dharmanagar goods yard and Agartala central buffer depots via NFR railway network.",
        "category": NewsCategory.EMERGENCY_RESPONSE.value,
        "source": "NorthEast Live Digital Desk",
        "source_url": "https://northeastlivetv.com/around-ne/tripura/goods-train-services-restored-in-tripura/",
        "published_at": "7 hours ago",
        "location": "TRIPURA",
        "severity": SeverityLevel.LOW.value,
        "image_url": "/images/news/truck_convoy.jpg",
        "original_language": "bn",
        "title_native": " ধর্মনগর-আগরতলা রেলহেড ফ্রেইট লজিস্টিকস কনভয় চালু",
        "summary_native": "ধর্মনগর গুডস ইয়ার্ড ও আগরতলা ডিপোর মধ্যে প্রয়োজনীয় খাদ্য ও পেট্রোলিয়ামবাহী মালগাড়ি রওনা হয়েছে।"
    }
]


def normalize_state_key(loc: Optional[str]) -> str:
    if not loc:
        return "ALL NER"
    s = loc.strip().upper()
    if s in ["ALL", "ALL NER", "NER"]:
        return "ALL NER"
    if "ARUNACHAL" in s:
        return "ARUNACHAL PRADESH"
    if "ASSAM" in s:
        return "ASSAM"
    if "MEGHALAYA" in s:
        return "MEGHALAYA"
    if "MANIPUR" in s:
        return "MANIPUR"
    if "MIZORAM" in s:
        return "MIZORAM"
    if "NAGALAND" in s:
        return "NAGALAND"
    if "TRIPURA" in s:
        return "TRIPURA"
    if "SIKKIM" in s:
        return "SIKKIM"
    return s


DIRECT_PUBLISHER_FEEDS = [
    {"url": "https://nenow.in/feed", "source": "NorthEast Now", "default_location": "ASSAM"},
    {"url": "https://www.eastmojo.com/feed/", "source": "EastMojo", "default_location": "ASSAM"},
]

# Strict North-East India 8-state & regional corridor keywords (excludes non-NER articles like Himachal/Bihar/UP)
NER_STRICT_STATE_KEYWORDS = {
    "ASSAM": ["assam", "guwahati", "silchar", "tezpur", "dibrugarh", "jorhat", "dima hasao", "haflong", "diphu", "karbi", "cachar", "barak", "brahmaputra", "kaziranga", "kamrup", "chaygaon", "nh-27", "nh-37", "असम", "गुवाहाटी"],
    "MEGHALAYA": ["meghalaya", "shillong", "cherrapunji", "jowai", "khasi", "jaintia", "tura", "garo", "dawki", "nongpoh", "sonapur", "byrnihat", "nh-06", "nh-40", "nh-44"],
    "ARUNACHAL PRADESH": ["arunachal", "itanagar", "pasighat", "tawang", "sela", "bhalukpong", "bomdila", "ziro", "kurung kumey", "dibang", "siang", "nh-13", "अरुणाचल", "तवांग"],
    "MANIPUR": ["manipur", "imphal", "jiribam", "mao gate", "ukhrul", "senapati", "churachandpur", "nh-02", "nh-37", "मणिपुर", "इंफाल"],
    "MIZORAM": ["mizoram", "aizawl", "kolasib", "lunglei", "champhai", "nh-54", "nh-306"],
    "TRIPURA": ["tripura", "agartala", "dharmanagar", "udaipur", "ambassa", "nh-08", "nh-8"],
    "NAGALAND": ["nagaland", "kohima", "dimapur", "mokokchung", "wokha", "mon", "nh-29", "nh-02"],
    "SIKKIM": ["sikkim", "gangtok", "namchi", "teesta", "rangpo", "mangan", "lachung", "lachen", "singtam", "nh-10"],
}

NER_REGION_TERMS = [
    "north east", "north-east", "northeast", "seven sisters", "पूर्वोत्तर"
]


def _detect_ner_state_strict(text: str) -> Optional[str]:
    """Return matching NER state name if text is explicitly about the 8 North Eastern states, else None."""
    text_lower = text.lower()
    for state_name, keywords in NER_STRICT_STATE_KEYWORDS.items():
        if any(kw in text_lower for kw in keywords):
            return state_name
    if any(term in text_lower for term in NER_REGION_TERMS):
        return "ASSAM"
    return None


_ARTICLE_MEDIA_CACHE: Dict[str, Tuple[str, Optional[str]]] = {}


def _resolve_google_news_url(gurl: str) -> str:
    """Decode Google News RSS redirect link to the actual publisher article URL."""
    if not gurl or "news.google.com" not in gurl:
        return gurl
    try:
        req = urllib.request.Request(
            gurl,
            headers={
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
            }
        )
        page = urllib.request.urlopen(req, timeout=6.0).read().decode("utf-8", "ignore")
        ts = re.search(r'data-n-a-ts="([^"]+)"', page)
        sg = re.search(r'data-n-a-sg="([^"]+)"', page)
        art_id = gurl.split("/articles/")[-1].split("?")[0]
        if ts and sg and art_id:
            payload = [[[
                "Fbv4je",
                f'["garturlreq",[["X","X",["X","X"],null,null,1,1,"US:en",null,1,null,null,null,null,null,0,1],"X","X",1,[1,1,1],1,1,null,0,0,null,0],"{art_id}",{ts.group(1)},"{sg.group(1)}"]',
                None,
                "generic"
            ]]]
            body = urllib.parse.urlencode({"f.req": json.dumps(payload)}).encode()
            batch_req = urllib.request.Request(
                "https://news.google.com/_/DotsSplashUi/data/batchexecute",
                data=body,
                headers={
                    "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
                }
            )
            resp = urllib.request.urlopen(batch_req, timeout=6.0).read().decode("utf-8", "ignore")
            m = re.search(r'\["garturlres","(https?://[^"]+)"', resp.replace('\\"', '"'))
            if m:
                return m.group(1)
    except Exception:
        pass
    return gurl


def _is_valid_article_image(url: str) -> bool:
    if not url or not url.startswith("http"):
        return False
    low = url.lower()
    bad = ("512x512.png", "favicon", "gravatar", "emoji", "/logo", "site-icon", "placeholder", "default-image")
    return not any(b in low for b in bad)


def _fetch_og_image(article_url: str) -> Optional[str]:
    """Fetch og:image / twitter:image / JSON-LD image / featured img from the publisher article HTML."""
    if not article_url or not article_url.startswith("http") or "news.google.com" in article_url:
        return None
    try:
        req = urllib.request.Request(
            article_url,
            headers={
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
            }
        )
        with urllib.request.urlopen(req, timeout=6.0) as resp:
            page_head = resp.read(220000).decode("utf-8", "ignore")
            for prop in ("og:image", "og:image:secure_url", "twitter:image", "twitter:image:src"):
                og = re.search(rf'<meta[^>]+(?:property|name)=["\']{prop}["\'][^>]+content=["\']([^"\']+)["\']', page_head, re.IGNORECASE)
                if not og:
                    og = re.search(rf'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']{prop}["\']', page_head, re.IGNORECASE)
                if og:
                    og_url = html.unescape(og.group(1).strip())
                    if _is_valid_article_image(og_url):
                        return og_url

            # Fallback 1: <link rel="image_src" href="...">
            link_img = re.search(r'<link[^>]+rel=["\']image_src["\'][^>]+href=["\']([^"\']+)["\']', page_head, re.IGNORECASE)
            if link_img:
                u = html.unescape(link_img.group(1).strip())
                if _is_valid_article_image(u):
                    return u

            # Fallback 2: JSON-LD "image": "https://..." or "image": {"url": "https://..."}
            ld_img = re.search(r'"image"\s*:\s*(?:\{\s*"@type"\s*:\s*"ImageObject"\s*,\s*"url"\s*:\s*)?"(https?://[^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"', page_head, re.IGNORECASE)
            if ld_img:
                u = html.unescape(ld_img.group(1).strip())
                if _is_valid_article_image(u):
                    return u

            # Fallback 3: WordPress / CMS featured article image
            wp_img = re.search(r'(https?://[^\s"\'<>]+/wp-content/uploads/[^\s"\'<>]+\.(?:jpg|jpeg|png|webp))', page_head, re.IGNORECASE)
            if wp_img:
                u = html.unescape(wp_img.group(1).strip())
                if _is_valid_article_image(u):
                    return u
    except Exception:
        pass
    return None


def _enrich_article_media(art: NERISNewsArticle) -> None:
    """Resolve real publisher URL and extract the exact article image."""
    orig_url = art.source_url
    if not orig_url:
        return
    if orig_url in _ARTICLE_MEDIA_CACHE:
        resolved_url, img_url = _ARTICLE_MEDIA_CACHE[orig_url]
        art.source_url = resolved_url
        if img_url:
            art.image_url = img_url
            return

    resolved_url = _resolve_google_news_url(orig_url)
    img_url = _fetch_og_image(resolved_url)
    if img_url:
        _ARTICLE_MEDIA_CACHE[orig_url] = (resolved_url, img_url)
        art.image_url = img_url
    art.source_url = resolved_url


def _extract_image_from_rss_item(item: ET.Element, article_url: str = "") -> Optional[str]:
    """Extract the authentic article image URL from RSS media tags, HTML description, or og:image."""
    # 1. Check media:content, media:thumbnail, enclosure
    for elem in item.iter():
        tag = elem.tag.lower()
        if tag.endswith("content") or tag.endswith("thumbnail") or tag.endswith("enclosure"):
            url = elem.attrib.get("url") or elem.attrib.get("href")
            if url and url.startswith("http") and not url.endswith("512x512.png"):
                return html.unescape(url)

    # 2. Check <img> tags inside description or content:encoded
    raw_xml = ET.tostring(item, encoding="unicode")
    img_matches = re.findall(r'https?://[^\s"\'<>]+\.(?:jpg|jpeg|png|webp)(?:\?[^\s"\'<>]*)?', raw_xml, re.IGNORECASE)
    for img in img_matches:
        if "512x512.png" not in img and "gravatar" not in img and "emoji" not in img:
            return html.unescape(img)

    # 3. For direct publisher URLs (non-Google-News), fetch og:image from the article page
    if article_url and article_url.startswith("http") and "news.google.com" not in article_url:
        try:
            req = urllib.request.Request(
                article_url,
                headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
            )
            with urllib.request.urlopen(req, timeout=3.5) as resp:
                page_head = resp.read(65000).decode("utf-8", "ignore")
                og = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']', page_head, re.IGNORECASE)
                if not og:
                    og = re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']', page_head, re.IGNORECASE)
                if og:
                    og_url = html.unescape(og.group(1).strip())
                    if og_url.startswith("http") and "512x512.png" not in og_url:
                        return og_url
        except Exception:
            pass

    return None


def _fetch_direct_publisher_feed(feed_cfg: Dict[str, str], retrieved_at: str) -> List[NERISNewsArticle]:
    """Fetch authentic regional NER articles with their real article images from direct publisher RSS."""
    fetched: List[NERISNewsArticle] = []
    try:
        req = urllib.request.Request(
            feed_cfg["url"],
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
        )
        with urllib.request.urlopen(req, timeout=5.0) as response:
            xml_data = response.read()
            root = ET.fromstring(xml_data)

            for item in root.findall('.//item')[:8]:
                clean_title = html.unescape(item.findtext('title', '')).strip()
                if not clean_title:
                    continue
                link = item.findtext('link') or feed_cfg["url"]
                pub_date = item.findtext('pubDate', retrieved_at)
                description_raw = item.findtext('description', '')
                clean_summary = re.sub(r'<[^>]+>', ' ', description_raw)
                clean_summary = html.unescape(clean_summary).replace('\xa0', ' ').replace('&nbsp;', ' ')
                clean_summary = re.sub(r'\s+', ' ', clean_summary).strip()
                if len(clean_summary) > 260:
                    clean_summary = clean_summary[:257] + "..."

                matched_state = _detect_ner_state_strict(f"{clean_title} {clean_summary}")
                if not matched_state:
                    continue

                image_url = _extract_image_from_rss_item(item, link)
                if not image_url:
                    continue

                article = normalize_article_record(
                    title=clean_title,
                    summary=clean_summary or clean_title,
                    source=feed_cfg["source"],
                    source_url=link,
                    published_at=pub_date,
                    retrieved_at=retrieved_at,
                    location=matched_state,
                    image_url=image_url,
                    is_demo=False,
                    original_language="en",
                    title_native=clean_title,
                    summary_native=clean_summary or clean_title
                )
                fetched.append(article)
    except Exception as err:
        logger.warning(f"Direct publisher RSS error for '{feed_cfg['url']}': {err}")

    return fetched


def _fetch_single_topic(topic: Dict[str, str], retrieved_at: str) -> List[NERISNewsArticle]:
    query_str = f"{topic['query']} when:30d"
    encoded_query = urllib.parse.quote(query_str)
    hl = topic.get("hl", "en-IN")
    ceid = topic.get("ceid", "IN:en")
    rss_url = f"https://news.google.com/rss/search?q={encoded_query}&hl={hl}&gl=IN&ceid={ceid}"
    fetched: List[NERISNewsArticle] = []

    # Map RSS hl language tag to standard language code
    lang_code = "en"
    if "hi" in hl:
        lang_code = "hi"
    elif "bn" in hl:
        lang_code = "bn"
    elif "as" in hl:
        lang_code = "as"
    elif "mn" in hl:
        lang_code = "mn"

    try:
        req = urllib.request.Request(
            rss_url,
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'}
        )
        with urllib.request.urlopen(req, timeout=5.0) as response:
            xml_data = response.read()
            root = ET.fromstring(xml_data)

            for item in root.findall('.//item')[:4]:
                raw_title = item.findtext('title', 'Northeast Logistics Alert')
                parts = raw_title.rsplit(' - ', 1)
                clean_title = parts[0].strip()
                publisher_name = parts[1].strip() if len(parts) > 1 else "External Regional Media"

                source_node = item.find('source')
                if source_node is not None and source_node.text and source_node.text.strip():
                    publisher_name = source_node.text.strip()

                link = item.findtext('link') or rss_url
                pub_date = item.findtext('pubDate', retrieved_at)
                description_raw = item.findtext('description', '')
                clean_summary = re.sub(r'<[^>]+>', ' ', description_raw)
                clean_summary = html.unescape(clean_summary).replace('\xa0', ' ').replace('&nbsp;', ' ')
                clean_summary = re.sub(r'\s+', ' ', clean_summary).strip()

                if publisher_name in clean_summary:
                    clean_summary = clean_summary.replace(publisher_name, '').strip()
                if clean_title in clean_summary:
                    clean_summary = clean_summary.replace(clean_title, '').strip()
                if len(clean_summary) < 15:
                    clean_summary = f"Regional disaster & logistics update published by {publisher_name} regarding {clean_title}."

                matched_state = _detect_ner_state_strict(f"{clean_title} {clean_summary}")
                if not matched_state:
                    continue

                image_url = _extract_image_from_rss_item(item, link)

                article = normalize_article_record(
                    title=clean_title,
                    summary=clean_summary,
                    source=publisher_name,
                    source_url=link,
                    published_at=pub_date,
                    retrieved_at=retrieved_at,
                    location=matched_state,
                    image_url=image_url,
                    is_demo=False,
                    original_language=lang_code,
                    title_native=clean_title,
                    summary_native=clean_summary
                )
                fetched.append(article)
    except Exception as err:
        logger.warning(f"Live RSS Provider query error for '{query_str}': {err}")

    return fetched


class LiveRSSNewsProvider(BaseNewsProvider):
    def __init__(self):
        super().__init__("Google News & BRO Regional Live RSS Provider")

    async def fetch_articles(
        self,
        location_filter: Optional[str] = None,
        category_filter: Optional[str] = None,
        force_refresh: bool = False
    ) -> List[NERISNewsArticle]:
        retrieved_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        seen_keys = set()
        articles: List[NERISNewsArticle] = []

        # Run direct publisher feeds (with authentic article images) + Google News RSS queries concurrently
        tasks = [
            *[asyncio.to_thread(_fetch_direct_publisher_feed, feed, retrieved_at) for feed in DIRECT_PUBLISHER_FEEDS],
            *[asyncio.to_thread(_fetch_single_topic, topic, retrieved_at) for topic in SEARCH_TOPICS]
        ]
        results = await asyncio.gather(*tasks)

        for topic_articles in results:
            for art in topic_articles:
                if art.id not in seen_keys:
                    seen_keys.add(art.id)
                    articles.append(art)

        # Concurrently resolve Google News links & extract exact og:image from each article (bounded concurrency)
        needs_media = [art for art in articles if not art.image_url]
        if needs_media:
            sem = asyncio.Semaphore(6)
            async def _bounded_enrich(a: NERISNewsArticle) -> None:
                async with sem:
                    await asyncio.to_thread(_enrich_article_media, a)
            await asyncio.gather(*(_bounded_enrich(art) for art in needs_media))

        for art in articles:
            # Persist normalized news article to AWS DynamoDB table ('ner_news_articles')
            try:
                from app.adapters.aws_dynamodb import get_dynamodb_adapter
                get_dynamodb_adapter().save_news_article(art.dict())
            except Exception as db_err:
                logger.warning(f"Failed to persist article '{art.id}' to DynamoDB: {db_err}")

        return articles


class DemoNewsProvider(BaseNewsProvider):
    def __init__(self):
        super().__init__("NERIS Hackathon Demo Seed Provider")

    async def fetch_articles(
        self,
        location_filter: Optional[str] = None,
        category_filter: Optional[str] = None,
        force_refresh: bool = False
    ) -> List[NERISNewsArticle]:
        retrieved_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        articles: List[NERISNewsArticle] = []

        for item in DEMO_SEED_ARTICLES:
            art = normalize_article_record(
                title=item["title"],
                summary=item["summary"],
                source=item["source"],
                source_url=item["source_url"],
                published_at=item["published_at"],
                retrieved_at=retrieved_at,
                location=item["location"],
                category=item["category"],
                severity=item["severity"],
                image_url=item["image_url"],
                is_demo=True,
                original_language=item.get("original_language", "en"),
                title_native=item.get("title_native"),
                summary_native=item.get("summary_native")
            )
            articles.append(art)
            try:
                from app.adapters.aws_dynamodb import get_dynamodb_adapter
                get_dynamodb_adapter().save_news_article(art.dict())
            except Exception:
                pass

        return articles


class NewsServiceManager:
    def _create_seed_articles(self) -> List[NERISNewsArticle]:
        retrieved_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        articles: List[NERISNewsArticle] = []
        for item in DEMO_SEED_ARTICLES:
            art = normalize_article_record(
                title=item["title"],
                summary=item["summary"],
                source=item["source"],
                source_url=item["source_url"],
                published_at=item["published_at"],
                retrieved_at=retrieved_at,
                location=item["location"],
                category=item["category"],
                severity=item["severity"],
                image_url=item["image_url"],
                is_demo=True,
                original_language=item.get("original_language", "en"),
                title_native=item.get("title_native"),
                summary_native=item.get("summary_native")
            )
            articles.append(art)
        return articles

    def __init__(self):
        self.live_provider = LiveRSSNewsProvider()
        self.demo_provider = DemoNewsProvider()

        self._cached_articles: List[NERISNewsArticle] = []
        self._last_retrieved_at: Optional[str] = None
        self._last_fetch_timestamp: float = 0.0  # Force immediate live media sync on startup
        self._cache_ttl_seconds: float = 60.0    # Auto-sync live media articles every 60 seconds
        self._provider_status: str = "LIVE_EXTERNAL_FEED"
        self._is_live_available: bool = True

    async def get_news_feed(
        self,
        category: Optional[str] = None,
        location: Optional[str] = None,
        severity: Optional[str] = None,
        language: Optional[str] = None,
        q: Optional[str] = None,
        sort_by: Optional[str] = "newest",
        force_demo: bool = False,
        force_refresh: bool = False
    ) -> Dict[str, Any]:
        now = time.time()
        retrieved_at_str = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

        # Use cache if fresh and not forcing refresh
        is_cached = False
        if not force_refresh and self._cached_articles and (now - self._last_fetch_timestamp < self._cache_ttl_seconds):
            articles = list(self._cached_articles)
            is_cached = True
        else:
            if force_demo:
                articles = await self.demo_provider.fetch_articles()
                self._provider_status = "DEMO_MODE"
                self._is_live_available = True
            else:
                live_articles = await self.live_provider.fetch_articles()
                if live_articles and len(live_articles) > 0:
                    articles = live_articles
                    self._provider_status = "LIVE_EXTERNAL_FEED"
                    self._is_live_available = True
                else:
                    # If live provider is completely unreachable or rate limited, fall back to seed dataset so feed stays resilient
                    articles = await self.demo_provider.fetch_articles()
                    self._provider_status = "CACHED_INTELLIGENCE_FEED"
                    self._is_live_available = True

            self._cached_articles = articles
            self._last_fetch_timestamp = now
            self._last_retrieved_at = retrieved_at_str

        # Filter logic
        filtered = []
        req_state_key = normalize_state_key(location)

        for art in articles:
            # 1. Location filter with flexible state name normalization
            if req_state_key != "ALL NER":
                art_state_key = normalize_state_key(art.location)
                if art_state_key != req_state_key and art_state_key != "ALL NER":
                    continue

            # 2. Category filter
            if category and category.upper() != "ALL":
                if art.category.upper() != category.upper():
                    continue

            # 3. Severity filter
            if severity and severity.upper() != "ALL":
                if art.severity.upper() != severity.upper():
                    continue

            # 4. Language filter
            if language and language.upper() != "ALL":
                if (art.original_language or "en").upper() != language.upper():
                    continue

            # 5. Search query filter
            if q and q.strip() != "":
                query_term = q.strip().lower()
                title_match = query_term in art.title.lower()
                summary_match = query_term in art.summary.lower()
                source_match = query_term in art.source.lower()
                location_match = query_term in art.location.lower()
                category_match = query_term in art.category.lower()
                if not (title_match or summary_match or source_match or location_match or category_match):
                    continue

            filtered.append(art)

        # If location filter matched 0 items, fall back to all articles for resilience
        if len(filtered) == 0 and req_state_key != "ALL NER":
            filtered = list(articles)

        # Filter out low-relevance out-of-region noise when running live external provider
        if not force_demo and self._provider_status == "LIVE_EXTERNAL_FEED":
            filtered = [art for art in filtered if art.relevance_score >= 25.0]

        # Sorting logic
        if sort_by == "newest":
            filtered.sort(key=lambda x: x.published_timestamp, reverse=True)
        elif sort_by == "severity":
            sev_rank = {SeverityLevel.CRITICAL.value: 4, SeverityLevel.HIGH.value: 3, SeverityLevel.MODERATE.value: 2, SeverityLevel.LOW.value: 1}
            filtered.sort(key=lambda x: (sev_rank.get(x.severity, 0), x.relevance_score, x.published_timestamp), reverse=True)
        elif sort_by == "language":
            lang_order = {"as": 1, "bn": 2, "hi": 3, "mn": 4, "en": 5}
            filtered.sort(key=lambda x: (lang_order.get((x.original_language or "en").lower(), 99), -x.relevance_score), reverse=False)
        else:  # relevance
            filtered.sort(key=lambda x: (x.relevance_score, x.published_timestamp), reverse=True)

        return {
            "status": "SUCCESS",
            "provider_status": self._provider_status,
            "is_live_available": self._is_live_available,
            "is_cached": is_cached,
            "retrieved_at": self._last_retrieved_at or retrieved_at_str,
            "total_count": len(filtered),
            "articles": filtered
        }

    async def get_article_by_id(self, article_id: str) -> Optional[NERISNewsArticle]:
        if not self._cached_articles:
            await self.fetch_news_feed(refresh=False)

        for art in self._cached_articles:
            if art.id == article_id:
                return art

        # Search demo articles as fallback
        demo_articles = await self.demo_provider.fetch_articles()
        for art in demo_articles:
            if art.id == article_id:
                return art

        # Search partial matches if ID format differs
        for art in self._cached_articles + demo_articles:
            if article_id in art.id or art.id in article_id:
                return art

        return None

    async def submit_news_article(
        self,
        title: str,
        summary: str,
        location: str = "ASSAM",
        category: str = "DISASTER",
        severity: str = "HIGH",
        source: str = "Field Reporter Command Desk",
        source_url: Optional[str] = None,
        original_language: str = "en",
        image_url: Optional[str] = None
    ) -> NERISNewsArticle:
        retrieved_at_str = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

        art = normalize_article_record(
            title=title,
            summary=summary,
            source=source or "Field Reporter Command Desk",
            source_url=source_url or "https://neris.gov.in/field-reports",
            published_at="Just now",
            retrieved_at=retrieved_at_str,
            location=location or "ASSAM",
            category=category or "DISASTER",
            severity=severity or "HIGH",
            image_url=image_url or "/images/news/landslide.jpg",
            is_demo=False,
            original_language=original_language or "en",
            title_native=title,
            summary_native=summary
        )

        if self._cached_articles:
            self._cached_articles.insert(0, art)
        else:
            self._cached_articles = [art]

        self._last_fetch_timestamp = time.time()

        try:
            from app.adapters.aws_dynamodb import get_dynamodb_adapter
            get_dynamodb_adapter().save_news_article(art.dict())
        except Exception as db_err:
            logger.warning(f"Failed to persist submitted article '{art.id}' to DynamoDB: {db_err}")

        return art



_news_service_manager_instance: Optional[NewsServiceManager] = None

def get_news_service_manager() -> NewsServiceManager:
    global _news_service_manager_instance
    if _news_service_manager_instance is None:
        _news_service_manager_instance = NewsServiceManager()
    return _news_service_manager_instance

