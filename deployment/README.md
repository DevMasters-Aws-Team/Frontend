# 🚀 Guía de Despliegue en AWS (S3 + CloudFront CDN)

Esta carpeta contiene los scripts y configuraciones necesarias para desplegar la aplicación **Kiro Frontend** de forma Serverless en **AWS S3** respaldado por la CDN **AWS CloudFront**.

---

## 🛠️ Prerrequisitos

1. **AWS CLI instalado y configurado**:
   ```bash
   aws configure
   ```
   Introduce tu `AWS Access Key ID`, `AWS Secret Access Key` y región (ej: `us-east-1`).

2. **Bucket de Amazon S3 existente y configurado para Static Website Hosting**:
   - Política del bucket habilitada para lectura pública o acceso restringido por OAC (Origin Access Control) de CloudFront.

3. **Distribución de CloudFront (Opcional pero recomendado)**:
   - Apuntando al origen del Bucket S3 con soporte HTTPS y redirección de errores SPA (`404` -> `/index.html` con código `200`).

---

## ⚡ Comandos de Despliegue

### Opción 1: Ejecutar script en Windows PowerShell
```powershell
.\deployment\deploy-s3.ps1 -S3Bucket "tu-bucket-kiro" -CloudFrontDistributionId "E1234567890XYZ"
```

### Opción 2: Ejecutar script en Linux / macOS / Git Bash
```bash
chmod +x deployment/deploy-s3.sh
./deployment/deploy-s3.sh "tu-bucket-kiro" "E1234567890XYZ" "us-east-1"
```

### Opción 3: Usando `make`
```bash
make -f deployment/Makefile S3_BUCKET=tu-bucket-kiro CLOUDFRONT_ID=E1234567890XYZ deploy-s3
```

---

## 🔄 Flujo del Despliegue
1. Se ejecuta la compilación de producción optimizada: `npm run build` (genera el paquete estático minimizado en la carpeta `dist/`).
2. Sincronización eficiente con S3: `aws s3 sync dist/ s3://<tu-bucket> --delete` (sube solo los archivos modificados y borra obsoletos).
3. Invalidación de caché en CDN: `aws cloudfront create-invalidation --distribution-id <id> --paths "/*"` para refrescar la versión web inmediatamente para todos los usuarios.
