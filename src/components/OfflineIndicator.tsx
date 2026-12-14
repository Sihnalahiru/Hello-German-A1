import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { UiLanguage } from '../types';

export const OfflineIndicator: React.FC<{ uiLang: UiLanguage }> = ({ uiLang }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-5 left-4 z-50 flex items-center gap-2.5 rounded-2xl border-2 border-amber-700/30 bg-amber-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>
        {uiLang === 'si'
          ? 'Offline Mode — සුරකින ලද Goethe ශ්‍රව්‍ය ගොනු ක්‍රියාත්මකයි.'
          : 'Offline Mode — Cached Goethe audio & lessons active.'}
      </span>
    </div>
  );
};
