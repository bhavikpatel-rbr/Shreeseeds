@echo off
title Shree Seeds - put new code live
cd /d "%~dp0"
echo.
echo   Putting the current code live (no downtime - the old version keeps
echo   running until the new one is ready). Live data is not touched.
echo.
node live\deploy.mjs
echo.
pause
