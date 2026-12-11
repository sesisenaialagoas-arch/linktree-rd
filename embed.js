(function () {
  if (window.__rdLinktreeEmbedLoaded) {
    if (typeof window.__rdLinktreeMountAll === 'function') {
      window.__rdLinktreeMountAll();
    }
    return;
  }
  window.__rdLinktreeEmbedLoaded = true;

  var DEFAULT_ORIGIN = 'https://linktree-rd.vercel.app';
  var scriptEl = document.currentScript;
  var BASE_ORIGIN = DEFAULT_ORIGIN;
  try {
    if (scriptEl && scriptEl.src) {
      BASE_ORIGIN = new URL(scriptEl.src).origin;
    }
  } catch (e) {}

  var SVG_ICONS = {
    whatsapp: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#25D366"/><path fill="#FFFFFF" d="M16.03 6.5c-5.22 0-9.46 4.24-9.46 9.46 0 1.67.44 3.29 1.27 4.72L6.5 25.5l4.94-1.3a9.42 9.42 0 0 0 4.59 1.19c5.22 0 9.46-4.24 9.46-9.46S21.25 6.5 16.03 6.5zm5.5 13.38c-.23.65-1.35 1.24-1.88 1.32-.48.07-1.09.1-1.76-.11-.41-.13-.93-.3-1.59-.59-2.8-1.21-4.63-4.03-4.77-4.22-.14-.19-1.14-1.52-1.14-2.89s.72-2.05.98-2.33c.26-.28.56-.35.75-.35h.53c.17 0 .4-.06.63.48.23.56.79 1.93.86 2.07.07.14.12.3.02.49-.09.19-.14.3-.28.47l-.42.49c-.14.14-.29.29-.12.57.16.28.72 1.19 1.55 1.93 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.61-.07.16-.19.7-.82.88-1.1.19-.28.37-.23.63-.14.26.09 1.63.77 1.91.91.28.14.47.21.53.33.07.12.07.68-.16 1.33z"/></svg>',
    instagram: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><defs><radialGradient id="ig-grad-rd" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="5%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285AEB"/></radialGradient></defs><rect width="32" height="32" rx="8" fill="url(#ig-grad-rd)"/><path fill="#FFFFFF" d="M16 9.6c2.08 0 2.33.01 3.15.05 2.11.1 3.1 1.1 3.2 3.2.04.82.05 1.07.05 3.15s-.01 2.33-.05 3.15c-.1 2.1-1.08 3.1-3.2 3.2-.82.04-1.07.05-3.15.05s-2.33-.01-3.15-.05c-2.12-.1-3.1-1.1-3.2-3.2-.04-.82-.05-1.07-.05-3.15s.01-2.33.05-3.15c.1-2.1 1.08-3.1 3.2-3.2.82-.04 1.07-.05 3.15-.05m0-1.6c-2.17 0-2.44.01-3.3.05-2.9.13-4.52 1.75-4.65 4.65-.04.86-.05 1.13-.05 3.3s.01 2.44.05 3.3c.13 2.9 1.75 4.52 4.65 4.65.86.04 1.13.05 3.3.05s2.44-.01 3.3-.05c2.9-.13 4.52-1.75 4.65-4.65.04-.86.05-1.13.05-3.3s-.01-2.44-.05-3.3c-.13-2.9-1.75-4.52-4.65-4.65-.86-.04-1.13-.05-3.3-.05zm0 3.9a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2zm0 6.76a2.66 2.66 0 1 1 0-5.32 2.66 2.66 0 0 1 0 5.32zm4.27-7.9a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92z"/></svg>',
    facebook: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1877F2"/><path fill="#FFFFFF" d="M21.2 20.3l.7-4.5h-4.3v-2.9c0-1.2.6-2.4 2.5-2.4h2v-3.8s-1.8-.3-3.5-.3c-3.6 0-5.9 2.2-5.9 6.1v3.3H8.8v4.5h3.9V32h4.9V20.3h3.6z"/></svg>',
    youtube: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#FF0000"/><path fill="#FFFFFF" d="M25.6 11.4a2.5 2.5 0 0 0-1.76-1.77C22.28 9.2 16 9.2 16 9.2s-6.28 0-7.84.43A2.5 2.5 0 0 0 6.4 11.4C6 12.97 6 16 6 16s0 3.03.4 4.6a2.5 2.5 0 0 0 1.76 1.77c1.56.43 7.84.43 7.84.43s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77c.4-1.57.4-4.6.4-4.6s0-3.03-.4-4.6zM14 19V13l5.2 3L14 19z"/></svg>',
    linkedin: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#0A66C2"/><path fill="#FFFFFF" d="M10.4 13.1v11.1H6.8V13.1h3.6zm.2-3.4c0 1-.8 1.9-2 1.9h-.1c-1.2 0-1.9-.8-1.9-1.9 0-1.1.8-1.9 2-1.9 1.2 0 2 .8 2 1.9zM25.4 17.8v6.4h-3.6v-6c0-1.5-.5-2.5-1.9-2.5-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9v6.2h-3.6s.1-10.1 0-11.1h3.6v1.6c.5-.8 1.3-1.8 3.3-1.8 2.4 0 4.2 1.6 4.2 4.9z"/></svg>',
    tiktok: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#010101"/><path fill="#25F4EE" d="M22.2 12.1a5.4 5.4 0 0 1-3.2-1v6.9a5.2 5.2 0 1 1-4.5-5.1v2.8a2.5 2.5 0 1 0 1.8 2.4V6.8h2.7a5.4 5.4 0 0 0 3.2 2.6v2.7z" transform="translate(-0.7 -0.6)"/><path fill="#FE2C55" d="M22.2 12.1a5.4 5.4 0 0 1-3.2-1v6.9a5.2 5.2 0 1 1-4.5-5.1v2.8a2.5 2.5 0 1 0 1.8 2.4V6.8h2.7a5.4 5.4 0 0 0 3.2 2.6v2.7z" transform="translate(0.7 0.6)"/><path fill="#FFFFFF" d="M22.2 12.1a5.4 5.4 0 0 1-3.2-1v6.9a5.2 5.2 0 1 1-4.5-5.1v2.8a2.5 2.5 0 1 0 1.8 2.4V6.8h2.7a5.4 5.4 0 0 0 3.2 2.6v2.7z"/></svg>',
    x_twitter: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#000000"/><path fill="#FFFFFF" d="M21.9 7.5h2.9l-6.3 7.2 7.4 9.8h-5.8l-4.5-6-5.2 6H7.5l6.7-7.7L7.1 7.5h6l4.1 5.4 4.7-5.4zm-1 15.3h1.6L12.1 9.1h-1.7l10.5 13.7z"/></svg>',
    threads: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#000000"/><path fill="#FFFFFF" d="M16.1 24.5h-.1c-2.7 0-4.8-.9-6.2-2.6-1.3-1.6-1.9-3.7-1.9-6.4v-.1c0-2.7.7-4.8 1.9-6.4C11.3 7.3 13.4 6.5 16.1 6.5h.1c2.1 0 3.8.5 5.2 1.6 1.3 1 2.2 2.4 2.7 4.1l-1.5.4c-.8-3-3-4.5-6.3-4.5-2.2 0-3.9.7-5 2-1 1.3-1.5 3.1-1.5 5.4 0 2.3.5 4.2 1.6 5.4 1.1 1.3 2.8 2 5 2 2 0 3.3-.5 4.4-1.5 1.2-1.2 1.2-2.7.8-3.6-.2-.5-.7-1-1.2-1.3-.1 1-.5 1.9-1 2.5-.7.8-1.6 1.3-2.8 1.4-.9 0-1.8-.2-2.5-.6-.8-.5-1.3-1.3-1.3-2.2 0-.9.3-1.7 1-2.3.7-.6 1.6-.9 2.7-1 .8 0 1.6 0 2.3.1-.1-.6-.3-1-.6-1.3-.4-.4-1-.7-1.8-.7-.6 0-1.5.2-2.1 1l-1.3-.9c.7-1.1 1.9-1.7 3.4-1.7 2.4 0 3.9 1.5 4 4.1.1 0 .2.1.2.1 1.1.5 2 1.3 2.4 2.3.6 1.4.7 3.6-1.2 5.4-1.4 1.4-3.1 2-5.5 2zm.8-8.8c-.2 0-.4 0-.6 0-1.4.1-2.3.7-2.2 1.6.1 1 1.1 1.4 2.1 1.3.9-.1 2.1-.4 2.3-2.8-.5-.1-1-.1-1.6-.1z"/></svg>',
    telegram: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#26A5E4"/><path fill="#FFFFFF" d="M23.8 9.2l-2.9 13.7c-.2 1-.8 1.2-1.6.8l-4.4-3.2-2.1 2c-.2.2-.4.4-.9.4l.3-4.5 8.1-7.3c.4-.3-.1-.5-.5-.2l-10 6.3-4.3-1.3c-.9-.3-.9-.9.2-1.4l16.9-6.5c.8-.3 1.5.2 1.2 1.2z"/></svg>',
    spotify: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1DB954"/><path fill="#FFFFFF" d="M22.7 21.1c-.3.4-.8.5-1.2.3-3.2-2-7.2-2.4-11.9-1.3-.5.1-.9-.2-1-.6-.1-.5.2-.9.6-1 5.2-1.2 9.6-.7 13.2 1.5.4.2.5.8.3 1.1zm1.7-3.7c-.3.5-1 .7-1.5.3-3.7-2.2-9.2-2.9-13.6-1.6-.5.2-1.1-.1-1.3-.7-.2-.5.1-1.1.7-1.3 4.9-1.5 11.1-.8 15.3 1.8.5.3.7 1 .4 1.5zm.2-3.9c-4.4-2.6-11.6-2.9-15.8-1.6-.7.2-1.4-.2-1.6-.8-.2-.7.2-1.4.8-1.6 4.8-1.5 12.8-1.2 17.9 1.8.6.4.8 1.1.4 1.7-.3.6-1.1.8-1.7.5z"/></svg>',
    pinterest: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#E60023"/><path fill="#FFFFFF" d="M16.1 6.8c-5.1 0-9.1 3.7-9.1 8.3 0 3.3 2 6.2 4.8 7.3-.1-.6-.1-1.6 0-2.3l1-4.3s-.3-.5-.3-1.3c0-1.2.7-2.1 1.6-2.1.7 0 1.1.6 1.1 1.2 0 .7-.5 1.9-.7 2.9-.2.9.4 1.6 1.3 1.6 1.5 0 2.7-1.6 2.7-4 0-2.1-1.5-3.5-3.6-3.5-2.5 0-3.9 1.8-3.9 3.8 0 .7.3 1.5.6 2 .1.1.1.2.1.3l-.2 1c0 .2-.1.2-.3.1-1.1-.5-1.8-2.1-1.8-3.4 0-2.7 2-5.3 5.7-5.3 3 0 5.3 2.1 5.3 5 0 3-1.9 5.4-4.5 5.4-.9 0-1.7-.5-2-1l-.5 2.1c-.2.8-.7 1.7-1.1 2.3.8.3 1.7.4 2.6.4 5.1 0 9.2-4.1 9.2-9.2 0-4.9-4-8.3-9-8.3z"/></svg>',
    discord: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#5865F2"/><path fill="#FFFFFF" d="M22.8 10.2a14.8 14.8 0 0 0-3.7-1.1l-.2.4a13.6 13.6 0 0 0-4.1 0l-.2-.4a14.8 14.8 0 0 0-3.7 1.1c-2.3 3.5-3 6.9-2.7 10.3a15 15 0 0 0 4.5 2.3l1-1.5a9.8 9.8 0 0 1-1.4-.7l.3-.2c2.9 1.3 6.1 1.3 9 0l.3.2c-.4.3-.9.5-1.4.7l1 1.5a15 15 0 0 0 4.5-2.3c.4-3.9-.6-7.3-2.7-10.3zm-9.2 8.2c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8zm6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8z"/></svg>',
    google: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#FFFFFF"/><path fill="#4285F4" d="M24.6 16.2c0-.6-.1-1.3-.2-1.8H16v3.5h4.8c-.2 1.1-.8 2.1-1.8 2.7v2.3h2.9c1.7-1.6 2.7-3.9 2.7-6.7z"/><path fill="#34A853" d="M16 25c2.4 0 4.5-.8 6-2.2l-2.9-2.3c-.8.5-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8h-3v2.3C9.4 22.9 12.5 25 16 25z"/><path fill="#FBBC05" d="M10.9 17.6c-.2-.5-.3-1.1-.3-1.6s.1-1.1.3-1.6v-2.3h-3C7.3 13.3 7 14.6 7 16s.3 2.7.9 3.9l3-2.3z"/><path fill="#EA4335" d="M16 10.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6C20.5 7.9 18.4 7 16 7c-3.5 0-6.6 2.1-8.1 5.1l3 2.3c.7-2.2 2.7-3.8 5.1-3.8z"/></svg>',
    behance: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1769FF"/><path fill="#FFFFFF" d="M23.5 11.8h-5.2v-1.4h5.2v1.4zm1.3 7.5c-.3 1-1.5 2.2-3.8 2.2-2.3 0-4.2-1.3-4.2-4.2 0-2.9 1.7-4.4 4.1-4.4 2.3 0 3.7 1.3 4 3.3.1.4.1.9.1 1.6h-6c.1 2.4 2.6 2.5 3.4 1.5h2.4zm-5.8-3h3.7c-.1-1.2-.8-1.7-1.9-1.7-1.1 0-1.7.6-1.8 1.7zm-7.2 5.2H7V10.3h5.2c4.1.1 4.2 4.1 2 5.2 2.6.9 2.7 6-2.4 6zm-2.5-6.7H12c1.9 0 2.2-2.2-.2-2.2H9.3v2.2zm2.5 2.2H9.3v2.3h2.5c2.3 0 2.2-2.3 0-2.3z"/></svg>',
    github: '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#181717"/><path fill="#FFFFFF" d="M16 7.2a9 9 0 0 0-2.8 17.5c.4.1.6-.2.6-.4v-1.5c-2.5.5-3-1.2-3-1.2-.4-1-1-1.3-1-1.3-.8-.6.1-.5.1-.5.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.7.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.4 0 0 .8-.2 2.5.9a8.6 8.6 0 0 1 4.5 0c1.7-1.1 2.5-.9 2.5-.9.5 1.2.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.5-2.1 4.2-4.1 4.4.3.3.6.8.6 1.7v2.5c0 .2.2.5.6.4A9 9 0 0 0 16 7.2z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    download: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    calendar: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
    mail: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
    phone: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    cart: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>',
    map: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    star: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    rocket: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>',
    megaphone: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 14v-3z"></path><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path></svg>',
    target: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>',
    fire: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    bulb: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>',
    graduation: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>',
    trophy: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>',
    chart: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    ticket: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path></svg>',
    gift: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>',
    users: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    file_text: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',
    headset: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>',
    shield: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    mic: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>'
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hexToRgba(hex, opacityPercent) {
    var clean = String(hex || '#0f172a').replace('#', '');
    var r = parseInt(clean.substring(0, 2), 16) || 15;
    var g = parseInt(clean.substring(2, 4), 16) || 23;
    var b = parseInt(clean.substring(4, 6), 16) || 42;
    var alpha = Math.max(0, Math.min(100, Number(opacityPercent != null ? opacityPercent : 5))) / 100;
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  }

  function injectScopedStyles(tree) {
    var scopeId = 'rd-lt-style-' + tree.treeId;
    if (document.getElementById(scopeId)) return;

    var d = tree.design || {};
    var b = tree.brand || {};
    var scope = '[data-rd-lt-scope="' + tree.treeId + '"]';
    var logoSize = Number(b.logoSize || 96);
    var opacityVal = d.bgOpacity !== undefined ? Number(d.bgOpacity) : 5;
    var isFullTransparent = Boolean(d.transparentBg) || opacityVal === 0;
    var bgRule = isFullTransparent ? 'transparent' : hexToRgba(d.bgColor || '#0f172a', opacityVal);
    var paddingRule = d.transparentBg ? '12px 4px' : '28px 20px';
    var boxShadowRule = isFullTransparent ? 'none' : '0 12px 32px rgba(0, 0, 0, 0.14)';
    var borderRule = isFullTransparent ? 'none' : '1px solid rgba(128, 128, 128, 0.16)';
    var backdropRule = !isFullTransparent && opacityVal < 95
      ? 'backdrop-filter: saturate(180%) blur(18px); -webkit-backdrop-filter: saturate(180%) blur(18px);'
      : '';

    var css = [
      scope + ', ' + scope + ' * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif; -webkit-font-smoothing: antialiased; }',
      scope + ' .rd-lt-root { width: 100%; max-width: ' + (d.maxWidth || '480px') + '; margin: 0 auto; background: ' + bgRule + '; ' + backdropRule + ' border: ' + borderRule + '; color: ' + (d.textColor || '#f8fafc') + '; padding: ' + paddingRule + '; border-radius: 20px; box-shadow: ' + boxShadowRule + '; text-align: center; }',
      scope + ' .rd-lt-root.rd-lt-part-only { background: transparent; box-shadow: none; border: none; backdrop-filter: none; -webkit-backdrop-filter: none; padding: 6px 4px; }',
      scope + ' .rd-lt-header { display: flex; flex-direction: column; align-items: center; margin-bottom: 22px; }',
      scope + ' .rd-lt-banner { width: 100%; max-height: 190px; object-fit: cover; border-radius: 14px; display: block; margin-bottom: 14px; }',
      scope + ' .rd-lt-banner-wrap { width: 100%; position: relative; margin-bottom: ' + (Math.round(logoSize / 2) + 12) + 'px; }',
      scope + ' .rd-lt-banner-wrap .rd-lt-banner { margin-bottom: 0; }',
      scope + ' .rd-lt-banner-wrap .rd-lt-logo { position: absolute; left: 50%; bottom: -' + Math.round(logoSize / 2) + 'px; transform: translateX(-50%); border: 4px solid ' + (d.transparentBg ? '#ffffff' : (d.bgColor || '#0f172a')) + '; background: #ffffff; }',
      scope + ' .rd-lt-logo { width: ' + logoSize + 'px; height: ' + (b.layout === 'logo-rounded' ? 'auto' : logoSize + 'px') + '; max-width: 100%; object-fit: ' + (b.layout === 'logo-rounded' ? 'contain' : 'cover') + '; border-radius: ' + (b.layout === 'logo-circle' || b.layout === 'banner-and-logo' ? '50%' : '12px') + '; margin-bottom: 12px; display: block; box-shadow: 0 4px 14px rgba(0,0,0,0.18); }',
      scope + ' .rd-lt-title { margin: 0 0 6px 0; font-size: 1.3rem; font-weight: 700; color: ' + (d.textColor || '#f8fafc') + '; line-height: 1.3; text-wrap: balance; }',
      scope + ' .rd-lt-bio { margin: 0; font-size: 0.94rem; color: ' + (d.textColor || '#f8fafc') + '; opacity: 0.86; line-height: 1.5; white-space: pre-line; text-wrap: pretty; max-width: 92%; }',
      scope + ' .rd-lt-links { display: flex; flex-direction: column; gap: 12px; width: 100%; }',
      scope + ' .rd-lt-btn { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; padding: 13px 16px; background-color: ' + (d.btnBg || '#1e293b') + '; color: ' + (d.btnText || '#ffffff') + ' !important; text-decoration: none !important; border-radius: ' + (d.btnRadius || '14px') + '; border: 1px solid rgba(255, 255, 255, 0.12); transition: transform 0.18s cubic-bezier(0.25, 0.1, 0.25, 1), box-shadow 0.18s ease, border-color 0.18s ease; cursor: pointer; text-align: left; position: relative; overflow: hidden; }',
      scope + ' .rd-lt-btn:hover { transform: translateY(-2px); border-color: ' + (d.btnBorder || '#3b82f6') + '; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22); }',
      scope + ' .rd-lt-btn.rd-lt-highlight { border: 2px solid ' + (d.btnBorder || '#3b82f6') + '; box-shadow: 0 0 0 3px ' + (d.btnBorder || '#3b82f6') + '33; }',
      scope + ' .rd-lt-btn-media { width: ' + (d.iconSize || '38px') + '; height: ' + (d.iconSize || '38px') + '; min-width: ' + (d.iconSize || '38px') + '; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: ' + (d.btnText || '#ffffff') + '; overflow: hidden; }',
      scope + ' .rd-lt-btn-media img { width: 100%; height: 100%; object-fit: cover; border-radius: 6px; display: block; }',
      scope + ' .rd-lt-btn-content { flex: 1; min-width: 0; display: flex; flex-direction: column; }',
      scope + ' .rd-lt-btn-title { font-size: 0.96rem; font-weight: 600; line-height: 1.3; color: ' + (d.btnText || '#ffffff') + '; }',
      scope + ' .rd-lt-btn-sub { font-size: 0.78rem; opacity: 0.78; margin-top: 2px; color: ' + (d.btnText || '#ffffff') + '; }',
      scope + ' .rd-lt-btn-arrow { font-size: 1rem; opacity: 0.65; padding-left: 4px; transition: transform 0.18s ease; }',
      scope + ' .rd-lt-btn:hover .rd-lt-btn-arrow { transform: translateX(3px); opacity: 1; }'
    ].join('\n');

    var styleTag = document.createElement('style');
    styleTag.id = scopeId;
    styleTag.textContent = css;
    document.head.appendChild(styleTag);
  }

  function renderHeader(b) {
    b = b || {};
    var mediaHtml = '';
    var wrapLink = function (inner) {
      if (!b.link || !String(b.link).trim()) return inner;
      return '<a href="' + esc(b.link) + '" target="_blank" rel="noopener" class="rd-lt-brand-link" style="display:contents;color:inherit;text-decoration:none;">' + inner + '</a>';
    };

    if (b.layout === 'logo-circle' || b.layout === 'logo-rounded') {
      if (b.logoUrl) mediaHtml = wrapLink('<img src="' + esc(b.logoUrl) + '" alt="' + esc(b.alt) + '" class="rd-lt-logo" />');
    } else if (b.layout === 'banner-full') {
      if (b.bannerUrl) mediaHtml = wrapLink('<img src="' + esc(b.bannerUrl) + '" alt="' + esc(b.alt) + '" class="rd-lt-banner" />');
    } else if (b.layout === 'banner-and-logo') {
      mediaHtml = wrapLink(
        '<div class="rd-lt-banner-wrap">' +
          (b.bannerUrl ? '<img src="' + esc(b.bannerUrl) + '" alt="' + esc(b.alt) + '" class="rd-lt-banner" />' : '') +
          (b.logoUrl ? '<img src="' + esc(b.logoUrl) + '" alt="' + esc(b.alt) + '" class="rd-lt-logo" />' : '') +
        '</div>'
      );
    }

    return '<div class="rd-lt-header">' +
      mediaHtml +
      (b.title ? '<h2 class="rd-lt-title">' + esc(b.title) + '</h2>' : '') +
      (b.bio ? '<p class="rd-lt-bio">' + esc(b.bio) + '</p>' : '') +
    '</div>';
  }

  function renderButton(tree, link, idx) {
    var btnId = esc(link.id || ('rd-lt-btn-' + (idx + 1)));
    var gtmEvent = esc(link.gtmEvent || 'rd_linktree_click');
    var gtmCat = esc(link.gtmCategory || 'Links RD');
    var gtmLabel = esc(link.gtmLabel || link.title || ('Botao ' + (idx + 1)));
    var rdSelector = esc(link.rdNativeSelector || '');
    var highlightClass = link.highlight ? ' rd-lt-highlight' : '';

    var mediaMarkup = '';
    if (link.iconType === 'custom_image' && link.customImageUrl) {
      mediaMarkup = '<span class="rd-lt-btn-media"><img src="' + esc(link.customImageUrl) + '" alt="" loading="lazy" /></span>';
    } else if (link.iconType && SVG_ICONS[link.iconType]) {
      mediaMarkup = '<span class="rd-lt-btn-media">' + SVG_ICONS[link.iconType] + '</span>';
    }

    var subtitleMarkup = link.subtitle ? '<span class="rd-lt-btn-sub">' + esc(link.subtitle) + '</span>' : '';
    var target = link.target || '_blank';
    var relAttr = target === '_blank' ? ' rel="noopener"' : '';
    var rdTriggerAttr = rdSelector ? ' data-rd-trigger="' + rdSelector + '"' : '';

    return '<a href="' + esc(link.url || '#') + '" id="' + btnId + '" class="rd-lt-btn rd-button-custom' + highlightClass + '"' +
      ' target="' + esc(target) + '"' + relAttr +
      ' data-tree-id="' + esc(tree.treeId) + '"' +
      ' data-tree-name="' + esc(tree.treeName) + '"' +
      ' data-gtm-event="' + gtmEvent + '"' +
      ' data-gtm-category="' + gtmCat + '"' +
      ' data-gtm-label="' + gtmLabel + '"' + rdTriggerAttr + '>' +
      mediaMarkup +
      '<span class="rd-lt-btn-content">' +
        '<span class="rd-lt-btn-title">' + esc(link.title || 'Link sem título') + '</span>' +
        subtitleMarkup +
      '</span>' +
      '<span class="rd-lt-btn-arrow" aria-hidden="true">→</span>' +
    '</a>';
  }

  var webhooksByTree = {};

  function ensureTracker() {
    if (window.__rdLinktreeTrackerInitialized) return;
    window.__rdLinktreeTrackerInitialized = true;

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.rd-lt-btn');
      if (!btn) return;

      var tId = btn.getAttribute('data-tree-id') || 'padrao';
      var params = new URLSearchParams(window.location.search);
      var payload = {
        action: 'click',
        tree_id: tId,
        tree_name: btn.getAttribute('data-tree-name') || tId,
        event: btn.getAttribute('data-gtm-event') || 'rd_linktree_click',
        gtm_event: btn.getAttribute('data-gtm-event') || 'rd_linktree_click',
        gtm_category: btn.getAttribute('data-gtm-category') || 'Links RD',
        gtm_label: btn.getAttribute('data-gtm-label') || btn.innerText.trim(),
        button_label: btn.getAttribute('data-gtm-label') || btn.innerText.trim(),
        button_id: btn.id || '',
        button_url: btn.getAttribute('href') || '',
        page_url: window.location.href,
        utm_source: params.get('utm_source') || '(direto)',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
        device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop'
      };

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(payload);

      var webhookUrl = webhooksByTree[tId] || '';
      if (webhookUrl) {
        try {
          var blob = new Blob([JSON.stringify(payload)], { type: 'text/plain;charset=utf-8' });
          if (navigator.sendBeacon) {
            navigator.sendBeacon(webhookUrl, blob);
          } else {
            fetch(webhookUrl, { method: 'POST', body: blob, mode: 'no-cors', keepalive: true });
          }
        } catch (err) {}
      }

      var rdTrigger = btn.getAttribute('data-rd-trigger');
      if (rdTrigger) {
        try {
          var nativeRdEl = document.querySelector(rdTrigger);
          if (nativeRdEl && nativeRdEl !== btn) {
            var href = btn.getAttribute('href') || '';
            if (href === '#' || href.indexOf('#rd-') === 0) {
              e.preventDefault();
            }
            nativeRdEl.click();
          }
        } catch (err) {}
      }
    }, true);
  }

  var treePromiseCache = {};

  function fetchTreeData(treeId) {
    if (!treePromiseCache[treeId]) {
      var apiUrl = BASE_ORIGIN + '/api/tree?id=' + encodeURIComponent(treeId);
      treePromiseCache[treeId] = fetch(apiUrl)
        .then(function (res) { return res.json(); })
        .catch(function () {
          // Fallback direto ao JSON estático se /api/tree não estiver disponível (ex.: GitHub Pages)
          return fetch(BASE_ORIGIN + '/trees/' + encodeURIComponent(treeId) + '.json')
            .then(function (r) { return r.json(); })
            .then(function (tree) { return { ok: true, tree: tree, webhookUrl: '' }; });
        });
    }
    return treePromiseCache[treeId];
  }

  function renderIntoContainer(el, data) {
    if (!data || !data.ok || !data.tree) {
      el.innerHTML = '';
      return;
    }

    var tree = data.tree;
    if (data.webhookUrl) {
      webhooksByTree[tree.treeId] = data.webhookUrl;
    }

    injectScopedStyles(tree);
    el.setAttribute('data-rd-lt-scope', tree.treeId);

    var part = (el.getAttribute('data-part') || 'all').toLowerCase();
    var links = Array.isArray(tree.links) ? tree.links : [];

    if (part === 'header') {
      el.innerHTML = '<div class="rd-lt-root" style="margin-bottom:12px;">' + renderHeader(tree.brand) + '</div>';
    } else if (part === 'links') {
      var btns = links.map(function (l, i) { return renderButton(tree, l, i); }).join('');
      el.innerHTML = '<div class="rd-lt-root rd-lt-part-only"><div class="rd-lt-links">' + btns + '</div></div>';
    } else if (part.indexOf('link-') === 0) {
      var idx = parseInt(part.replace('link-', ''), 10) - 1;
      if (!isNaN(idx) && links[idx]) {
        el.innerHTML = '<div class="rd-lt-root rd-lt-part-only">' + renderButton(tree, links[idx], idx) + '</div>';
      } else {
        el.innerHTML = '';
      }
    } else {
      var allBtns = links.map(function (l, i) { return renderButton(tree, l, i); }).join('');
      el.innerHTML = '<div class="rd-lt-root" data-tree-id="' + esc(tree.treeId) + '">' +
        renderHeader(tree.brand) +
        '<div class="rd-lt-links">' + allBtns + '</div>' +
      '</div>';
    }
  }

  function mountAll() {
    ensureTracker();
    var nodes = document.querySelectorAll('[data-rd-links]:not([data-rd-lt-mounted]), [data-rd-linktree]:not([data-rd-lt-mounted])');
    if (!nodes.length) return;

    nodes.forEach(function (el) {
      var treeId = (el.getAttribute('data-rd-links') || el.getAttribute('data-rd-linktree') || '').trim();
      if (!treeId) return;
      el.setAttribute('data-rd-lt-mounted', '1');

      // Skeleton discreto enquanto carrega (~50ms via CDN Vercel)
      el.innerHTML = '<div style="max-width:480px;margin:0 auto;padding:24px 16px;text-align:center;opacity:0.45;font-family:-apple-system,sans-serif;font-size:13px;">Carregando canais...</div>';

      fetchTreeData(treeId).then(function (data) {
        renderIntoContainer(el, data);
      }).catch(function () {
        el.innerHTML = '';
      });
    });
  }

  window.__rdLinktreeMountAll = mountAll;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
})();
