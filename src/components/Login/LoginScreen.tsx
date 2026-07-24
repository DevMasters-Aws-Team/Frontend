import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../stores/appStore';

// ============ COGNITO CONFIG ============
// Cambiar estos valores con los de tu User Pool
const COGNITO_DOMAIN = 'us-east-15lj0ruoce'; // Prefijo del dominio de Cognito
const COGNITO_CLIENT_ID = '7jur73ni8f6pcu0cntrpbsfo8v';
const COGNITO_REGION = 'us-east-1';
// La redirect URI debe estar registrada en Cognito App Client
const REDIRECT_URI = window.location.origin + '/'; // http://localhost:3000/ en dev

// Construye la URL del Hosted UI de Cognito
const COGNITO_LOGIN_URL = `https://${COGNITO_DOMAIN}.auth.${COGNITO_REGION}.amazoncognito.com/login?response_type=token&client_id=${COGNITO_CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=openid+email+phone`;
// =========================================

/**
 * Componente LoginScreen: Gestiona el inicio de sesión
 * Soporta: Login mock (dev) + AWS Cognito (prod)
 */
export const LoginScreen: React.FC = () => {
  const { login } = useAppStore();
  const [email, setEmail] = useState('admin@devmasters.aws');
  const [password, setPassword] = useState('');
  const [useCognito, setUseCognito] = useState(false);

  // Capturar token de Cognito si viene en el hash de la URL (redirect callback)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.includes('id_token')) {
      const params = new URLSearchParams(hash.substring(1));
      const idToken = params.get('id_token');
      if (idToken) {
        try {
          // Decodificar JWT para obtener info del usuario
          const payload = JSON.parse(atob(idToken.split('.')[1]));
          console.info('[Cognito] Login exitoso:', payload.email || payload.sub);
          login(); // Autenticar en el store
          // Limpiar el hash de la URL
          window.history.replaceState(null, '', window.location.pathname);
        } catch (err) {
          console.error('[Cognito] Error parseando token:', err);
        }
      }
    }
  }, [login]);

  // Login mock para desarrollo
  const handleMockLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.info('[Auth] Login mock:', email);
    login();
  };

  // Login con Cognito Hosted UI
  const handleCognitoLogin = () => {
    window.location.href = COGNITO_LOGIN_URL;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0C10] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-[#12131C] border border-[#222330] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[480px]">
        
        {/* Panel Izquierdo: Formulario de Login */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img src="/assets/img/logo_devmaster.png" alt="DevMasters" className="h-8" />
              <span className="text-xs font-bold text-white tracking-widest uppercase">SRE ANALYZER</span>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Iniciar Sesión</h2>
              <p className="text-xs text-kiro-muted mt-1">Monitoreo autónomo con Carmen AI</p>
            </div>

            {/* Botón Cognito (principal) */}
            <button 
              onClick={handleCognitoLogin}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white text-sm font-bold py-3 px-4 rounded-xl transition-all shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
              Ingresar con AWS Cognito
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-[#222330]"></div>
              <span className="text-[10px] text-kiro-muted">o acceso rápido (dev)</span>
              <div className="flex-1 h-px bg-[#222330]"></div>
            </div>

            {/* Form mock para desarrollo */}
            <form onSubmit={handleMockLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-kiro-muted mb-1">Usuario o Correo</label>
                <input 
                  type="text" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                  className="underline-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-kiro-muted mb-1">Contraseña</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="cualquier valor (mock)"
                  className="underline-input text-xs"
                />
              </div>

              <button type="submit" className="purple-btn px-8 py-2.5 text-xs font-bold text-white shadow-lg">
                Acceso Rápido (Dev)
              </button>
            </form>
          </div>

          <p className="text-[11px] text-kiro-muted pt-6">© 2026 DevMasters AWS Team</p>
        </div>

        {/* Panel Derecho: GIF de Carmen + Hero */}
        <div className="w-full md:w-1/2 relative bg-black flex flex-col items-center justify-center p-6 border-t md:border-t-0 md:border-l border-[#222330] gap-6">
          {/* GIF de Carmen con borde dorado */}
          <div className="w-32 h-32 rounded-full border-4 border-yellow-500 overflow-hidden shadow-[0_0_20px_rgba(234,179,8,0.3)]">
            <img 
              src="/assets/img/Animacionv1CarmenIA.gif" 
              alt="Carmen AI Agent" 
              className="w-full h-full object-cover scale-150"
            />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-bold text-white">Carmen</h3>
            <p className="text-xs text-kiro-muted">Tu Agente SRE Autónomo</p>
            <p className="text-[10px] text-kiro-muted mt-2 max-w-48">Diagnostica errores, analiza logs y remedia incidentes en segundos</p>
          </div>
        </div>

      </div>
    </div>
  );
};
