@echo off
echo =========================================
echo    SUBIENDO CAMBIOS A GITHUB
echo =========================================
echo.

:: 1. Pedir el mensaje del commit
set /p commit_msg="Escribe el mensaje del commit: "

:: Si no escribes nada, usa un mensaje por defecto
if "%commit_msg%"=="" set commit_msg="Actualizacion automatica"

:: 2. Agregar todos los cambios
echo.
echo [1/4] Preparando archivos...
git add .

:: 3. Hacer el commit
echo.
echo [2/4] Guardando cambios...
git commit -m "%commit_msg%"

:: 4. Traer cambios de GitHub por si acaso
echo.
echo [3/4] Sincronizando con GitHub...
git pull origin main --rebase

:: 5. Subir los cambios
echo.
echo [4/4] Subiendo a GitHub...
git push origin main

echo.
echo =========================================
echo    ¡PROCESO TERMINADO!
echo =========================================
pause