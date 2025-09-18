@echo off
echo ========================================
echo    Deploiement API Sante+ sur Vercel
echo ========================================
echo.

REM Verifier si Vercel CLI est installe
vercel --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Installation de Vercel CLI...
    npm install -g vercel
    if %errorlevel% neq 0 (
        echo ERREUR: Impossible d'installer Vercel CLI
        pause
        exit /b 1
    )
)

echo.
echo Connexion a Vercel...
vercel login

echo.
echo Deploiement de l'API...
vercel

echo.
echo Deploiement en production...
vercel --prod

echo.
echo ========================================
echo    Deploiement termine !
echo ========================================
echo.
echo Votre API est maintenant disponible sur Vercel
echo N'oubliez pas de configurer les variables d'environnement
echo dans le dashboard Vercel
echo.
pause
