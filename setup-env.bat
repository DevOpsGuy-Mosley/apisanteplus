@echo off
echo ========================================
echo    Configuration de l'environnement
echo ========================================
echo.

echo Creation du fichier .env...
(
echo # Configuration de l'API Sante+
echo PORT=3000
echo NODE_ENV=development
echo.
echo # Base de donnees MongoDB ^(MongoDB Atlas^)
echo MONGODB_URI=mongodb+srv://kouadioguymosley_db_user:JdB8leg1JaC1be9H@santeplus.sccxqk8.mongodb.net/?retryWrites=true^&w=majority^&appName=santeplus
echo.
echo # JWT Secret
echo JWT_SECRET=santeplus_super_secret_jwt_key_2024_secure
echo.
echo # CORS Configuration
echo CORS_ORIGIN=http://localhost:3000
echo.
echo # Upload Configuration
echo UPLOAD_PATH=./uploads
echo MAX_FILE_SIZE=5242880
) > .env

if exist .env (
    echo ✅ Fichier .env cree avec succes
) else (
    echo ❌ Erreur lors de la creation du fichier .env
    pause
    exit /b 1
)

echo.
echo Configuration terminee !
echo Vous pouvez maintenant demarrer l'API avec: npm start
echo.
pause
