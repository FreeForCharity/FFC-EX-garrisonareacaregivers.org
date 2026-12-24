(() => {
  const expiresAt = Date.parse('2026-12-26T00:00:00-06:00');
  if (Date.now() >= expiresAt) return;

  const notice = document.createElement('aside');
  notice.setAttribute('aria-label', 'Holiday closure notice');
  notice.className = 'holiday-notice';

  const message = document.createElement('p');
  message.textContent =
    'The Thrift Store will be closed December 24 and 25 for Christmas Eve and Christmas Day.';

  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.textContent = 'Dismiss';
  dismiss.setAttribute('aria-label', 'Dismiss holiday closure notice');
  dismiss.addEventListener('click', () => notice.remove());

  const style = document.createElement('style');
  style.textContent = `
    .holiday-notice {
      position: fixed;
      z-index: 1000;
      bottom: max(16px, env(safe-area-inset-bottom));
      left: 50%;
      transform: translateX(-50%);
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 16px;
      width: min(720px, calc(100% - 24px));
      max-height: calc(100dvh - 32px);
      overflow-y: auto;
      padding: 20px;
      border: 2px solid #f1c66d;
      border-radius: 8px;
      background: #254c3b;
      color: #fff;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      font-family: Arial, Helvetica, sans-serif;
      font-size: 18px;
      line-height: 1.5;
    }
    .holiday-notice p { margin: 0; font-weight: 700; }
    .holiday-notice button {
      flex: 0 0 auto;
      min-height: 44px;
      padding: 8px 14px;
      border: 2px solid #fff;
      border-radius: 6px;
      background: #fff;
      color: #254c3b;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
    }
    .holiday-notice button:focus-visible { outline: 3px solid #f1c66d; outline-offset: 3px; }
    @media (max-width: 520px) {
      .holiday-notice { flex-direction: column; align-items: stretch; gap: 12px; padding: 16px; }
    }
    @media print { .holiday-notice { display: none; } }
  `;
  document.head.append(style);
  notice.append(message, dismiss);
  document.body.append(notice);
  const expiryCheck = setInterval(() => {
    if (Date.now() >= expiresAt) {
      notice.remove();
      clearInterval(expiryCheck);
    }
  }, 1000);
})();

