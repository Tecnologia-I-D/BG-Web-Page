@echo off
rem Arranca la web de Bonilla Gonzalez en este equipo. La primera vez instala las dependencias.
cd /d "%~dp0"
if not exist node_modules (
  echo Instalando dependencias, tarda un par de minutos...
  call npm install
)
call npm run dev -- --open
pause
