@echo off
setlocal enabledelayedexpansion

REM ==================================================
REM CONFIG
REM ==================================================
set APP_ID=io.ionic.starter
set MAIN_ACTIVITY=MainActivity
set APK_PATH=app\build\outputs\apk\debug\app-debug.apk

REM ==================================================
REM [0/6] CHECK ADB DEVICE
REM ==================================================
echo ======================================
echo [0/6] Check ADB device
echo ======================================

set DEVICE_FOUND=

REM First check
for /f "skip=1 tokens=1,2" %%a in ('adb devices') do (
    if "%%b"=="device" (
        set DEVICE_FOUND=1
    )
)

REM Restart ADB if no device found
if not defined DEVICE_FOUND (
    echo.
    echo == No device found. Restarting ADB...
    call adb kill-server
    call adb start-server
    timeout /t 2 /nobreak >nul

    REM Check again
    set DEVICE_FOUND=
    for /f "skip=1 tokens=1,2" %%a in ('adb devices') do (
        if "%%b"=="device" (
            set DEVICE_FOUND=1
        )
    )
)

REM Still no device
if not defined DEVICE_FOUND (
    echo.
    echo == NO ANDROID DEVICE FOUND
    echo == Please connect device or start emulator.
    echo.
    echo Run these commands manually if needed:
    echo    adb kill-server
    echo    adb start-server
    echo    adb devices
    pause
    goto error
)

echo == Android device detected.
echo.

REM ==================================================
REM [1/6] IONIC BUILD
REM ==================================================
echo ======================================
echo [1/6] Ionic build
echo ======================================
call ionic build
if errorlevel 1 goto error

REM ==================================================
REM [2/6] CAPACITOR SYNC ANDROID
REM ==================================================
echo ======================================
echo [2/6] Capacitor sync android
echo ======================================
REM Check if Android platform exists
if not exist "android\" (
    echo Android platform not found.
    echo Running: npx cap add android...
    call npx cap add android
    if errorlevel 1 goto error
)

REM Sync Android
call npx cap sync android
if errorlevel 1 goto error

REM ==================================================
REM [3/6] GO TO ANDROID FOLDER
REM ==================================================
echo ======================================
echo [3/6] Go to android folder
echo ======================================
cd android || goto error

REM ==================================================
REM [4/6] GRADLE ASSEMBLE DEBUG
REM ==================================================
echo ======================================
echo [4/6] Gradle assembleDebug
echo ======================================
call gradlew.bat assembleDebug --stacktrace --info
if errorlevel 1 goto error

REM ==================================================
REM [5/6] REINSTALL APK (HANDLE SIGNATURE CONFLICT)
REM ==================================================
echo ======================================
echo [5/6] Reinstall APK to device
echo ======================================

echo -- Uninstall existing app (ignore if not installed)
call adb uninstall %APP_ID% >nul 2>&1

echo -- Install new APK
call adb install %APK_PATH%
if errorlevel 1 goto error

REM ==================================================
REM [6/6] LAUNCH APP
REM ==================================================
echo ======================================
echo [6/6] Launch app
echo ======================================
call adb shell am start -n %APP_ID%/%APP_ID%.%MAIN_ACTIVITY%
if errorlevel 1 goto error

REM ==================================================
REM DONE
REM ==================================================
echo.
echo ======================================
echo BUILD & INSTALL SUCCESSFUL
echo ======================================
goto end

:error
echo.
echo ======================================
echo BUILD FAILED -> CHECK LOG ABOVE
echo ======================================
pause
exit /b 1

:end
cd ..
cd ..
endlocal
pause
