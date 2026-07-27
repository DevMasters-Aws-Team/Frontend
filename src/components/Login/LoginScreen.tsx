import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../stores/appStore';

// ============ COGNITO CONFIG ============
const COGNITO_DOMAIN    = 'us-east-15lj0ruoce';
const COGNITO_CLIENT_ID = '7jur73ni8f6pcu0cntrpbsfo8v';
const COGNITO_REGION    = 'us-east-1';
const REDIRECT_URI      = window.location.origin + '/';

const COGNITO_LOGIN_URL =
  `https://${COGNITO_DOMAIN}.auth.${COGNITO_REGION}.amazoncognito.com/login` +
  `?response_type=token&client_id=${COGNITO_CLIENT_ID}` +
  `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=openid+email+phone`;
// =========================================

/**
 * Patrón hexagonal SVG – fondo tipo panal tecnológico.
 * Se renderiza como fondo decorativo en el panel derecho.
 */
const HexPattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="100%"
    height="100%"
    aria-hidden="true"
  >
    <defs>
      {/* Un hexágono de 40×46 px con gap */}
      <pattern id="hex-bee" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
        {/* Fila 1 */}
        <polygon
          points="30,2 56,17 56,47 30,62 4,47 4,17"
          fill="none"
          stroke="#FCD34D"
          strokeWidth="0.8"
        />
        {/* Fila 2 – desplazada */}
        <polygon
          points="60,28 86,43 86,73 60,88 34,73 34,43"
          fill="none"
          stroke="#FCD34D"
          strokeWidth="0.8"
        />
        <polygon
          points="0,28 26,43 26,73 0,88 -26,73 -26,43"
          fill="none"
          stroke="#FCD34D"
          strokeWidth="0.8"
        />
      </pattern>

      {/* Gradiente radial para efecto de profundidad */}
      <radialGradient id="bee-vignette" cx="50%" cy="50%" r="60%">
        <stop offset="0%"   stopColor="#1A1200" stopOpacity="0.0" />
        <stop offset="100%" stopColor="#000000"  stopOpacity="0.75" />
      </radialGradient>
    </defs>

    {/* Capa de hexágonos */}
    <rect width="100%" height="100%" fill="url(#hex-bee)" className="hex-grid" />
    {/* Segunda capa rotada para densidad */}
    <rect
      width="100%"
      height="100%"
      fill="url(#hex-bee)"
      transform="rotate(30, 0, 0) translate(10, -20)"
      className="hex-grid-2"
    />
    {/* Viñeta */}
    <rect width="100%" height="100%" fill="url(#bee-vignette)" />
  </svg>
);

/**
 * LoginScreen: Autenticación para ingenieros SRE
 * Tema abeja – amarillo + negro + panal hexagonal tecnológico
 */
