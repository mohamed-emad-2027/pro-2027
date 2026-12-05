(() => {
  let deferredPrompt = null;
  let installBtn = null;

  function createInstallButton() {
    if (installBtn) return installBtn;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'pwa-auto-install-btn';
    btn.textContent = '📲 تثبيت التطبيق';

    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '18px',
      left: '18px',
      zIndex: '99999',
      padding: '12px 18px',
      borderRadius: '999px',
      border: 'none',
      backgroundColor: '#0f172a',
      color: '#ffffff',
      fontSize: '15px',
      fontWeight: '700',
      fontFamily: 'inherit',
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.28)',
      cursor: 'pointer',
      display: 'none'
    });

    btn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (outcome === 'accepted') {
        btn.style.display = 'none';
      }
    });

    (document.body || document.documentElement).appendChild(btn);
    installBtn = btn;
    return btn;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = createInstallButton();
    btn.style.display = 'inline-flex';
    btn.style.alignItems = 'center';
    btn.style.gap = '6px';
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    if (installBtn) {
      installBtn.style.display = 'none';
    }
  });
})();
