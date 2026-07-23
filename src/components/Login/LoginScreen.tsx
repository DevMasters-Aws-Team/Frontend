import React, { useState } from 'react';
import { useAppStore } from '../../stores/appStore';

/**
 * Componente LoginScreen: Gestiona el inicio de sesión del ingeniero SRE
 * y muestra la imagen promocional DevMasters AWS.
 */
export const LoginScreen: React.FC = () => {
  const { login } = useAppStore();
  const [email, setEmail] = useState('admin@devmasters.aws');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.info('[Auth] Autenticando usuario SRE:', email);
    login();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0C10] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-[#12131C] border border-[#222330] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[480px]">
        
        {/* Panel Izquierdo: Formulario de Login */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-white tracking-widest uppercase">SRE ANALYZER</span>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Iniciar Sesión en el Sistema</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 pt-2">
              <div>
                <label className="block text-xs font-medium text-kiro-muted mb-1">Usuario o Correo Electrónico</label>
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
                  required 
                  className="underline-input text-xs"
                />
              </div>

              <div className="pt-4">
                <button type="submit" className="purple-btn px-8 py-2.5 text-xs font-bold text-white shadow-lg">
                  Ingresar
                </button>
              </div>
            </form>
          </div>

          <p className="text-[11px] text-kiro-muted pt-6">© 2026 DevMasters</p>
        </div>

        {/* Panel Derecho: Imagen Hero de Login (/assets/img/login-hero.png) */}
        <div className="w-full md:w-1/2 relative bg-black flex items-center justify-center p-2 border-t md:border-t-0 md:border-l border-[#222330]">
          <img 
            src="/assets/img/login-hero.png" 
            alt="DevMasters AWS Escudo" 
            className="w-full h-full object-cover rounded-2xl opacity-90" 
          />
        </div>

      </div>
    </div>
  );
};
