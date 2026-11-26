@echo off
echo ==============================================
echo  Starting NERIS Dev Servers
echo ==============================================

echo [1/2] Starting Backend Server (FastAPI) on http://localhost:8000 ...
start "NERIS Backend" cmd /k "cd /d "%~dp0backend" && "C:\Users\Lenovo\AppData\Local\Programs\Python\Python310\python.exe" -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

echo [2/2] Starting Frontend Server (Vite) on http://localhost:5173 ...
start "NERIS Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo Servers started in separate windows!
echo - Frontend: http://localhost:5173
echo - Backend:  http://localhost:8000
echo - API Docs: http://localhost:8000/docs
echo ==============================================
