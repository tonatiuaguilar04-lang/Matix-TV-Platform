@echo off
setlocal
cd /d "%~dp0"
echo.
echo  MATIX TV - INICIO LOCAL
echo  Comprobando Node.js y npm...
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Instala Node.js 20.11 o superior antes de iniciar MATIX TV.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm no esta disponible.
  pause
  exit /b 1
)
if not exist "node_modules" (
  echo Instalando dependencias por primera vez...
  call npm install
  if errorlevel 1 (
    echo ERROR: No se pudieron instalar las dependencias.
    pause
    exit /b 1
  )
)
echo Iniciando API local...
start "MATIX TV - API" cmd /k "cd /d "%~dp0" && npm run dev:api"
timeout /t 3 /nobreak >nul
echo Iniciando salida Broadcast...
start "MATIX TV - BROADCAST" cmd /k "cd /d "%~dp0" && npm run dev:broadcast"
timeout /t 2 /nobreak >nul
echo Iniciando panel Control...
start "MATIX TV - CONTROL" cmd /k "cd /d "%~dp0" && npm run dev:control"
timeout /t 5 /nobreak >nul
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "http://localhost:5173"
) else if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "http://localhost:5173"
) else (
  where chrome >nul 2>nul
  if not errorlevel 1 (
    start "" chrome "http://localhost:5173"
  ) else (
    echo No se encontro Chrome automaticamente.
    echo Abre Google Chrome y visita http://localhost:5173
  )
)
echo.
echo MATIX TV se esta iniciando. Mantén abiertas las ventanas de API, Broadcast y Control.
echo Panel:     http://localhost:5173
echo Broadcast: http://localhost:5174
echo API:       http://localhost:3001/api/health
echo.
endlocal
