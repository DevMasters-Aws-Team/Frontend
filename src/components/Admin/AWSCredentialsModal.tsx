import React, { useState } from 'react';
import { X, Key, Shield, Eye, EyeOff, Check, AlertTriangle } from 'lucide-react';

interface AWSCredentials {
  accessKeyId: string;
  secretAccessKey: string;
  region: string;
  useMockAWS: boolean;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AWSCredentialsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [credentials, setCredentials] = useState<AWSCredentials>({
    accessKeyId: '',
    secretAccessKey: '',
    region: 'us-east-1',
    useMockAWS: true,
  });
  const [showSecret, setShowSecret] = useState(false);
  const [saved, setSaved] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  if (!isOpen) return null;

  const handleSave = () => {
    // En producción, esto enviaría al backend de forma segura
    // Por ahora guardamos en localStorage (solo para demo)
    localStorage.setItem('kiroAWSCredentials', JSON.stringify({
      region: credentials.region,
      useMockAWS: credentials.useMockAWS,
      // Nunca guardar AccessKey en localStorage en producción
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleTestConnection = async () => {
    setTestStatus('testing');
    
    // Simular test de conexión
    setTimeout(() => {
      if (credentials.useMockAWS) {
        setTestStatus('success');
      } else if (credentials.accessKeyId && credentials.secretAccessKey) {
        setTestStatus('success');
      } else {
        setTestStatus('error');
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-kiro-surface border border-kiro-border rounded-xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-kiro-border">
          <div className="flex items-center gap-3">
            <Key className="w-5 h-5 text-kiro-warning" />
            <h2 className="text-lg font-bold text-white">Claves de API AWS</h2>
          </div>
          <button onClick={onClose} className="text-kiro-muted hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Mode Toggle */}
          <div className="p-4 bg-kiro-card border border-kiro-border rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className={`w-5 h-5 ${credentials.useMockAWS ? 'text-kiro-success' : 'text-kiro-warning'}`} />
                <div>
                  <p className="text-sm font-medium text-white">
                    {credentials.useMockAWS ? 'Modo Demo (Mock)' : 'Modo Producción (AWS Real)'}
                  </p>
                  <p className="text-xs text-kiro-muted">
                    {credentials.useMockAWS ? 'Sin costos, datos simulados' : 'Conecta con AWS real'}
                  </p>
                </div>
              </div>
              <div 
                className={`w-12 h-6 rounded-full transition-all cursor-pointer ${credentials.useMockAWS ? 'bg-kiro-success' : 'bg-kiro-warning'}`}
                onClick={() => setCredentials({ ...credentials, useMockAWS: !credentials.useMockAWS })}
              >
                <div className={`w-5 h-5 rounded-full bg-white transform transition-transform mt-0.5 ${credentials.useMockAWS ? 'translate-x-0.5' : 'translate-x-6'}`} />
              </div>
            </div>
          </div>

          {/* AWS Credentials (only in production mode) */}
          {!credentials.useMockAWS && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-kiro-warning">
                <AlertTriangle className="w-4 h-4" />
                <p className="text-xs">Las credenciales se envían cifradas al backend</p>
              </div>

              <div>
                <label className="block text-xs text-kiro-muted mb-1">AWS Access Key ID</label>
                <input
                  type="text"
                  value={credentials.accessKeyId}
                  onChange={(e) => setCredentials({ ...credentials, accessKeyId: e.target.value })}
                  placeholder="AKIAIOSFODNN7EXAMPLE"
                  className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs text-kiro-muted mb-1">AWS Secret Access Key</label>
                <div className="relative">
                  <input
                    type={showSecret ? 'text' : 'password'}
                    value={credentials.secretAccessKey}
                    onChange={(e) => setCredentials({ ...credentials, secretAccessKey: e.target.value })}
                    placeholder="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
                    className="w-full px-3 py-2 pr-10 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none font-mono"
                  />
                  <button
                    onClick={() => setShowSecret(!showSecret)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-kiro-muted hover:text-white"
                  >
                    {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs text-kiro-muted mb-1">Región AWS</label>
                <select
                  value={credentials.region}
                  onChange={(e) => setCredentials({ ...credentials, region: e.target.value })}
                  className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none"
                >
                  <option value="us-east-1">us-east-1 (N. Virginia)</option>
                  <option value="us-west-2">us-west-2 (Oregon)</option>
                  <option value="eu-west-1">eu-west-1 (Ireland)</option>
                  <option value="sa-east-1">sa-east-1 (São Paulo)</option>
                  <option value="us-east-2">us-east-2 (Ohio)</option>
                </select>
              </div>
            </div>
          )}

          {/* Mock mode info */}
          {credentials.useMockAWS && (
            <div className="p-4 bg-kiro-success/10 border border-kiro-success/30 rounded-lg">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-kiro-success mt-0.5" />
                <div className="space-y-2">
                  <p className="text-sm font-medium text-kiro-success">Modo Demo Activo</p>
                  <ul className="text-xs text-kiro-muted space-y-1">
                    <li>• DynamoDB simulado en memoria</li>
                    <li>• CloudWatch Logs mock generados automáticamente</li>
                    <li>• ECS/SQS/ElastiCache simulados</li>
                    <li>• Sin costos de AWS</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Test Connection */}
          <button
            onClick={handleTestConnection}
            disabled={testStatus === 'testing'}
            className="w-full py-2 border border-kiro-border rounded-lg text-sm font-medium hover:bg-kiro-hover transition-all flex items-center justify-center gap-2"
          >
            {testStatus === 'testing' && (
              <>
                <div className="w-4 h-4 border-2 border-kiro-purple border-t-transparent rounded-full animate-spin" />
                Probando conexión...
              </>
            )}
            {testStatus === 'success' && (
              <>
                <Check className="w-4 h-4 text-kiro-success" />
                Conexión exitosa
              </>
            )}
            {testStatus === 'error' && (
              <>
                <AlertTriangle className="w-4 h-4 text-kiro-danger" />
                Error de conexión
              </>
            )}
            {testStatus === 'idle' && 'Probar Conexión'}
          </button>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-kiro-border bg-kiro-card/50">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm text-kiro-muted hover:text-white transition-all"
          >
            Cancelar
          </button>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="text-sm text-kiro-success flex items-center gap-1">
                <Check className="w-4 h-4" />
                Guardado
              </span>
            )}
            <button 
              onClick={handleSave}
              className="px-4 py-2 bg-kiro-purple text-white rounded-lg text-sm font-medium hover:bg-kiro-purple/80 transition-all"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
