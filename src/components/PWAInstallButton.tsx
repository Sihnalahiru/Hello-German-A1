import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { UiLanguage } from '../types';

interface PWAInstallButtonProps {
  uiLang: UiLanguage;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ uiLang, compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const label =
    uiLang === 'si' ? 'ඇප් එක ස්ථාපනය' : 'Install App';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F2942] text-white font-medium transition-colors hover:bg-[#193B5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'px-3 py-2 text-xs min-h-[40px]' : 'px-4 py-2 text-sm min-h-[40px]'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
        >
          <Smartphone className="w-4 h-4 shrink-0 text-[#0F2942]" />
          <span>{uiLang === 'si' ? 'iPhone සඳහා ස්ථාපනය' : 'Install on iOS'}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3 id="ios-install-title" className="text-lg font-bold text-slate-900">
                  {uiLang === 'si' ? 'iPhone / iPad හි ස්ථාපනය කරන්න' : 'Install on iPhone / iPad'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed">
                <p>
                  1. Tap the <strong>Share</strong> icon in Safari’s toolbar.
                </p>
                <p>
                  2. Scroll down and select <strong>Add to Home Screen</strong>.
                </p>
                {uiLang !== 'en' && (
                  <p className="pt-2 border-t border-slate-100 text-slate-700">
                    1. Safari හි <strong>Share</strong> බොත්තම ඔබන්න.<br />
                    2. <strong>Add to Home Screen</strong> තෝරා එක් කරන්න.
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-[#0F2942] py-2.5 text-sm font-medium text-white hover:bg-[#193B5C] transition-colors cursor-pointer"
              >
                {uiLang === 'si' ? 'වසන්න' : 'Got it'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
