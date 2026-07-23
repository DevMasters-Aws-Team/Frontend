# ==============================================================================
# SCRIPT DE DESPLIEGUE AUTOMÁTICO EN AWS S3 + CLOUDFRONT (WINDOWS POWERSHELL)
# Proyecto: Kiro Frontend - Observabilidad CloudWatch
# ==============================================================================

param (
    [string]$S3Bucket = "kiro-frontend-s3-bucket",
    [string]$CloudFrontDistributionId = "E1234567890XYZ",
    [string]$AWSRegion = "us-east-1"
)

Write-Host "🚀 [1/3] Compilando la aplicación React + Vite..." -ForegroundColor Cyan
Set-Location -Path "$PSScriptRoot\.."
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error en la compilación con 'npm run build'. Abortando despliegue." -ForegroundColor Red
    exit 1
}

Write-Host "Sincronizando la carpeta 'dist/' con el bucket AWS S3: s3://$S3Bucket..." -ForegroundColor Cyan
aws s3 sync dist/ "s3://$S3Bucket" --delete --region $AWSRegion

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error al sincronizar con AWS S3. Revisa las credenciales de AWS CLI ('aws configure')." -ForegroundColor Red
    exit 1
}

if ($CloudFrontDistributionId -and $CloudFrontDistributionId -ne "E1234567890XYZ") {
    Write-Host "⚡ [3/3] Invalidando la caché de AWS CloudFront CDN ($CloudFrontDistributionId)..." -ForegroundColor Cyan
    aws cloudfront create-invalidation --distribution-id $CloudFrontDistributionId --paths "/*"
} else {
    Write-Host "ℹ️ [3/3] No se especificó una Distribución de CloudFront real. Omitiendo invalidación de caché." -ForegroundColor Yellow
}

Write-Host " Despliegue en AWS finalizado con éxito." -ForegroundColor Green
