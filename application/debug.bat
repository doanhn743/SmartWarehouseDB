@echo off

REM ==================================================
REM Android Screen
REM ==================================================
start "Android Screen" cmd /k "scrcpy --max-size 1920 --video-bit-rate 8M"

REM ==================================================
REM Logcat
REM ==================================================
start "Android Logcat" cmd /k "adb logcat | findstr "Console""

exit