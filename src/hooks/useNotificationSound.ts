import { useCallback, useRef } from 'react';
import { useAppStore } from '../stores/appStore';

type SoundType = 'alert' | 'success' | 'warning' | 'error';

const SOUND_PATHS: Record<SoundType, string> = {
  alert: '/assets/audio/notification.mp3',
  success: '/assets/audio/notification.mp3',
  warning: '/assets/audio/notification.mp3',
  error: '/assets/audio/notification.mp3',
};

/**
 * Hook para reproducir sonidos de notificación.
 * Respeta el estado soundsEnabled del store global.
 * 
 * Uso:
 * const { playSound } = useNotificationSound();
 * playSound('alert');  // Reproduce sonido de alerta
 * playSound('success'); // Reproduce sonido de éxito
 */
export function useNotificationSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const soundsEnabled = useAppStore((state) => state.soundsEnabled);

  const playSound = useCallback((type: SoundType = 'alert', volume: number = 0.5) => {
    // No reproducir si los sonidos están desactivados
    if (!soundsEnabled) {
      console.debug('[NotificationSound] Sonidos desactivados, saltando reproducción');
      return;
    }

    try {
      // Crear nuevo elemento de audio
      const audio = new Audio(SOUND_PATHS[type]);
      audio.volume = Math.min(1, Math.max(0, volume));
      
      // Guardar referencia para poder detenerlo
      audioRef.current = audio;
      
      // Reproducir
      audio.play().catch((err) => {
        console.warn('[NotificationSound] Error reproduciendo sonido:', err);
      });
    } catch (err) {
      console.warn('[NotificationSound] Error creando audio:', err);
    }
  }, [soundsEnabled]);

  const stopSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
  }, []);

  return { playSound, stopSound, soundsEnabled };
}
