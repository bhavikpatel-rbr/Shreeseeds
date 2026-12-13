@echo off
title Shree Seeds - LIVE website (keep this window open)
cd /d "%~dp0"
echo.
echo   Shree Seeds Tech - live at https://shreeseeds.garix.dpdns.org
echo   Keep this window open. Closing it takes the website offline.
echo.
if not exist "C:\ShreeSeedsLive\state.json" (
  echo First start: building the live website, this takes a few minutes...
  node live\deploy.mjs
  if errorlevel 1 goto failed
)
:loop
node live\supervisor.mjs
if %errorlevel%==3 goto already
if %errorlevel%==0 exit /b 0
if %errorlevel%==2 (
  node live\deploy.mjs
  if errorlevel 1 goto failed
)
echo Something stopped - starting everything again in 5 seconds...
timeout /t 5 /nobreak >nul
goto loop

:already
echo.
echo The live website is already running in another window.
pause
exit /b 0

:failed
echo.
echo Could not build the website. Send a screenshot of this window to Claude.
pause
exit /b 1
