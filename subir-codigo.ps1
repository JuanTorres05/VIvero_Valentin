# Script de automatización para subir el proyecto a GitHub
# Vivero Valentín (Next.js)

Write-Host "Iniciando proceso para subir código a GitHub..." -ForegroundColor Green

# Verificar si Git está instalado
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Error: Git no está instalado en tu sistema o no está en la variable de entorno PATH." -ForegroundColor Red
    Write-Host "Por favor, instala Git desde: https://git-scm.com/ e inténtalo de nuevo." -ForegroundColor Yellow
    exit 1
}

# Inicializar Git si no está inicializado
if (!(Test-Path .git)) {
    Write-Host "Inicializando repositorio Git..." -ForegroundColor Cyan
    git init
} else {
    Write-Host "El repositorio Git ya estaba inicializado." -ForegroundColor Cyan
}

# Agregar el remoto
$remoteUrl = "https://github.com/JuanTorres05/VIvero_Valentin.git"
$existingRemote = git remote get-url origin 2>$null

if ($null -eq $existingRemote) {
    Write-Host "Agregando el repositorio remoto..." -ForegroundColor Cyan
    git remote add origin $remoteUrl
} elseif ($existingRemote -ne $remoteUrl) {
    Write-Host "Actualizando URL del repositorio remoto..." -ForegroundColor Cyan
    git remote set-url origin $remoteUrl
}

# Añadir todos los archivos
Write-Host "Preparando archivos (git add)..." -ForegroundColor Cyan
git add .

# Hacer el commit
Write-Host "Creando commit inicial..." -ForegroundColor Cyan
git commit -m "Migracion de Vivero Valentin a Next.js (Tailwind v3 + Context API)"

# Configurar rama principal como main
Write-Host "Configurando rama principal como 'main'..." -ForegroundColor Cyan
git branch -M main

# Subir al repositorio
Write-Host "Subiendo código a GitHub (git push)..." -ForegroundColor Green
git push -u origin main --force

if ($LASTEXITCODE -eq 0) {
    Write-Host "¡Código subido exitosamente a GitHub!" -ForegroundColor Green
} else {
    Write-Host "Hubo un problema al subir el código. Asegúrate de tener permisos de escritura en el repositorio." -ForegroundColor Red
}
