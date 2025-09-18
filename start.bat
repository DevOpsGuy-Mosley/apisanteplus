@echo off
echo ========================================
echo    Demarrage de l'API Sante+ 
echo ========================================
echo.

REM Verifier si Node.js est installe
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERREUR: Node.js n'est pas installe ou n'est pas dans le PATH
    echo Veuillez installer Node.js depuis https://nodejs.org/
    pause
    exit /b 1
)

REM Verifier si npm est installe
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERREUR: npm n'est pas installe
    pause
    exit /b 1
)

REM Verifier si le fichier .env existe
if not exist ".env" (
    echo Configuration de l'environnement...
    call setup-env.bat
    if %errorlevel% neq 0 (
        echo ERREUR: Echec de la configuration
        pause
        exit /b 1
    )
)

echo Verification des dependances...
if not exist "node_modules" (
    echo Installation des dependances...
    npm install
    if %errorlevel% neq 0 (
        echo ERREUR: Echec de l'installation des dependances
        pause
        exit /b 1
    )
)

echo.
echo Demarrage du serveur API...
echo URL: http://localhost:3000
echo Base de donnees: MongoDB Atlas
echo.
echo Appuyez sur Ctrl+C pour arreter le serveur
echo.

npm start
