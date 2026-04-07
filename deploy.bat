@echo off
setlocal EnableDelayedExpansion
chcp 65001 >nul

REM ============================================
REM ANGEL MUSIC HALL - 1 klik deploy scripti
REM Bu script avtomatik:
REM 1) git add .
REM 2) git commit
REM 3) git push
REM ============================================

cd /d "%~dp0"

echo.
echo ============================================
echo   ANGEL MUSIC HALL - DEPLOY
echo ============================================
echo.

git rev-parse --is-inside-work-tree >nul 2>&1
if errorlevel 1 (
    echo [XETA] Bu qovluq git repository deyil.
    echo Zəhmət olmasa scripti layihənin daxilində işlədin.
    pause
    exit /b 1
)

set /p MESSAGE=Commit mesaji yazin (bos buraxsan auto olacaq): 

if "%MESSAGE%"=="" (
    set "MESSAGE=update %date% %time%"
)

echo.
echo [1/3] Fayllar stage olunur...
git add .
if errorlevel 1 (
    echo [XETA] git add ugursuz oldu.
    pause
    exit /b 1
)

echo.
echo [2/3] Commit edilir...
git commit -m "%MESSAGE%"
if errorlevel 1 (
    echo.
    echo [QEYD] Yeni commit alinmadi. Ola biler deyisiklik yoxdur.
    echo Buna baxmayaraq local-da gozleyen commit varsa push olunacaq.
)

echo.
echo [3/3] GitHub-a push edilir...
git push
if errorlevel 1 (
    echo [XETA] Push ugursuz oldu.
    echo Internet, auth ve ya remote ayarlarini yoxlayin.
    pause
    exit /b 1
)

echo.
echo [OK] Deploy tamamlandi.
echo Canli link:
echo https://murad-dp.github.io/Angel-Music-Hall/
echo.
pause
exit /b 0
