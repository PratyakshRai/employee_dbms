@echo off
echo Starting Employee Management System...

REM Start the backend API server in a new command prompt window
start cmd /k "title EMS Backend Server && cd backend && echo Starting Node.js Backend... && node server.js"

REM Start the frontend React app in a new command prompt window
start cmd /k "title EMS Frontend Server && cd frontend && echo Starting Vite Frontend... && npm run dev"

echo Both servers are starting up! Check the two new windows.
timeout /t 3
exit
