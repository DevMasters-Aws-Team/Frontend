# 🚀 Guía de Despliegue en AWS (Amplify & S3 + CloudFront)

Esta carpeta contiene los scripts y configuraciones necesarias para desplegar la aplicación **Kiro Frontend** en **AWS Amplify Hosting** y en **AWS S3 + CloudFront CDN**.

---

## ⚡ Opción 1: Despliegue Automatizado en AWS Amplify (Recomendado)

AWS Amplify se conecta automáticamente a tu repositorio Git (GitHub/CodeCommit) y ejecuta CI/CD automático con cada push a la rama `main`.

### Pasos:
1. Ir a la consola de **AWS Amplify Hosting**.
2. Seleccionar **Host Web App** y conectar tu repositorio de GitHub.
3. El archivo `amplify.yml` (incluido en la raíz del proyecto) será detectado automáticamente:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
4. Haz clic en **Save and Deploy**. Tu aplicación estará disponible en un subdominio `.amplifyapp.com` con SSL gratuito.

---

## ⚡ Opción 2: Despliegue Serverless en AWS S3 + CloudFront

### Prerrequisitos:
- **AWS CLI instalado y configurado**: `aws configure`

### Comandos de Despliegue:

#### Windows PowerShell:
```powershell
.\deployment\deploy-s3.ps1 -S3Bucket "tu-bucket-kiro" -CloudFrontDistributionId "E1234567890XYZ"
```

#### Linux / macOS / Git Bash:
```bash
chmod +x deployment/deploy-s3.sh
./deployment/deploy-s3.sh "tu-bucket-kiro" "E1234567890XYZ" "us-east-1"
```

#### Usando Makefile:
```bash
make -f deployment/Makefile S3_BUCKET=tu-bucket-kiro CLOUDFRONT_ID=E1234567890XYZ deploy-s3
```
