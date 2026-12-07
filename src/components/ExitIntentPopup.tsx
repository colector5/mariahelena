import React, { useState, useEffect } from 'react';
import './exit-intent-popup.css';

const CloseIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/**
 * Controle de ativação do Exit Intent Popup.
 * Mantido como `false` durante o processo de aprovação no Google AdSense para evitar popups intrusivos.
 * Altere para `true` quando o material gratuito estiver pronto para disparar automaticamente.
 */
const IS_ACTIVE = false;

export const ExitIntentPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showCloseButton, setShowCloseButton] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const isValidEmail = emailRegex.test(email);

  useEffect(() => {
    if (!IS_ACTIVE) return;
    if (sessionStorage.getItem('closedAll') || sessionStorage.getItem('emailSubmitted')) return;

    if (!sessionStorage.getItem('siteEntryTime')) {
      sessionStorage.setItem('siteEntryTime', String(Date.now()));
    }

    const entryTime = Number(sessionStorage.getItem('siteEntryTime'));

    const triggerPopup = () => {
      if (!sessionStorage.getItem('closedAll') && !sessionStorage.getItem('emailSubmitted')) {
        setIsVisible(true);
      }
    };

    // Disparo discreto por tempo de permanência (30s)
    const elapsed = Date.now() - entryTime;
    const DISCREET_MS = 30000;
    const remainingDiscreet = Math.max(DISCREET_MS - elapsed, 0);
    const discreetTimer = setTimeout(triggerPopup, remainingDiscreet);

    // Disparo por intenção de saída no desktop (cursor saindo pelo topo)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        triggerPopup();
      }
    };

    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(discreetTimer);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      setShowCloseButton(false);
      const timer = setTimeout(() => setShowCloseButton(true), 4000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  const handleClose = () => {
    sessionStorage.setItem('closedAll', 'true');
    setIsVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail) return;
    setStatus('submitting');
    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, segment: 'casa-decoracao-jardim' }),
      });
      sessionStorage.setItem('emailSubmitted', 'true');
      setStatus('success');
      setTimeout(() => setIsVisible(false), 4500);
    } catch {
      sessionStorage.setItem('emailSubmitted', 'true');
      setStatus('success');
      setTimeout(() => setIsVisible(false), 4500);
    }
  };

  if (!IS_ACTIVE || !isVisible) return <></>;

  return (
    <div
      className="mht-popup-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mht-popup-title"
    >
      <div className="mht-popup-modal">
        {showCloseButton && (
          <button
            type="button"
            onClick={handleClose}
            className="mht-popup__close-btn"
            aria-label="Fechar janela"
          >
            <CloseIcon size={18} />
          </button>
        )}

        {status === 'success' ? (
          <div className="mht-popup__success">
            <div className="mht-popup__success-icon" aria-hidden="true">
              <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 id="mht-popup-title" className="mht-popup__success-title">
              Inscrição confirmada!
            </h2>
            <p className="mht-popup__success-text">
              Verifique seu e-mail para acessar nossos guias e checklists exclusivos de casa, reforma e jardim.
            </p>
          </div>
        ) : (
          <div className="mht-popup__body">
            <span className="mht-popup__badge">Guia Prático Gratuito</span>
            <h2 id="mht-popup-title" className="mht-popup__title">
              Planejando renovar sua casa, reforma ou jardim?
            </h2>
            <p className="mht-popup__desc">
              Antes de sair, receba gratuitamente o <strong>Checklist Prático da Casa Bem Planejada</strong> com medidas, dicas de iluminação, cultivo e ferramentas essenciais.
            </p>

            <form onSubmit={handleSubmit} className="mht-popup__form">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                aria-label="Seu melhor e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mht-popup__input"
                required
              />
              <button
                type="submit"
                disabled={!isValidEmail || status === 'submitting'}
                className="mht-popup__submit"
              >
                {status === 'submitting' ? 'Enviando...' : 'Quero Receber o Checklist'}
              </button>
            </form>

            <div
              className={`mht-popup__dismiss-wrap ${
                showCloseButton
                  ? 'mht-popup__dismiss-wrap--visible'
                  : 'mht-popup__dismiss-wrap--hidden'
              }`}
            >
              <button
                type="button"
                onClick={handleClose}
                className="mht-popup__dismiss-btn"
              >
                Agora não, quero apenas continuar lendo.
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExitIntentPopup;
