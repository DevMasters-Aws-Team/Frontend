import React, { useState } from 'react';
import { Paperclip, Send, Loader2 } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useNotificationSound } from '../../hooks/useNotificationSound';
import { AttachedDocsPills } from './AttachedDocsPills';

interface ChatMessage {
  id: string;
  sender: 'user' | 'carmen';
  text: string;
  docsApplied?: string[];
  source?: 'llm' | 'fallback';
}

/**
 * Componente CarmenChat: Interfaz de conversación RAG con Carmen Agente AWS SRE.
 * Permite adjuntar documentos de la biblioteca vectorial y realizar consultas.
 */
export const CarmenChat: React.FC = () => {
  const { openDocModal, attachedDocs } = useAppStore();
  const { playSound } = useNotificationSound();
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'carmen',
      text: 'Hola. Puedes adjuntar un documento con el botón del clip 📎 o realizar directamente tus preguntas sobre tus microservicios AWS.',
      source: 'fallback'
    }
  ]);

  const handleSend = async () => {
    const text = inputText.trim();
    if (!text || isLoading) return;

    console.info('[CarmenChat] Enviando mensaje de usuario con', attachedDocs.length, 'documentos adjuntos:', text);

    const userMsgId = 'usr_' + Date.now();
    const docNames = attachedDocs.map(d => d.name);

    const newUserMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text,
      docsApplied: docNames
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      // Leer URL base del Agente Carmen en producción o usar local proxy /chat
      const chatBaseUrl = import.meta.env.VITE_CHAT_API_URL || '';
      
      const response = await fetch(`${chatBaseUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          context: docNames.length > 0 ? `Documentos adjuntos: ${docNames.join(', ')}` : undefined,
          history: messages.slice(-6).map(m => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Error al conectar con Carmen');
      }

      const data = await response.json();
      
      console.info('[CarmenChat] Respuesta recibida de Carmen:', data.source);
      playSound('alert', 0.4);
      
      const carmenMsgId = 'car_' + Date.now();

      const newCarmenMsg: ChatMessage = {
        id: carmenMsgId,
        sender: 'carmen',
        text: data.response,
        docsApplied: docNames,
        source: data.source
      };

      setMessages((prev) => [...prev, newCarmenMsg]);
    } catch (error) {
      console.error('[CarmenChat] Error:', error);
      playSound('error', 0.5);
      
      const errorMsg: ChatMessage = {
        id: 'err_' + Date.now(),
        sender: 'carmen',
        text: 'Lo siento, hubo un error al procesar tu consulta. Por favor, intenta de nuevo.',
        source: 'fallback'
      };
      
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-between max-w-4xl mx-auto w-full h-full">
      
      <div className="text-center space-y-2 mt-4 mb-6">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
          Hola, <span className="text-kiro-purple">DevMasters</span>
        </h1>
        <p className="text-xs md:text-sm text-kiro-muted max-w-lg mx-auto">
          Haz consultas a Carmen sobre tu backend o adjunta documentación para darle contexto.
        </p>
      </div>

      {/* MENSAJES DE CHAT */}
      <div className="w-full max-w-3xl space-y-4 mb-6 flex-1 overflow-y-auto pr-1">
        {messages.map((msg) => (
          <div key={msg.id}>
            {msg.sender === 'user' ? (
              <div className="flex justify-end">
                <div className="bg-kiro-purple text-white p-3 rounded-2xl max-w-xl text-xs shadow-md">
                  {msg.docsApplied && msg.docsApplied.length > 0 && (
                    <div className="mb-1">
                      {msg.docsApplied.map((d, i) => (
                        <span key={i} className="text-[10px] bg-black/40 text-kiro-secondary px-2 py-0.5 rounded-full mr-1 mb-1 inline-block border border-kiro-purple/30">
                          📎 {d}
                        </span>
                      ))}
                    </div>
                  )}
                  {msg.text}
                </div>
              </div>
            ) : (
              <div className="flex items-start space-x-3">
                <img 
                  src="/assets/img/carmen-agent-avatar.jpeg" 
                  alt="Carmen Avatar Logo" 
                  className="w-7 h-7 rounded-full object-cover border border-kiro-border shrink-0" 
                />
                <div className="glass-card p-4 rounded-2xl max-w-2xl text-xs space-y-2">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-kiro-secondary">Carmen Agente SRE</p>
                    {msg.source && (
                      <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                        msg.source === 'llm' 
                          ? 'bg-kiro-success/20 text-kiro-success' 
                          : 'bg-kiro-warning/20 text-kiro-warning'
                      }`}>
                        {msg.source === 'llm' ? '🧠 LLM' : '⚙️ Reglas'}
                      </span>
                    )}
                  </div>
                  <p className="text-kiro-text whitespace-pre-wrap">{msg.text}</p>
                  {msg.docsApplied && msg.docsApplied.length > 0 && (
                    <div className="bg-black p-3 rounded-lg border border-kiro-border font-mono text-[11px] text-gray-300">
                      [Documentación Aplicada] {msg.docsApplied.join(', ')}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Indicador de "Carmen está pensando..." */}
        {isLoading && (
          <div className="flex items-start space-x-3 animate-pulse">
            <img 
              src="/assets/img/carmen-agent-avatar.jpeg" 
              alt="Carmen thinking" 
              className="w-7 h-7 rounded-full object-cover border border-kiro-purple/50 shrink-0" 
            />
            <div className="glass-card p-4 rounded-2xl max-w-2xl text-xs space-y-2 border border-kiro-purple/20">
              <div className="flex items-center gap-2">
                <p className="font-bold text-kiro-secondary">Carmen Agente SRE</p>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-kiro-purple/20 text-kiro-purple animate-pulse">
                  ⏳ Pensando...
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-kiro-purple" />
                <span className="text-kiro-muted text-[11px]">
                  Analizando con Amazon Bedrock Nova Lite...
                </span>
              </div>
              <div className="flex gap-1 mt-1">
                <div className="w-2 h-2 bg-kiro-purple/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-kiro-purple/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-kiro-purple/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* BARRA DE ENTRADA CON TARJETAS PEQUEÑAS DE DOCUMENTOS ADJUNTOS */}
      <div className="w-full max-w-3xl relative mt-auto pb-2">
        <AttachedDocsPills />

        <div className="bg-kiro-card border border-kiro-border rounded-full p-2 pl-4 pr-2 flex items-center justify-between shadow-xl focus-within:border-kiro-purple transition-all">
          <button 
            onClick={openDocModal} 
            className="text-kiro-muted hover:text-kiro-purple p-1.5 rounded-full transition-colors mr-1 flex items-center space-x-1" 
            title="Adjuntar Documentos al RAG"
          >
            <Paperclip className="h-5 w-5 transform -rotate-45" />
          </button>

          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Haz una consulta sobre la documentación o tus microservicios AWS..." 
            className="bg-transparent text-white placeholder-kiro-muted text-xs focus:outline-none w-full pr-3" 
          />
          
          <button 
            onClick={handleSend} 
            disabled={isLoading || !inputText.trim()}
            className="w-8 h-8 rounded-full bg-kiro-purple hover:bg-purple-700 text-white flex items-center justify-center transition-all shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

    </main>
  );
};
