#!/usr/bin/env bash
# ==============================================================================
# SCRIPT DE DESPLIEGUE AUTOMÁTICO EN AWS S3 + CLOUDFRONT (BASH / LINUX / MAC)
# Proyecto: Kiro Frontend - Observabilidad CloudWatch
# ==============================================================================

set -e

S3_BUCKET=${1:-"kiro-frontend-s3-bucket"}
CLOUDFRONT_DIST_ID=${2:-"E1234567890XYZ"}
AWS_REGION=${3:-"us-east-1"}

echo "🚀 [1/3] Compilando la aplicación React + Vite..."
cd "$(dirname "$0")/.."
npm run build

echo "📦 [2/3] Sincronizando la carpeta 'dist/' con el bucket AWS S3: s3://$S3_BUCKET..."
aws s3 sync dist/ "s3://$S3_BUCKET" --delete --region "$AWS_REGION"

if [ "$CLOUDFRONT_DIST_ID" != "E1234567890XYZ" ]; then
  echo "⚡ [3/3] Invalidando la caché de AWS CloudFront CDN ($CLOUDFRONT_DIST_ID)..."
  aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_DIST_ID" --paths "/*"
else
  echo "ℹ️ [3/3] No se especificó distribución CloudFront. Omitiendo invalidación."
fi

echo " Despliegue en AWS finalizado con éxito."
