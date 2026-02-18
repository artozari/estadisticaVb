@echo off
cd /d %~dp0

echo ////////////Ejecutando build de Ionic////////
call ionic build
if errorlevel 1 exit /b %errorlevel%

echo ////////////Sincronizando Capacitor/////////
call ionic cap sync android
if errorlevel 1 exit /b %errorlevel%

echo ////////////Limpiando build de Android/////////
cd android
@REM call .\gradlew clean
@REM if errorlevel 1 exit /b %errorlevel%

echo ////////////Compilando APK/////////
call .\gradlew assembleDebug
if errorlevel 1 exit /b %errorlevel%

echo //////////// Proceso de compilacion terminado/////////
echo ....................................... 

REM Cambiar al directorio donde se genera el APK
cd app\build\outputs\apk\debug

if not exist app-debug.apk (
    echo El archivo app-debug.apk no existe.
    exit /b 1
)

REM Obtener la fecha y hora actual
for /f %%a in ('powershell -NoProfile -Command "Get-Date -Format ddMMyyyy_HHmmss"') do set "fullstamp=%%a"
echo Renombrando app-debug.apk a app-%fullstamp%.apk

REM Renombrar el archivo en su ubicación original
copy /y app-debug.apk app-%fullstamp%.apk
@REM del app-debug.apk

pause