export const LoginScreen: React.FC = () => {
  const { login } = useAppStore();
  const [email, setEmail]       = useState('admin@devmasters.aws');
  const [password, setPassword] = useState('');

  // Capturar token Cognito desde hash URL (redirect callback)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.includes('id_token')) {
      const params  = new URLSearchParams(hash.substring(1));
      const idToken = params.get('id_token');
      if (idToken) {
        try {
          const payload = JSON.parse(atob(idToken.split('.')[1]));
          console.info('[Cognito] Login exitoso:', payload.email || payload.sub);
          login();
          window.history.replaceState(null, '', window.location.pathname);
        } catch (err) {
          console.error('[Cognito] Error parseando token:', err);
        }
      }
    }
  }, [login]);

  const handleMockLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.info('[Auth] Login mock:', email);
    login();
  };

  const handleCognitoLogin = () => {
    window.location.href = COGNITO_LOGIN_URL;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background: 'radial-gradient(ellipse at 30% 60%, #1a1000 0%, #000000 70%)' }}>

      {/* Partículas de puntos dorados sutiles (decorativas) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-yellow-400"
            style={{
              width:  `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              left:   `${(i * 17 + 5) % 95}%`,
              top:    `${(i * 23 + 8) % 90}%`,
              opacity: 0.08 + (i % 4) * 0.03,
              animation: `agentGlow ${4 + (i % 5)}s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Tarjeta principal */}
      <div
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[520px]"
        style={{
          background: 'linear-gradient(145deg, #111108 0%, #0D0D0A 100%)',
          border:     '1px solid rgba(252,211,77,0.18)',
          boxShadow:  '0 0 60px rgba(252,211,77,0.08), 0 32px 64px rgba(0,0,0,0.7)',
        }}
      >
        {/* ── Panel Izquierdo: Formulario ── */}
        <div className="relative w-full md:w-[52%] p-8 md:p-12 flex flex-col justify-between z-10">

          {/* Logo + título producto */}
          <div className="space-y-7">
            <div className="flex items-center gap-3">
              <img src="/assets/img/logo_devmaster.png" alt="DevMasters" className="h-8 opacity-90" />
              <div>
                <span className="block text-[10px] font-bold tracking-[0.2em] uppercase"
                      style={{ color: '#FCD34D' }}>
                  SRE ANALYZER
                </span>
                <span className="block text-[9px] tracking-widest uppercase text-kiro-muted">
                  Powered by Carmen AI
                </span>
              </div>
            </div>

            {/* Encabezado */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                Bienvenido de{' '}
                <span style={{
                  background: 'linear-gradient(90deg, #FCD34D, #F59E0B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>vuelta</span>
              </h1>
              <p className="text-xs text-kiro-muted mt-1.5">
                Monitoreo autónomo AWS · Incidentes resueltos en segundos
              </p>
            </div>

            {/* Botón Cognito — acción principal */}
            <button
              onClick={handleCognitoLogin}
              className="bee-btn w-full flex items-center justify-center gap-2.5 py-3 px-4 text-sm"
              aria-label="Iniciar sesión con AWS Cognito"
            >
              {/* Ícono AWS */}
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10
                  10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93
                  0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54
                  c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2
                  c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06
                  5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
              Ingresar con AWS Cognito
            </button>

            {/* Separador */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: 'rgba(252,211,77,0.12)' }} />
              <span className="text-[10px] text-kiro-muted whitespace-nowrap">acceso rápido (dev)</span>
              <div className="flex-1 h-px" style={{ background: 'rgba(252,211,77,0.12)' }} />
            </div>

            {/* Formulario mock desarrollo */}
            <form onSubmit={handleMockLogin} className="space-y-4">
              <div>
                <label className="block text-[11px] font-medium mb-1.5"
                       style={{ color: 'rgba(252,211,77,0.7)' }}
                       htmlFor="login-email">
                  Usuario o Correo
                </label>
                <input
                  id="login-email"
                  type="text"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  className="bee-input"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1.5"
                       style={{ color: 'rgba(252,211,77,0.7)' }}
                       htmlFor="login-password">
                  Contraseña
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  placeholder="cualquier valor (mock)"
                  autoComplete="current-password"
                  className="bee-input"
                />
              </div>
              <button
                type="submit"
                className="purple-btn px-8 py-2.5 text-xs font-bold text-white"
              >
                Acceso Rápido (Dev)
              </button>
            </form>
          </div>

          {/* Footer */}
          <p className="text-[11px] text-kiro-muted pt-6">© 2026 DevMasters AWS Team</p>
        </div>

        {/* ── Panel Derecho: Carmen + Panal ── */}
        <div
          className="relative w-full md:w-[48%] flex flex-col items-center justify-center p-8 gap-6 overflow-hidden"
          style={{
            borderLeft:  '1px solid rgba(252,211,77,0.12)',
            background:  'linear-gradient(160deg, #0D0A00 0%, #070500 100%)',
          }}
        >
          {/* Fondo hexagonal */}
          <div className="absolute inset-0" aria-hidden="true">
            <HexPattern className="w-full h-full" />
          </div>

          {/* Glow radial central */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              background: 'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(252,211,77,0.07) 0%, transparent 70%)',
            }}
          />

          {/* Avatar Carmen con glow */}
          <div className="relative z-10 flex flex-col items-center gap-5">
            <div
              className="w-36 h-36 rounded-full overflow-hidden agent-glow shrink-0"
              style={{ border: '3px solid #FCD34D' }}
            >
              <img
                src="/assets/img/Animacionv1CarmenIA.gif"
                alt="Carmen AI Agent"
                className="w-full h-full object-cover scale-150"
              />
            </div>

            {/* Nombre + badge */}
            <div className="text-center space-y-1.5">
              <div className="flex items-center justify-center gap-2">
                <h2 className="text-xl font-bold text-white">Carmen</h2>
                {/* Badge status */}
                <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.3)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 bee-pulse inline-block" />
                  Activa
                </span>
              </div>
              <p className="text-xs text-kiro-muted">Tu Agente SRE Autónomo</p>
            </div>

            {/* Capabilities chips */}
            <div className="flex flex-wrap justify-center gap-2 max-w-[220px]">
              {['CloudWatch', 'Auto-Remediación', 'RAG Docs', 'Logs Explorer'].map((cap) => (
                <span
                  key={cap}
                  className="text-[10px] px-2.5 py-1 rounded-full font-medium"
                  style={{
                    background: 'rgba(252,211,77,0.08)',
                    color:      'rgba(252,211,77,0.8)',
                    border:     '1px solid rgba(252,211,77,0.2)',
                  }}
                >
                  {cap}
                </span>
              ))}
            </div>

            {/* Descripción */}
            <p className="text-[11px] text-center text-kiro-muted max-w-[200px] leading-relaxed">
              Diagnostica errores, analiza logs y remedia incidentes en segundos
            </p>
          </div>

          {/* Hexágonos decorativos sueltos en el fondo */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <svg className="w-full h-full opacity-[0.06]" viewBox="0 0 300 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="30,60 55,45 80,60 80,90 55,105 30,90" stroke="#FCD34D" strokeWidth="1"/>
              <polygon points="220,30 245,15 270,30 270,60 245,75 220,60" stroke="#FCD34D" strokeWidth="1"/>
              <polygon points="50,400 75,385 100,400 100,430 75,445 50,430" stroke="#FCD34D" strokeWidth="1"/>
              <polygon points="200,420 225,405 250,420 250,450 225,465 200,450" stroke="#FCD34D" strokeWidth="1"/>
              <polygon points="130,470 155,455 180,470 180,500 155,515 130,500" stroke="#FCD34D" strokeWidth="1"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
