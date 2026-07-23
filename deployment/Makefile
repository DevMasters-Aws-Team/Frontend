# ==============================================================================
# MAKEFILE DE DESPLIEGUE EN AWS S3 + CLOUDFRONT
# Proyecto: Kiro Frontend
# ==============================================================================

S3_BUCKET ?= kiro-frontend-s3-bucket
CLOUDFRONT_ID ?= E1234567890XYZ
AWS_REGION ?= us-east-1

.PHONY: build install deploy-s3 clean

all: install build deploy-s3

install:
	@echo "📥 Instalando dependencias de Node.js..."
	npm install

build:
	@echo "🔨 Compilando bundle de producción..."
	npm run build

deploy-s3:
	@echo "🚀 Sincronizando con AWS S3: s3://$(S3_BUCKET)..."
	aws s3 sync dist/ s3://$(S3_BUCKET) --delete --region $(AWS_REGION)
	@if [ "$(CLOUDFRONT_ID)" != "E1234567890XYZ" ]; then \
		echo "⚡ Invalidando caché de CloudFront..."; \
		aws cloudfront create-invalidation --distribution-id $(CLOUDFRONT_ID) --paths "/*"; \
	fi

clean:
	@echo "🧹 Limpiando directorio dist/..."
	rm -rf dist
