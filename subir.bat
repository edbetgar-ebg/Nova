@echo off
echo =========================================
echo    SUBIENDO CAMBIOS Y DESPLEGANDO
echo =========================================
echo.

:: 1. Pedir el mensaje del commit
set /p commit_msg="Escribe el mensaje del commit: "
if "%commit_msg%"=="" set commit_msg="Actualizacion automatica"

:: 2. Agregar cambios y hacer commit
echo.
echo [1/4] Preparando archivos...
git add .
echo [2/4] Guardando cambios...
git commit -m "%commit_msg%"

:: 3. Sincronizar con GitHub (por si hay cambios remotos)
echo.
echo [3/4] Sincronizando...
git pull origin main --rebase

:: 4. Subir el código fuente a la rama main
echo.
echo [4/4] Subiendo codigo a main...
git push origin main

:: 5. COMPILAR Y DESPLEGAR EN GITHUB PAGES (La magia para que se vea en internet)
echo.
echo [5/5] Compilando y actualizando la pagina en vivo (GitHub Pages)...
call npm run deploy

echo.
echo =========================================
echo    ¡PROCESO TERMINADO! La pagina se actualizara en 1-2 minutos.
echo =========================================
pause