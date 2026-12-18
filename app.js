/**
 * ============================================================================
 * CONFIGURAÇÃO GLOBAL AUTOMÁTICA (OPCIONAL PARA VERCEL / GITHUB)
 * Se quiser que a ferramenta na Vercel já abra conectada à sua Planilha Google
 * sem precisar colar a URL no navegador, basta colar a URL do seu Web App aqui:
 * ============================================================================
 */
const DEFAULT_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzPBtOLmcRe5kdpEUMDaaMe555re_XWxGDFPBRYELIVH1o4dPPdk0A1UC-UIXCAebKayQ/exec';
const CLOUDINARY_CLOUD_NAME = 'ectonvjw';
const CLOUDINARY_UPLOAD_PRESET = 'linktree-sesisenai';

// Ícones Monocromáticos (Uma Cor Só) para a Barra de Redes Sociais no Topo
const SOCIAL_MONO_ICONS = {
  facebook: {
    label: 'Facebook',
    placeholder: 'https://facebook.com/suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/></svg>`
  },
  instagram: {
    label: 'Instagram',
    placeholder: 'https://instagram.com/senaialagoas',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`
  },
  youtube: {
    label: 'YouTube',
    placeholder: 'https://youtube.com/@suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`
  },
  whatsapp: {
    label: 'WhatsApp',
    placeholder: 'https://wa.me/5582999999999',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.016c0 1.766.461 3.488 1.338 5.004L2 22l5.125-1.344a9.97 9.97 0 0 0 4.906 1.281h.004c5.523 0 10.015-4.492 10.015-10.016S17.554 2 12.031 2zm0 18.234c-1.547 0-3.063-.414-4.383-1.199l-.313-.188-3.043.797.813-2.965-.203-.324a8.282 8.282 0 0 1-1.27-4.414c0-4.578 3.727-8.305 8.309-8.305 2.219 0 4.305.863 5.875 2.434a8.264 8.264 0 0 1 2.43 5.875c0 4.582-3.727 8.289-8.215 8.289zm4.555-6.223c-.25-.125-1.477-.727-1.707-.813-.227-.082-.395-.125-.563.125-.164.25-.645.813-.789.977-.145.168-.293.188-.543.063-.25-.125-1.055-.391-2.012-1.242-.742-.664-1.246-1.484-1.391-1.734-.145-.25-.016-.387.109-.512.113-.113.25-.293.375-.438.125-.148.168-.25.25-.418.082-.168.043-.313-.02-.438-.063-.125-.563-1.355-.77-1.855-.203-.488-.41-.422-.563-.43h-.477c-.168 0-.438.063-.668.313-.227.25-.875.855-.875 2.086s.895 2.422 1.02 2.586c.125.168 1.762 2.691 4.27 3.773.598.258 1.063.41 1.426.527.598.191 1.145.164 1.574.098.48-.07 1.477-.605 1.688-1.188.207-.582.207-1.082.145-1.188-.063-.105-.227-.168-.477-.293z"/></svg>`
  },
  tiktok: {
    label: 'TikTok',
    placeholder: 'https://tiktok.com/@suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`
  },
  linkedin: {
    label: 'LinkedIn',
    placeholder: 'https://linkedin.com/company/suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`
  },
  x_twitter: {
    label: 'X (Twitter)',
    placeholder: 'https://x.com/suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
  },
  threads: {
    label: 'Threads',
    placeholder: 'https://threads.net/@suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.18c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>`
  },
  telegram: {
    label: 'Telegram',
    placeholder: 'https://t.me/suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`
  },
  spotify: {
    label: 'Spotify',
    placeholder: 'https://open.spotify.com/...',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`
  },
  pinterest: {
    label: 'Pinterest',
    placeholder: 'https://pinterest.com/suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg>`
  },
  discord: {
    label: 'Discord',
    placeholder: 'https://discord.gg/seuservidor',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`
  },
  google: {
    label: 'Google',
    placeholder: 'https://g.page/suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>`
  },
  behance: {
    label: 'Behance',
    placeholder: 'https://behance.net/suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>`
  },
  github: {
    label: 'GitHub',
    placeholder: 'https://github.com/suaempresa',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`
  },
  globe: {
    label: 'Site Oficial',
    placeholder: 'https://al.senai.br',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
  },
  mail: {
    label: 'E-mail',
    placeholder: 'mailto:contato@suaempresa.com.br',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`
  }
};

function ensureSocialBar(treeObj) {
  if (!treeObj) return { enabled: true, color: '#ffffff', size: 26, items: [] };
  if (!treeObj.socialBar || typeof treeObj.socialBar !== 'object') {
    treeObj.socialBar = {
      enabled: true,
      color: (treeObj.design && treeObj.design.textColor) || '#ffffff',
      size: 26,
      items: []
    };
  }
  if (!Array.isArray(treeObj.socialBar.items)) treeObj.socialBar.items = [];
  if (treeObj.socialBar.enabled === undefined) treeObj.socialBar.enabled = true;
  if (!treeObj.socialBar.color) treeObj.socialBar.color = (treeObj.design && treeObj.design.textColor) || '#ffffff';
  if (!treeObj.socialBar.size) treeObj.socialBar.size = 26;
  return treeObj.socialBar;
}

// Biblioteca de Ícones SVG Prontos (Pacote Oficial de 15 Redes Sociais + Marketing & Educação)
const SVG_ICONS = {
  none: { label: 'Sem Ícone', group: 'custom', svg: '' },
  custom_image: { label: '🖼️ Imagem / Ícone Personalizado (URL ou Upload)', group: 'custom', svg: '' },

  // --- REDES SOCIAIS (15 LOGOS OFICIAIS COLORIDAS EM SVG) ---
  whatsapp: {
    label: 'WhatsApp (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#25D366"/><path fill="#FFFFFF" d="M16.03 6.5c-5.22 0-9.46 4.24-9.46 9.46 0 1.67.44 3.29 1.27 4.72L6.5 25.5l4.94-1.3a9.42 9.42 0 0 0 4.59 1.19c5.22 0 9.46-4.24 9.46-9.46S21.25 6.5 16.03 6.5zm5.5 13.38c-.23.65-1.35 1.24-1.88 1.32-.48.07-1.09.1-1.76-.11-.41-.13-.93-.3-1.59-.59-2.8-1.21-4.63-4.03-4.77-4.22-.14-.19-1.14-1.52-1.14-2.89s.72-2.05.98-2.33c.26-.28.56-.35.75-.35h.53c.17 0 .4-.06.63.48.23.56.79 1.93.86 2.07.07.14.12.3.02.49-.09.19-.14.3-.28.47l-.42.49c-.14.14-.29.29-.12.57.16.28.72 1.19 1.55 1.93 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.61-.07.16-.19.7-.82.88-1.1.19-.28.37-.23.63-.14.26.09 1.63.77 1.91.91.28.14.47.21.53.33.07.12.07.68-.16 1.33z"/></svg>`
  },
  instagram: {
    label: 'Instagram (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><defs><radialGradient id="ig-grad-rd" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="5%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285AEB"/></radialGradient></defs><rect width="32" height="32" rx="8" fill="url(#ig-grad-rd)"/><path fill="#FFFFFF" d="M16 9.6c2.08 0 2.33.01 3.15.05 2.11.1 3.1 1.1 3.2 3.2.04.82.05 1.07.05 3.15s-.01 2.33-.05 3.15c-.1 2.1-1.08 3.1-3.2 3.2-.82.04-1.07.05-3.15.05s-2.33-.01-3.15-.05c-2.12-.1-3.1-1.1-3.2-3.2-.04-.82-.05-1.07-.05-3.15s.01-2.33.05-3.15c.1-2.1 1.08-3.1 3.2-3.2.82-.04 1.07-.05 3.15-.05m0-1.6c-2.17 0-2.44.01-3.3.05-2.9.13-4.52 1.75-4.65 4.65-.04.86-.05 1.13-.05 3.3s.01 2.44.05 3.3c.13 2.9 1.75 4.52 4.65 4.65.86.04 1.13.05 3.3.05s2.44-.01 3.3-.05c2.9-.13 4.52-1.75 4.65-4.65.04-.86.05-1.13.05-3.3s-.01-2.44-.05-3.3c-.13-2.9-1.75-4.52-4.65-4.65-.86-.04-1.13-.05-3.3-.05zm0 3.9a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2zm0 6.76a2.66 2.66 0 1 1 0-5.32 2.66 2.66 0 0 1 0 5.32zm4.27-7.9a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92z"/></svg>`
  },
  facebook: {
    label: 'Facebook (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1877F2"/><path fill="#FFFFFF" d="M21.2 20.3l.7-4.5h-4.3v-2.9c0-1.2.6-2.4 2.5-2.4h2v-3.8s-1.8-.3-3.5-.3c-3.6 0-5.9 2.2-5.9 6.1v3.3H8.8v4.5h3.9V32h4.9V20.3h3.6z"/></svg>`
  },
  youtube: {
    label: 'YouTube (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#FF0000"/><path fill="#FFFFFF" d="M25.6 11.4a2.5 2.5 0 0 0-1.76-1.77C22.28 9.2 16 9.2 16 9.2s-6.28 0-7.84.43A2.5 2.5 0 0 0 6.4 11.4C6 12.97 6 16 6 16s0 3.03.4 4.6a2.5 2.5 0 0 0 1.76 1.77c1.56.43 7.84.43 7.84.43s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77c.4-1.57.4-4.6.4-4.6s0-3.03-.4-4.6zM14 19V13l5.2 3L14 19z"/></svg>`
  },
  linkedin: {
    label: 'LinkedIn (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#0A66C2"/><path fill="#FFFFFF" d="M10.4 13.1v11.1H6.8V13.1h3.6zm.2-3.4c0 1-.8 1.9-2 1.9h-.1c-1.2 0-1.9-.8-1.9-1.9 0-1.1.8-1.9 2-1.9 1.2 0 2 .8 2 1.9zM25.4 17.8v6.4h-3.6v-6c0-1.5-.5-2.5-1.9-2.5-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9v6.2h-3.6s.1-10.1 0-11.1h3.6v1.6c.5-.8 1.3-1.8 3.3-1.8 2.4 0 4.2 1.6 4.2 4.9z"/></svg>`
  },
  tiktok: {
    label: 'TikTok (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#010101"/><path fill="#25F4EE" d="M22.2 12.1a5.4 5.4 0 0 1-3.2-1v6.9a5.2 5.2 0 1 1-4.5-5.1v2.8a2.5 2.5 0 1 0 1.8 2.4V6.8h2.7a5.4 5.4 0 0 0 3.2 2.6v2.7z" transform="translate(-0.7 -0.6)"/><path fill="#FE2C55" d="M22.2 12.1a5.4 5.4 0 0 1-3.2-1v6.9a5.2 5.2 0 1 1-4.5-5.1v2.8a2.5 2.5 0 1 0 1.8 2.4V6.8h2.7a5.4 5.4 0 0 0 3.2 2.6v2.7z" transform="translate(0.7 0.6)"/><path fill="#FFFFFF" d="M22.2 12.1a5.4 5.4 0 0 1-3.2-1v6.9a5.2 5.2 0 1 1-4.5-5.1v2.8a2.5 2.5 0 1 0 1.8 2.4V6.8h2.7a5.4 5.4 0 0 0 3.2 2.6v2.7z"/></svg>`
  },
  x_twitter: {
    label: 'X / Twitter (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#000000"/><path fill="#FFFFFF" d="M21.9 7.5h2.9l-6.3 7.2 7.4 9.8h-5.8l-4.5-6-5.2 6H7.5l6.7-7.7L7.1 7.5h6l4.1 5.4 4.7-5.4zm-1 15.3h1.6L12.1 9.1h-1.7l10.5 13.7z"/></svg>`
  },
  threads: {
    label: 'Threads (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#000000"/><path fill="#FFFFFF" d="M16.1 24.5h-.1c-2.7 0-4.8-.9-6.2-2.6-1.3-1.6-1.9-3.7-1.9-6.4v-.1c0-2.7.7-4.8 1.9-6.4C11.3 7.3 13.4 6.5 16.1 6.5h.1c2.1 0 3.8.5 5.2 1.6 1.3 1 2.2 2.4 2.7 4.1l-1.5.4c-.8-3-3-4.5-6.3-4.5-2.2 0-3.9.7-5 2-1 1.3-1.5 3.1-1.5 5.4 0 2.3.5 4.2 1.6 5.4 1.1 1.3 2.8 2 5 2 2 0 3.3-.5 4.4-1.5 1.2-1.2 1.2-2.7.8-3.6-.2-.5-.7-1-1.2-1.3-.1 1-.5 1.9-1 2.5-.7.8-1.6 1.3-2.8 1.4-.9 0-1.8-.2-2.5-.6-.8-.5-1.3-1.3-1.3-2.2 0-.9.3-1.7 1-2.3.7-.6 1.6-.9 2.7-1 .8 0 1.6 0 2.3.1-.1-.6-.3-1-.6-1.3-.4-.4-1-.7-1.8-.7-.6 0-1.5.2-2.1 1l-1.3-.9c.7-1.1 1.9-1.7 3.4-1.7 2.4 0 3.9 1.5 4 4.1.1 0 .2.1.2.1 1.1.5 2 1.3 2.4 2.3.6 1.4.7 3.6-1.2 5.4-1.4 1.4-3.1 2-5.5 2zm.8-8.8c-.2 0-.4 0-.6 0-1.4.1-2.3.7-2.2 1.6.1 1 1.1 1.4 2.1 1.3.9-.1 2.1-.4 2.3-2.8-.5-.1-1-.1-1.6-.1z"/></svg>`
  },
  telegram: {
    label: 'Telegram (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#26A5E4"/><path fill="#FFFFFF" d="M23.8 9.2l-2.9 13.7c-.2 1-.8 1.2-1.6.8l-4.4-3.2-2.1 2c-.2.2-.4.4-.9.4l.3-4.5 8.1-7.3c.4-.3-.1-.5-.5-.2l-10 6.3-4.3-1.3c-.9-.3-.9-.9.2-1.4l16.9-6.5c.8-.3 1.5.2 1.2 1.2z"/></svg>`
  },
  spotify: {
    label: 'Spotify (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1DB954"/><path fill="#FFFFFF" d="M22.7 21.1c-.3.4-.8.5-1.2.3-3.2-2-7.2-2.4-11.9-1.3-.5.1-.9-.2-1-.6-.1-.5.2-.9.6-1 5.2-1.2 9.6-.7 13.2 1.5.4.2.5.8.3 1.1zm1.7-3.7c-.3.5-1 .7-1.5.3-3.7-2.2-9.2-2.9-13.6-1.6-.5.2-1.1-.1-1.3-.7-.2-.5.1-1.1.7-1.3 4.9-1.5 11.1-.8 15.3 1.8.5.3.7 1 .4 1.5zm.2-3.9c-4.4-2.6-11.6-2.9-15.8-1.6-.7.2-1.4-.2-1.6-.8-.2-.7.2-1.4.8-1.6 4.8-1.5 12.8-1.2 17.9 1.8.6.4.8 1.1.4 1.7-.3.6-1.1.8-1.7.5z"/></svg>`
  },
  pinterest: {
    label: 'Pinterest (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#E60023"/><path fill="#FFFFFF" d="M16.1 6.8c-5.1 0-9.1 3.7-9.1 8.3 0 3.3 2 6.2 4.8 7.3-.1-.6-.1-1.6 0-2.3l1-4.3s-.3-.5-.3-1.3c0-1.2.7-2.1 1.6-2.1.7 0 1.1.6 1.1 1.2 0 .7-.5 1.9-.7 2.9-.2.9.4 1.6 1.3 1.6 1.5 0 2.7-1.6 2.7-4 0-2.1-1.5-3.5-3.6-3.5-2.5 0-3.9 1.8-3.9 3.8 0 .7.3 1.5.6 2 .1.1.1.2.1.3l-.2 1c0 .2-.1.2-.3.1-1.1-.5-1.8-2.1-1.8-3.4 0-2.7 2-5.3 5.7-5.3 3 0 5.3 2.1 5.3 5 0 3-1.9 5.4-4.5 5.4-.9 0-1.7-.5-2-1l-.5 2.1c-.2.8-.7 1.7-1.1 2.3.8.3 1.7.4 2.6.4 5.1 0 9.2-4.1 9.2-9.2 0-4.9-4-8.3-9-8.3z"/></svg>`
  },
  discord: {
    label: 'Discord (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#5865F2"/><path fill="#FFFFFF" d="M22.8 10.2a14.8 14.8 0 0 0-3.7-1.1l-.2.4a13.6 13.6 0 0 0-4.1 0l-.2-.4a14.8 14.8 0 0 0-3.7 1.1c-2.3 3.5-3 6.9-2.7 10.3a15 15 0 0 0 4.5 2.3l1-1.5a9.8 9.8 0 0 1-1.4-.7l.3-.2c2.9 1.3 6.1 1.3 9 0l.3.2c-.4.3-.9.5-1.4.7l1 1.5a15 15 0 0 0 4.5-2.3c.4-3.9-.6-7.3-2.7-10.3zm-9.2 8.2c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8zm6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8z"/></svg>`
  },
  google: {
    label: 'Google (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#FFFFFF"/><path fill="#4285F4" d="M24.6 16.2c0-.6-.1-1.3-.2-1.8H16v3.5h4.8c-.2 1.1-.8 2.1-1.8 2.7v2.3h2.9c1.7-1.6 2.7-3.9 2.7-6.7z"/><path fill="#34A853" d="M16 25c2.4 0 4.5-.8 6-2.2l-2.9-2.3c-.8.5-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8h-3v2.3C9.4 22.9 12.5 25 16 25z"/><path fill="#FBBC05" d="M10.9 17.6c-.2-.5-.3-1.1-.3-1.6s.1-1.1.3-1.6v-2.3h-3C7.3 13.3 7 14.6 7 16s.3 2.7.9 3.9l3-2.3z"/><path fill="#EA4335" d="M16 10.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6C20.5 7.9 18.4 7 16 7c-3.5 0-6.6 2.1-8.1 5.1l3 2.3c.7-2.2 2.7-3.8 5.1-3.8z"/></svg>`
  },
  behance: {
    label: 'Behance (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1769FF"/><path fill="#FFFFFF" d="M23.5 11.8h-5.2v-1.4h5.2v1.4zm1.3 7.5c-.3 1-1.5 2.2-3.8 2.2-2.3 0-4.2-1.3-4.2-4.2 0-2.9 1.7-4.4 4.1-4.4 2.3 0 3.7 1.3 4 3.3.1.4.1.9.1 1.6h-6c.1 2.4 2.6 2.5 3.4 1.5h2.4zm-5.8-3h3.7c-.1-1.2-.8-1.7-1.9-1.7-1.1 0-1.7.6-1.8 1.7zm-7.2 5.2H7V10.3h5.2c4.1.1 4.2 4.1 2 5.2 2.6.9 2.7 6-2.4 6zm-2.5-6.7H12c1.9 0 2.2-2.2-.2-2.2H9.3v2.2zm2.5 2.2H9.3v2.3h2.5c2.3 0 2.2-2.3 0-2.3z"/></svg>`
  },
  github: {
    label: 'GitHub (Logo Oficial)',
    group: 'social',
    svg: `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#181717"/><path fill="#FFFFFF" d="M16 7.2a9 9 0 0 0-2.8 17.5c.4.1.6-.2.6-.4v-1.5c-2.5.5-3-1.2-3-1.2-.4-1-1-1.3-1-1.3-.8-.6.1-.5.1-.5.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.7.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.4 0 0 .8-.2 2.5.9a8.6 8.6 0 0 1 4.5 0c1.7-1.1 2.5-.9 2.5-.9.5 1.2.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.5-2.1 4.2-4.1 4.4.3.3.6.8.6 1.7v2.5c0 .2.2.5.6.4A9 9 0 0 0 16 7.2z"/></svg>`
  },

  // --- MARKETING, EDUCAÇÃO & CONVERSÃO ---
  globe: {
    label: '🌐 Site Oficial / Link',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
  },
  rocket: {
    label: '🚀 Foguete / Lançamento / Impulso',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>`
  },
  graduation: {
    label: '🎓 Cursos / Educação / Formação',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`
  },
  megaphone: {
    label: '📢 Megafone / Campanha / Novidade',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 14v-3z"></path><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path></svg>`
  },
  target: {
    label: '🎯 Alvo / Meta / Estratégia',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>`
  },
  fire: {
    label: '🔥 Em Alta / Oferta Imperdível',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>`
  },
  bolt: {
    label: '⚡ Raio / Acesso Rápido / Automação',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`
  },
  download: {
    label: '📥 E-book / PDF / Download',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`
  },
  calendar: {
    label: '📅 Agendar Reunião / Evento',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`
  },
  mail: {
    label: '✉️ E-mail / Contato',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`
  },
  phone: {
    label: '📞 Telefone / Ligar',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`
  },
  cart: {
    label: '🛒 Loja / Comprar Agora',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>`
  },
  map: {
    label: '📍 Como Chegar / Endereço',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`
  },
  star: {
    label: '⭐ Destaque / VIP',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`
  },
  bulb: {
    label: '💡 Lâmpada / Ideia / Inovação',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>`
  },
  trophy: {
    label: '🏆 Troféu / Prêmio / Resultados',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>`
  },
  chart: {
    label: '📊 Gráfico / Crescimento / Dados',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`
  },
  ticket: {
    label: '🎟️ Ingresso / Inscrição / Cupom',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path></svg>`
  },
  gift: {
    label: '🎁 Presente / Bônus / Material Grátis',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>`
  },
  users: {
    label: '🤝 Parceria / Consultoria / Equipe',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`
  },
  file_text: {
    label: '📄 Edital / Matrícula / Formulário',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`
  },
  headset: {
    label: '🎧 Suporte / Atendimento / Ouvidoria',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>`
  },
  shield: {
    label: '🛡️ Garantia / Segurança / Certificação',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`
  },
  mic: {
    label: '🎙️ Podcast / Webinar / Aula Ao Vivo',
    group: 'marketing',
    svg: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>`
  }
};

const STORAGE_KEY_TREES = 'rd_linktree_all_trees_v2';
const STORAGE_KEY_ACTIVE = 'rd_linktree_active_id_v2';
const STORAGE_KEY_SHEETS = 'rd_linktree_sheets_url_v2';
const STORAGE_KEY_LOCAL_CLICKS = 'rd_linktree_local_clicks_v2';
const STORAGE_KEY_DELETED_IDS = 'rd_links_deleted_ids_v1';
const SESSION_KEY_AUTH = 'rd_linktree_session_key_v2';

// Modelos iniciais embutidos (também presentes na pasta /trees/ do repositório)
const BUILTIN_TREES = {
  'institucional-principal': {
    treeId: 'institucional-principal',
    treeName: 'Canais Oficiais (Institucional)',
    source: 'repo',
    brand: {
      layout: 'logo-circle',
      logoSize: 96,
      logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=900&auto=format&fit=crop&q=80',
      alt: 'Logomarca Oficial',
      link: '',
      title: 'Sua Marca | Canais Rápidos',
      bio: 'Escolha abaixo como prefere falar com nosso time de especialistas ou acesse nossos conteúdos exclusivos.'
    },
    design: {
      transparentBg: false,
      bgColor: '#0f172a',
      bgOpacity: 5,
      textColor: '#f8fafc',
      btnBg: '#1e293b',
      btnText: '#ffffff',
      btnBorder: '#3b82f6',
      btnRadius: '14px',
      maxWidth: '480px',
      iconSize: '38px'
    },
    links: [
      {
        id: 'rd-btn-whatsapp',
        title: 'Falar com Especialista no WhatsApp',
        subtitle: 'Atendimento comercial rápido',
        url: 'https://wa.me/5511999999999?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20de%20links.',
        target: '_blank',
        iconType: 'whatsapp',
        customImageUrl: '',
        highlight: true,
        gtmEvent: 'click_linktree_whatsapp',
        gtmCategory: 'Linktree RD',
        gtmLabel: 'WhatsApp Comercial',
        rdNativeSelector: '',
        collapsed: false
      },
      {
        id: 'rd-btn-ebook',
        title: 'Baixar Apresentação & Catálogo 2026',
        subtitle: 'PDF completo + tabela comparativa',
        url: '#rd-popup-catalogo',
        target: '_self',
        iconType: 'download',
        customImageUrl: '',
        highlight: false,
        gtmEvent: 'click_linktree_catalogo',
        gtmCategory: 'Linktree RD',
        gtmLabel: 'Download Catalogo',
        rdNativeSelector: '#rd-button-exemplo',
        collapsed: true
      },
      {
        id: 'rd-btn-site',
        title: 'Conhecer Nosso Site Oficial',
        subtitle: 'Cases, soluções e portfólio completo',
        url: 'https://www.rdstation.com/',
        target: "_blank",
        iconType: 'globe',
        customImageUrl: '',
        highlight: false,
        gtmEvent: 'click_linktree_site',
        gtmCategory: 'Linktree RD',
        gtmLabel: 'Site Oficial',
        rdNativeSelector: '',
        collapsed: true
      }
    ]
  },
  'campanha-comercial': {
    treeId: 'campanha-comercial',
    treeName: 'Campanha Comercial & WhatsApp',
    source: 'repo',
    brand: {
      layout: 'banner-and-logo',
      logoSize: 88,
      logoUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=300&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=900&auto=format&fit=crop&q=80',
      alt: 'Time Comercial',
      link: '',
      title: 'Atendimento Direto | Consultoria',
      bio: 'Selecione sua região ou fale diretamente com um consultor agora mesmo.'
    },
    design: {
      transparentBg: false,
      bgColor: '#064e3b',
      bgOpacity: 5,
      textColor: '#ecfdf5',
      btnBg: '#047857',
      btnText: '#ffffff',
      btnBorder: '#34d399',
      btnRadius: '999px',
      maxWidth: '480px',
      iconSize: '38px'
    },
    links: [
      {
        id: 'rd-btn-whats-sp',
        title: 'WhatsApp — Atendimento São Paulo & Sul',
        subtitle: 'Consultores online agora',
        url: 'https://wa.me/5511999999999',
        target: '_blank',
        iconType: 'whatsapp',
        customImageUrl: '',
        highlight: true,
        gtmEvent: 'click_whats_sp_sul',
        gtmCategory: 'Comercial',
        gtmLabel: 'WhatsApp SP e Sul',
        rdNativeSelector: '',
        collapsed: false
      },
      {
        id: 'rd-btn-agenda',
        title: 'Agendar Demonstração Online',
        subtitle: 'Escolha o melhor dia e horário',
        url: '#rd-section-agendamento',
        target: '_self',
        iconType: 'calendar',
        customImageUrl: '',
        highlight: false,
        gtmEvent: 'click_agendar_demo',
        gtmCategory: 'Comercial',
        gtmLabel: 'Agendar Demonstracao',
        rdNativeSelector: '',
        collapsed: true
      }
    ]
  }
};

function getDeletedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DELETED_IDS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function addDeletedId(id) {
  const list = getDeletedIds();
  if (!list.includes(id)) {
    list.push(id);
    try {
      localStorage.setItem(STORAGE_KEY_DELETED_IDS, JSON.stringify(list));
    } catch {}
  }
}

function removeDeletedId(id) {
  const list = getDeletedIds().filter((item) => item !== id);
  try {
    localStorage.setItem(STORAGE_KEY_DELETED_IDS, JSON.stringify(list));
  } catch {}
}

let treesMap = loadLocalTreesMap();
let activeTreeId = localStorage.getItem(STORAGE_KEY_ACTIVE) || Object.keys(treesMap)[0] || '';
if (!treesMap[activeTreeId]) activeTreeId = Object.keys(treesMap)[0] || '';
let state = treesMap[activeTreeId] || JSON.parse(JSON.stringify(BUILTIN_TREES['institucional-principal']));

let sheetsWebhookUrl = localStorage.getItem(STORAGE_KEY_SHEETS) || DEFAULT_SHEETS_WEBHOOK_URL;
let sessionAppKey = sessionStorage.getItem(SESSION_KEY_AUTH) || '';
let cloudClicksCache = [];
let currentView = 'home';

function loadLocalTreesMap() {
  const deleted = new Set(getDeletedIds());
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TREES);
    if (!raw) {
      const initial = JSON.parse(JSON.stringify(BUILTIN_TREES));
      Object.keys(initial).forEach((k) => {
        if (deleted.has(k)) delete initial[k];
      });
      return initial;
    }
    const parsed = JSON.parse(raw);
    Object.keys(parsed).forEach((k) => {
      if (deleted.has(k)) delete parsed[k];
    });
    return parsed;
  } catch {
    return {};
  }
}

function saveAllTreesLocally() {
  try {
    if (state && state.treeId && treesMap[state.treeId]) {
      state.updatedAt = new Date().toISOString();
      if (!state.createdAt) state.createdAt = state.updatedAt;
      treesMap[state.treeId] = state;
    }
    localStorage.setItem(STORAGE_KEY_TREES, JSON.stringify(treesMap));
    if (state && state.treeId) {
      localStorage.setItem(STORAGE_KEY_ACTIVE, state.treeId);
    }
  } catch {}
}

function getLocalClicks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LOCAL_CLICKS);
    if (raw) return JSON.parse(raw);
  } catch {}
  // Cliques iniciais de exemplo para o Dashboard não abrir vazio antes de conectar a planilha
  const now = Date.now();
  return [
    {
      timestamp: new Date(now - 3600 * 1000 * 2).toISOString(),
      tree_id: 'institucional-principal',
      tree_name: 'Canais Oficiais (Institucional)',
      button_id: 'rd-btn-whatsapp',
      button_label: 'WhatsApp Comercial',
      gtm_event: 'click_linktree_whatsapp',
      utm_source: 'instagram',
      device: 'Mobile'
    },
    {
      timestamp: new Date(now - 3600 * 1000 * 5).toISOString(),
      tree_id: 'institucional-principal',
      tree_name: 'Canais Oficiais (Institucional)',
      button_id: 'rd-btn-whatsapp',
      button_label: 'WhatsApp Comercial',
      gtm_event: 'click_linktree_whatsapp',
      utm_source: 'google-ads',
      device: 'Mobile'
    },
    {
      timestamp: new Date(now - 3600 * 1000 * 8).toISOString(),
      tree_id: 'institucional-principal',
      tree_name: 'Canais Oficiais (Institucional)',
      button_id: 'rd-btn-ebook',
      button_label: 'Download Catalogo',
      gtm_event: 'click_linktree_catalogo',
      utm_source: 'rd-email',
      device: 'Desktop'
    },
    {
      timestamp: new Date(now - 3600 * 1000 * 14).toISOString(),
      tree_id: 'campanha-comercial',
      tree_name: 'Campanha Comercial & WhatsApp',
      button_id: 'rd-btn-whats-sp',
      button_label: 'WhatsApp SP e Sul',
      gtm_event: 'click_whats_sp_sul',
      utm_source: 'meta-ads',
      device: 'Mobile'
    }
  ];
}

function recordLocalClick(clickObj) {
  const list = getLocalClicks();
  list.push(clickObj);
  try {
    localStorage.setItem(STORAGE_KEY_LOCAL_CLICKS, JSON.stringify(list.slice(-500)));
  } catch {}
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/* =========================================================================
   CARREGAMENTO AUTOMÁTICO DA PASTA /trees/ (GITHUB / VERCEL) E GOOGLE SHEETS
   ========================================================================= */

async function loadRepoTreesFolder() {
  try {
    const res = await fetch('trees/index.json', { cache: 'no-store' });
    if (!res.ok) return;
    const indexData = await res.json();
    if (!indexData || !Array.isArray(indexData.trees)) return;

    for (const item of indexData.trees) {
      if (!item.file) continue;
      try {
        const treeRes = await fetch(item.file, { cache: 'no-store' });
        if (treeRes.ok) {
          const treeJson = await treeRes.json();
          const tId = treeJson.treeId || item.id;
          // Se ainda não foi editado localmente, usa o da pasta /trees/
          if (!treesMap[tId] || treesMap[tId].source === 'repo') {
            treesMap[tId] = { ...treeJson, treeId: tId, treeName: treeJson.treeName || item.name, source: 'repo' };
          }
        }
      } catch {}
    }
    if (treesMap[activeTreeId]) {
      state = treesMap[activeTreeId];
    }
    renderTreeSwitcher();
    syncFormInputsFromState();
    renderLinksEditor();
    updatePreviewAndExport();
  } catch {
    // Em protocolo file:// local, usa o BUILTIN_TREES normalmente
  }
}

async function loadAppsScriptPreviewCode() {
  const codeEl = document.getElementById('code-apps-script');
  try {
    const res = await fetch('google-apps-script.js');
    if (res.ok) {
      codeEl.textContent = await res.text();
      return;
    }
  } catch {}
  codeEl.textContent = `// Abra o arquivo google-apps-script.js na raiz do seu repositório para copiar o script completo da Planilha Google.`;
}

async function syncWithGoogleSheets(showFeedback = false) {
  const badge = document.getElementById('sheets-status-badge');
  const urlInput = document.getElementById('input-sheets-url');
  sheetsWebhookUrl = (urlInput.value || '').trim();
  localStorage.setItem(STORAGE_KEY_SHEETS, sheetsWebhookUrl);
  updatePreviewAndExport();

  if (!sheetsWebhookUrl) {
    badge.className = 'cloud-badge disconnected';
    badge.textContent = '⚡ Planilha: Modo Local';
    renderDashboard();
    return;
  }

  badge.className = 'cloud-badge disconnected';
  badge.textContent = '⏳ Sincronizando Planilha...';

  try {
    const sep = sheetsWebhookUrl.includes('?') ? '&' : '?';
    const keyParam = encodeURIComponent(sessionAppKey || '');
    const res = await fetch(`${sheetsWebhookUrl}${sep}action=all&key=${keyParam}&t=${Date.now()}`);
    const data = await res.json();

    if (data && data.authError) {
      badge.className = 'cloud-badge disconnected';
      badge.textContent = '🔒 Senha incorreta na Planilha';
      if (showFeedback) {
        alert('A Senha Base digitada não confere com a variável APP_MASTER_PASSWORD configurada no seu Google Apps Script.');
      }
      sessionStorage.removeItem(SESSION_KEY_AUTH);
      sessionAppKey = '';
      document.getElementById('auth-lock-overlay').hidden = false;
      return;
    }

    if (data && data.ok) {
      const deleted = new Set(getDeletedIds());
      // Mescla árvores vindas da aba Trees da Planilha Google
      if (Array.isArray(data.trees)) {
        data.trees.forEach((row) => {
          if (row.id && row.data && !deleted.has(row.id)) {
            treesMap[row.id] = {
              ...row.data,
              treeId: row.id,
              treeName: row.name || row.data.treeName || row.id,
              createdAt: row.data.createdAt || row.updatedAt || '',
              updatedAt: row.updatedAt || row.data.updatedAt || '',
              source: 'sheets'
            };
          }
        });
      }

      if (Array.isArray(data.clicks)) {
        cloudClicksCache = data.clicks;
      }

      if (!treesMap[activeTreeId]) {
        activeTreeId = Object.keys(treesMap)[0] || '';
      }
      if (treesMap[activeTreeId]) {
        state = treesMap[activeTreeId];
      }
      saveAllTreesLocally();

      badge.className = 'cloud-badge connected';
      badge.textContent = `☁️ Planilha Conectada (${cloudClicksCache.length} cliques)`;

      renderHomeView();
      renderTreeSwitcher();
      syncFormInputsFromState();
      renderSocialEditor();
      renderLinksEditor();
      updatePreviewAndExport();
      renderDashboard();
      renderGlobalDashboard();

      if (showFeedback) {
        alert('Conectado e sincronizado com sucesso com sua Planilha Google!');
      }
    } else {
      throw new Error(data.error || 'Resposta inválida');
    }
  } catch (err) {
    badge.className = 'cloud-badge disconnected';
    badge.textContent = '⚠️ Erro na URL da Planilha';
    renderDashboard();
    if (showFeedback) {
      alert('Não foi possível ler a Planilha Google. Verifique se você implantou o Apps Script como "App da Web" com acesso para "Qualquer pessoa".');
    }
  }
}

async function saveCurrentTreeToSheets() {
  if (!sheetsWebhookUrl) {
    alert('Configure primeiro a URL da sua Planilha Google na aba "5. 📊 Dashboard & Sheets" para salvar na nuvem! (Ou use o botão "Baixar .json (/trees)" no topo).');
    document.querySelector('.tab-btn[data-tab="tab-dashboard"]').click();
    return;
  }

  const btn = document.getElementById('btn-save-cloud');
  const originalText = btn.textContent;
  btn.textContent = '⏳ Salvando...';

  try {
    const nowIso = new Date().toISOString();
    if (!state.createdAt) state.createdAt = nowIso;
    state.updatedAt = nowIso;
    state.source = 'sheets';
    removeDeletedId(state.treeId);

    const payload = {
      action: 'save_tree',
      app_key: sessionAppKey,
      tree_id: state.treeId,
      tree_name: state.treeName,
      tree_data: state
    };

    const res = await fetch(sheetsWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (data && data.authError) {
      btn.textContent = originalText;
      alert('Acesso negado pela Planilha: Senha Base do App incorreta!');
      document.getElementById('auth-lock-overlay').hidden = false;
      return;
    }
    if (data && data.ok) {
      btn.textContent = '✓ Links Salvos!';
      setTimeout(() => {
        btn.textContent = originalText;
      }, 2200);
      syncWithGoogleSheets(false);
    } else {
      throw new Error('Falha ao salvar');
    }
  } catch {
    btn.textContent = originalText;
    alert('Erro ao salvar na Planilha Google. Verifique a URL configurada na aba 5.');
  }
}

async function deleteTreeById(treeId) {
  const target = treesMap[treeId];
  if (!target) return;

  const confirmed = confirm(
    `Tem certeza que deseja apagar permanentemente "${target.treeName}" (${treeId})?\n\nEla será removida da lista local e da aba Trees da Planilha Google.`
  );
  if (!confirmed) return;

  // Remove localmente e bloqueia reinjeção de modelos antigos
  delete treesMap[treeId];
  addDeletedId(treeId);
  try {
    localStorage.setItem(STORAGE_KEY_TREES, JSON.stringify(treesMap));
  } catch {}

  // Remove também na Planilha Google (se conectada)
  if (sheetsWebhookUrl && sessionAppKey) {
    try {
      const res = await fetch(sheetsWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'delete_tree',
          app_key: sessionAppKey,
          tree_id: treeId
        })
      });
      const data = await res.json();
      if (data && data.error && String(data.error).includes('desconhecida')) {
        alert(
          'A página foi removida da tela! Para que o botão Apagar também exclua a linha automaticamente da Planilha Google, atualize o código do Apps Script (Aba 5 > Copiar Script da Planilha) na sua planilha.'
        );
      }
    } catch {}
  }

  const remainingIds = Object.keys(treesMap);
  if (activeTreeId === treeId) {
    activeTreeId = remainingIds[0] || '';
    if (activeTreeId) {
      state = treesMap[activeTreeId];
    }
  }

  renderHomeView();
  renderTreeSwitcher();
  if (activeTreeId) {
    syncFormInputsFromState();
    renderSocialEditor();
    renderLinksEditor();
    updatePreviewAndExport();
  }
  renderDashboard();

  if (currentView === 'editor') {
    showHomeView();
  }
}

function formatDateBr(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}

function updateTopNavHighlight(activeView) {
  const homeBtn = document.getElementById('btn-go-home');
  const dashBtn = document.getElementById('btn-go-global-dash');
  if (homeBtn) homeBtn.classList.toggle('nav-active-pill', activeView === 'home');
  if (dashBtn) dashBtn.classList.toggle('nav-active-pill', activeView === 'global-dashboard');
}

function showHomeView() {
  currentView = 'home';
  const homeEl = document.getElementById('home-view');
  const editorEl = document.getElementById('editor-shell');
  const gDashEl = document.getElementById('global-dashboard-view');
  if (homeEl) homeEl.hidden = false;
  if (editorEl) editorEl.hidden = true;
  if (gDashEl) gDashEl.hidden = true;
  updateTopNavHighlight('home');
  renderHomeView();
}

function showGlobalDashboardView() {
  currentView = 'global-dashboard';
  const homeEl = document.getElementById('home-view');
  const editorEl = document.getElementById('editor-shell');
  const gDashEl = document.getElementById('global-dashboard-view');
  if (homeEl) homeEl.hidden = true;
  if (editorEl) editorEl.hidden = true;
  if (gDashEl) gDashEl.hidden = false;
  updateTopNavHighlight('global-dashboard');
  renderGlobalDashboard();
}

function openTreeInEditor(treeId, initialTab = 'tab-brand') {
  if (treeId && treesMap[treeId]) {
    activeTreeId = treeId;
    state = treesMap[treeId];
  }
  currentView = 'editor';
  const homeEl = document.getElementById('home-view');
  const editorEl = document.getElementById('editor-shell');
  const gDashEl = document.getElementById('global-dashboard-view');
  if (homeEl) homeEl.hidden = true;
  if (gDashEl) gDashEl.hidden = true;
  if (editorEl) editorEl.hidden = false;
  updateTopNavHighlight('editor');

  renderTreeSwitcher();
  syncFormInputsFromState();
  renderSocialEditor();
  renderLinksEditor();
  updatePreviewAndExport();
  renderDashboard();

  const tabBtn = document.querySelector(`.tab-btn[data-tab="${initialTab}"]`);
  if (tabBtn) tabBtn.click();
}

function createNewTree() {
  const namePrompt = prompt('Qual o nome da nova página de Links? (Ex: Campanha Black Friday)');
  if (!namePrompt || !namePrompt.trim()) return;
  const newId = slugify(namePrompt) || `links-${Date.now()}`;
  const nowIso = new Date().toISOString();
  const clone = JSON.parse(JSON.stringify(BUILTIN_TREES['institucional-principal']));
  clone.treeId = newId;
  clone.treeName = namePrompt.trim();
  clone.source = 'local';
  clone.createdAt = nowIso;
  clone.updatedAt = nowIso;
  clone.brand.title = namePrompt.trim();
  removeDeletedId(newId);
  treesMap[newId] = clone;
  saveAllTreesLocally();
  openTreeInEditor(newId, 'tab-brand');
}

function duplicateTreeById(treeId) {
  const orig = treesMap[treeId];
  if (!orig) return;
  const newName = prompt('Nome para a cópia:', `${orig.treeName} (Cópia)`);
  if (!newName || !newName.trim()) return;
  const newId = slugify(newName) || `${treeId}-copia-${Date.now()}`;
  const nowIso = new Date().toISOString();
  const clone = JSON.parse(JSON.stringify(orig));
  clone.treeId = newId;
  clone.treeName = newName.trim();
  clone.source = 'local';
  clone.createdAt = nowIso;
  clone.updatedAt = nowIso;
  removeDeletedId(newId);
  treesMap[newId] = clone;
  saveAllTreesLocally();
  renderHomeView();
  openTreeInEditor(newId, 'tab-brand');
}

function renderHomeView() {
  const grid = document.getElementById('home-cards-grid');
  const countLabel = document.getElementById('home-count-label');
  const searchInput = document.getElementById('home-search-input');
  if (!grid) return;

  const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
  const allClicks = sheetsWebhookUrl && cloudClicksCache.length > 0 ? cloudClicksCache : getLocalClicks();
  const clicksByTree = {};
  allClicks.forEach((c) => {
    const id = c.tree_id || '';
    clicksByTree[id] = (clicksByTree[id] || 0) + 1;
  });

  const allTrees = Object.values(treesMap).sort((a, b) => {
    const ta = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const tb = new Date(b.updatedAt || b.createdAt || 0).getTime();
    return tb - ta;
  });

  const filtered = allTrees.filter((t) => {
    if (!query) return true;
    return (
      String(t.treeName || '').toLowerCase().includes(query) ||
      String(t.treeId || '').toLowerCase().includes(query)
    );
  });

  if (countLabel) {
    countLabel.textContent =
      filtered.length === 1
        ? '1 página de links encontrada'
        : `${filtered.length} páginas de links encontradas`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="home-empty-state">
        <div style="font-size: 2rem;" aria-hidden="true">🔗</div>
        <h3 style="color: var(--text-main);">Nenhuma página de links por aqui</h3>
        <p class="pretty-text">Crie sua primeira página de links para gerar o código automático do RD Station.</p>
        <button type="button" class="btn btn-primary" data-home-create>+ Nova Página de Links</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((tree) => {
      const allLinksArr = Array.isArray(tree.links) ? tree.links : [];
      const linksCount = allLinksArr.filter((l) => !l.disabled).length;
      const pausedCount = allLinksArr.length - linksCount;
      const totalClicks = clicksByTree[tree.treeId] || 0;
      const bgSwatch = (tree.design && tree.design.bgColor) || '#0071e3';
      const logoUrl = tree.brand && (tree.brand.logoUrl || tree.brand.bannerUrl);
      const initials = String(tree.treeName || tree.treeId || 'L').slice(0, 2).toUpperCase();
      const sourceBadge =
        tree.source === 'sheets'
          ? '<span class="cloud-badge connected" style="padding:0.12rem 0.48rem;font-size:0.68rem;">☁️ Nuvem</span>'
          : '<span class="cloud-badge disconnected" style="padding:0.12rem 0.48rem;font-size:0.68rem;">💻 Local</span>';

      return `
        <article class="link-page-card">
          <div class="link-page-card-top">
            <div class="link-page-avatar" style="background: ${escapeHtml(bgSwatch)};">
              ${logoUrl ? `<img src="${escapeHtml(logoUrl)}" alt="" />` : escapeHtml(initials)}
            </div>
            <div class="link-page-title-wrap">
              <h3 title="${escapeHtml(tree.treeName)}">${escapeHtml(tree.treeName || tree.treeId)}</h3>
              <div class="link-page-slug">
                <span>${escapeHtml(tree.treeId)}</span>
                ${sourceBadge}
              </div>
            </div>
          </div>

          <div class="link-page-meta">
            <div class="link-page-meta-item">
              <span>Criado em</span>
              <strong>${escapeHtml(formatDateBr(tree.createdAt))}</strong>
            </div>
            <div class="link-page-meta-item">
              <span>Última edição</span>
              <strong>${escapeHtml(formatDateBr(tree.updatedAt))}</strong>
            </div>
            <div class="link-page-meta-item">
              <span>Botões ativos</span>
              <strong>${linksCount} ${linksCount === 1 ? 'link' : 'links'}${pausedCount > 0 ? ` <small style="color:var(--text-muted);font-weight:500;">(${pausedCount} pausado${pausedCount > 1 ? 's' : ''})</small>` : ''}</strong>
            </div>
            <div class="link-page-meta-item">
              <span>Cliques registrados</span>
              <strong style="color: var(--success);">${totalClicks}</strong>
            </div>
          </div>

          <div class="link-page-actions">
            <button type="button" class="btn btn-primary btn-sm btn-edit-main" data-home-edit="${escapeHtml(tree.treeId)}">
              ✏️ Abrir &amp; Editar
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-home-code="${escapeHtml(tree.treeId)}" title="Ver código automático para o RD Station">
              ⚡ Código
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-home-dup="${escapeHtml(tree.treeId)}" title="Duplicar esta página">
              ⧉
            </button>
            <button type="button" class="btn btn-danger btn-sm" data-home-del="${escapeHtml(tree.treeId)}" title="Apagar esta página permanentemente">
              🗑️
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

/* =========================================================================
   GERADOR DE CÓDIGO HTML/CSS/JS PARA O RD STATION (COM GTM + GOOGLE SHEETS)
   ========================================================================= */

function hexToRgba(hex, opacityPercent) {
  const clean = String(hex || '#0f172a').replace('#', '');
  const rRaw = parseInt(clean.substring(0, 2), 16);
  const gRaw = parseInt(clean.substring(2, 4), 16);
  const bRaw = parseInt(clean.substring(4, 6), 16);
  const r = Number.isNaN(rRaw) ? 15 : rRaw;
  const g = Number.isNaN(gRaw) ? 23 : gRaw;
  const b = Number.isNaN(bRaw) ? 42 : bRaw;
  const alpha = Math.max(0, Math.min(100, Number(opacityPercent ?? 5))) / 100;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getButtonArrowMarkup(arrowStyle) {
  const style = arrowStyle || 'arrow-right';
  if (style === 'none') return '';
  const map = {
    'arrow-right': '→',
    'chevron': `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,
    'arrow-up-right': `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
    'circle-arrow': `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>`,
    'double-chevron': `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="13 17 18 12 13 7"></polyline><polyline points="6 17 11 12 6 7"></polyline></svg>`,
    'plus': `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`
  };
  const glyph = map[style] || map['arrow-right'];
  return `<span class="rd-lt-btn-arrow" aria-hidden="true">${glyph}</span>`;
}

function getButtonShadowRules(d) {
  const style = (d && d.btnShadowStyle) || 'hover';
  const color = (d && d.btnShadowColor) || '#000000';
  if (style === 'none') {
    return { base: 'none', hover: 'none', hoverTransform: 'translateY(-2px)' };
  }
  if (style === 'soft') {
    return {
      base: `0 3px 10px ${hexToRgba(color, 14)}`,
      hover: `0 8px 20px ${hexToRgba(color, 24)}`,
      hoverTransform: 'translateY(-2px)'
    };
  }
  if (style === 'medium') {
    return {
      base: `0 6px 16px ${hexToRgba(color, 24)}`,
      hover: `0 12px 26px ${hexToRgba(color, 34)}`,
      hoverTransform: 'translateY(-2px)'
    };
  }
  if (style === 'strong') {
    return {
      base: `0 10px 26px ${hexToRgba(color, 36)}`,
      hover: `0 16px 34px ${hexToRgba(color, 48)}`,
      hoverTransform: 'translateY(-3px)'
    };
  }
  if (style === 'solid') {
    return {
      base: `4px 4px 0px ${hexToRgba(color, 90)}`,
      hover: `6px 6px 0px ${hexToRgba(color, 100)}`,
      hoverTransform: 'translate(-2px, -2px)'
    };
  }
  // 'hover' (padrão anterior)
  return {
    base: 'none',
    hover: `0 8px 20px ${hexToRgba(color, 25)}`,
    hoverTransform: 'translateY(-2px)'
  };
}

function generateStylesBlock() {
  const d = state.design;
  const b = state.brand;
  const btnShadow = getButtonShadowRules(d);
  const opacityVal = d.bgOpacity !== undefined ? Number(d.bgOpacity) : 5;
  const isFullTransparent = d.transparentBg || opacityVal === 0;
  const bgRule = isFullTransparent ? 'transparent' : hexToRgba(d.bgColor, opacityVal);
  const paddingRule = d.transparentBg ? '12px 4px' : '28px 20px';
  const boxShadowRule = isFullTransparent ? 'none' : '0 12px 32px rgba(0, 0, 0, 0.14)';
  const borderRule = isFullTransparent ? 'none' : '1px solid rgba(128, 128, 128, 0.16)';
  const backdropRule = !isFullTransparent && opacityVal < 95 ? 'backdrop-filter: saturate(180%) blur(18px); -webkit-backdrop-filter: saturate(180%) blur(18px);' : '';

  return `<style>
  /* RD Links Studio (${escapeHtml(state.treeId)}) */
  .rd-lt-root, .rd-lt-root * {
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .rd-lt-root {
    width: 100%;
    max-width: ${d.maxWidth};
    margin: 0 auto;
    background: ${bgRule};
    ${backdropRule}
    border: ${borderRule};
    color: ${d.textColor};
    padding: ${paddingRule};
    border-radius: 20px;
    box-shadow: ${boxShadowRule};
    text-align: center;
  }
  .rd-lt-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 18px;
  }
  .rd-lt-socials {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 18px;
    margin: -4px 0 22px 0;
  }
  .rd-lt-social-link {
    width: ${ensureSocialBar(state).size}px;
    height: ${ensureSocialBar(state).size}px;
    color: ${ensureSocialBar(state).color} !important;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none !important;
    transition: transform 0.18s ease, opacity 0.18s ease;
    cursor: pointer;
  }
  .rd-lt-social-link:hover {
    transform: translateY(-2px) scale(1.08);
    opacity: 0.78;
  }
  .rd-lt-banner {
    width: 100%;
    max-height: 190px;
    object-fit: cover;
    border-radius: 14px;
    display: block;
    margin-bottom: 14px;
  }
  .rd-lt-banner-wrap {
    width: 100%;
    position: relative;
    margin-bottom: ${Math.round(b.logoSize / 2) + 12}px;
  }
  .rd-lt-banner-wrap .rd-lt-banner {
    margin-bottom: 0;
  }
  .rd-lt-banner-wrap .rd-lt-logo {
    position: absolute;
    left: 50%;
    bottom: -${Math.round(b.logoSize / 2)}px;
    transform: translateX(-50%);
    border: 4px solid ${d.transparentBg ? '#ffffff' : d.bgColor};
    background: #ffffff;
  }
  .rd-lt-logo {
    width: ${b.logoSize}px;
    height: ${b.layout === 'logo-rounded' ? 'auto' : b.logoSize + 'px'};
    max-width: 100%;
    object-fit: ${b.layout === 'logo-rounded' ? 'contain' : 'cover'};
    border-radius: ${b.layout === 'logo-circle' || b.layout === 'banner-and-logo' ? '50%' : '12px'};
    margin-bottom: 12px;
    display: block;
    box-shadow: 0 4px 14px rgba(0,0,0,0.18);
  }
  .rd-lt-title {
    margin: 0 0 6px 0;
    font-size: 1.3rem;
    font-weight: 700;
    color: ${d.textColor};
    line-height: 1.3;
    text-wrap: balance;
  }
  .rd-lt-bio {
    margin: 0;
    font-size: 0.94rem;
    color: ${d.textColor};
    opacity: 0.86;
    line-height: 1.5;
    white-space: pre-line;
    text-wrap: pretty;
    max-width: 92%;
  }
  .rd-lt-links {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }
  .rd-lt-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    padding: 13px 16px;
    background-color: ${d.btnBg};
    color: ${d.btnText} !important;
    text-decoration: none !important;
    border-radius: ${d.btnRadius};
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: ${btnShadow.base};
    transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
    cursor: pointer;
    text-align: left;
    position: relative;
    overflow: hidden;
  }
  .rd-lt-btn:hover {
    transform: ${btnShadow.hoverTransform};
    border-color: ${d.btnBorder};
    box-shadow: ${btnShadow.hover};
  }
  .rd-lt-btn.rd-lt-highlight {
    border: 2px solid ${d.btnBorder};
    box-shadow: ${d.btnShadowStyle === 'none' ? 'none' : (btnShadow.base !== 'none' ? `${btnShadow.base}, 0 0 0 3px ${d.btnBorder}33` : `0 0 0 3px ${d.btnBorder}33`)};
  }
  .rd-lt-btn-media {
    width: ${d.iconSize};
    height: ${d.iconSize};
    min-width: ${d.iconSize};
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${d.btnText};
    overflow: hidden;
  }
  .rd-lt-btn-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 6px;
    display: block;
  }
  .rd-lt-btn-content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .rd-lt-btn-title {
    font-size: 0.96rem;
    font-weight: 600;
    line-height: 1.3;
    color: ${d.btnText};
  }
  .rd-lt-btn-sub {
    font-size: 0.78rem;
    opacity: 0.78;
    margin-top: 2px;
    color: ${d.btnText};
  }
  .rd-lt-btn-arrow {
    font-size: 1rem;
    opacity: 0.72;
    padding-left: 4px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: transform 0.18s ease, opacity 0.18s ease;
  }
  .rd-lt-btn:hover .rd-lt-btn-arrow {
    transform: translateX(3px);
    opacity: 1;
  }
</style>`;
}

function generateHeaderHtml() {
  const b = state.brand;
  let mediaHtml = '';

  const wrapLink = (inner) => {
    if (!b.link || !b.link.trim()) return inner;
    return `<a href="${escapeHtml(b.link)}" target="_blank" rel="noopener" class="rd-lt-brand-link" style="display:contents;color:inherit;text-decoration:none;">${inner}</a>`;
  };

  if (b.layout === 'logo-circle' || b.layout === 'logo-rounded') {
    if (b.logoUrl) {
      mediaHtml = wrapLink(`<img src="${escapeHtml(b.logoUrl)}" alt="${escapeHtml(b.alt)}" class="rd-lt-logo" />`);
    }
  } else if (b.layout === 'banner-full') {
    if (b.bannerUrl) {
      mediaHtml = wrapLink(`<img src="${escapeHtml(b.bannerUrl)}" alt="${escapeHtml(b.alt)}" class="rd-lt-banner" />`);
    }
  } else if (b.layout === 'banner-and-logo') {
    mediaHtml = wrapLink(`
      <div class="rd-lt-banner-wrap">
        ${b.bannerUrl ? `<img src="${escapeHtml(b.bannerUrl)}" alt="${escapeHtml(b.alt)}" class="rd-lt-banner" />` : ''}
        ${b.logoUrl ? `<img src="${escapeHtml(b.logoUrl)}" alt="${escapeHtml(b.alt)}" class="rd-lt-logo" />` : ''}
      </div>
    `);
  }

  return `<div class="rd-lt-header">
  ${mediaHtml}
  ${b.title ? `<h2 class="rd-lt-title">${escapeHtml(b.title)}</h2>` : ''}
  ${b.bio ? `<p class="rd-lt-bio">${escapeHtml(b.bio)}</p>` : ''}
</div>`;
}

function generateSocialBarHtml() {
  const sb = ensureSocialBar(state);
  if (!sb.enabled || !sb.items || sb.items.length === 0) return '';

  const iconsHtml = sb.items
    .map((item, idx) => {
      const net = SOCIAL_MONO_ICONS[item.network] || SOCIAL_MONO_ICONS.instagram;
      const safeLabel = escapeHtml(net.label);
      const safeUrl = escapeHtml(item.url || '#');
      const safeId = escapeHtml(item.id || `rd-social-${item.network}-${idx + 1}`);
      return `<a href="${safeUrl}"
     id="${safeId}"
     class="rd-lt-social-link"
     target="_blank" rel="noopener"
     aria-label="${safeLabel}"
     title="${safeLabel}"
     data-tree-id="${escapeHtml(state.treeId)}"
     data-tree-name="${escapeHtml(state.treeName)}"
     data-gtm-event="click_social_${escapeHtml(item.network)}"
     data-gtm-category="Redes Sociais"
     data-gtm-label="Rede Social: ${safeLabel}">${net.svg}</a>`;
    })
    .join('\n  ');

  return `<div class="rd-lt-socials" aria-label="Redes Sociais">\n  ${iconsHtml}\n</div>`;
}

function isGenericButtonLabel(label) {
  const val = String(label || '').trim();
  if (!val) return true;
  if (/^(link|bot[aã]o|item|novo canal.*)\s*#?\d*$/i.test(val)) return true;
  const defaults = [
    'site oficial',
    'whatsapp comercial',
    'download catalogo',
    'whatsapp sp e sul',
    'agendar demonstracao',
    'link sem título'
  ];
  return defaults.includes(val.toLowerCase());
}

function truncateText(str, maxLen = 60) {
  const s = String(str || '').trim();
  if (s.length <= maxLen) return s;
  return `${s.slice(0, maxLen - 1).trimEnd()}…`;
}

function formatShortUrl(url) {
  const raw = String(url || '').trim();
  if (!raw || raw === '#' || raw === 'https://') return '';
  if (raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) return raw;
  try {
    const u = new URL(raw);
    const host = u.hostname.replace(/^www\./i, '');
    const path = u.pathname && u.pathname !== '/' ? u.pathname.replace(/\/$/, '') : '';
    const combined = `${host}${path}`;
    return combined.length > 42 ? `${combined.slice(0, 41)}…` : combined;
  } catch {
    return raw.length > 42 ? `${raw.slice(0, 41)}…` : raw;
  }
}

function resolveButtonDisplay(treeObj, buttonId, rawLabel, buttonUrl) {
  const idStr = String(buttonId || '').trim();
  const rawStr = String(rawLabel || '').trim();
  const urlStr = String(buttonUrl || '').trim();
  const links = (treeObj && Array.isArray(treeObj.links)) ? treeObj.links : [];

  let matchedLink = null;
  if (idStr) {
    matchedLink = links.find((l) => String(l.id || '').trim() === idStr) || null;
  }
  if (!matchedLink && urlStr && urlStr !== '#' && urlStr !== 'https://') {
    matchedLink = links.find((l) => String(l.url || '').trim() === urlStr) || null;
  }
  if (!matchedLink && rawStr && !isGenericButtonLabel(rawStr)) {
    matchedLink = links.find((l) => String(l.gtmLabel || '').trim() === rawStr || String(l.title || '').trim() === rawStr) || null;
  }

  if (matchedLink) {
    const title = String(matchedLink.title || '').trim() || rawStr || idStr || 'Botão';
    const finalUrl = String(matchedLink.url || urlStr || '').trim();
    return {
      label: title,
      shortLabel: truncateText(title, 52),
      hint: formatShortUrl(finalUrl),
      url: finalUrl
    };
  }

  const socials = (treeObj && treeObj.socialBar && Array.isArray(treeObj.socialBar.items)) ? treeObj.socialBar.items : [];
  if (idStr) {
    const matchedSocial = socials.find((s) => String(s.id || '').trim() === idStr);
    if (matchedSocial) {
      const net = SOCIAL_MONO_ICONS[matchedSocial.network];
      const title = `Rede Social: ${(net && net.label) || matchedSocial.network}`;
      const finalUrl = String(matchedSocial.url || urlStr || '').trim();
      return {
        label: title,
        shortLabel: title,
        hint: formatShortUrl(finalUrl),
        url: finalUrl
      };
    }
  }

  const hint = formatShortUrl(urlStr);
  const fallback = rawStr || idStr || 'Botão';
  const label = isGenericButtonLabel(fallback) && hint ? `${fallback} (${hint})` : fallback;
  return {
    label,
    shortLabel: truncateText(label, 52),
    hint: isGenericButtonLabel(fallback) ? '' : hint,
    url: urlStr
  };
}

function generateSingleButtonHtml(link, idx) {
  const btnId = escapeHtml(link.id || `rd-lt-btn-${idx + 1}`);
  const gtmEvent = escapeHtml(link.gtmEvent || 'rd_linktree_click');
  const gtmCat = escapeHtml(link.gtmCategory || 'Links RD');
  const cleanTitle = String(link.title || '').trim();
  const cleanGtmLabel = String(link.gtmLabel || '').trim();
  const effectiveLabel = (!isGenericButtonLabel(cleanGtmLabel) ? cleanGtmLabel : '') || cleanTitle || cleanGtmLabel || `Botao ${idx + 1}`;
  const gtmLabel = escapeHtml(effectiveLabel);
  const rdSelector = escapeHtml(link.rdNativeSelector || '');
  const highlightClass = link.highlight ? ' rd-lt-highlight' : '';

  let mediaMarkup = '';
  if (link.iconType === 'custom_image' && link.customImageUrl) {
    mediaMarkup = `<span class="rd-lt-btn-media"><img src="${escapeHtml(link.customImageUrl)}" alt="" loading="lazy" /></span>`;
  } else if (link.iconType && SVG_ICONS[link.iconType] && SVG_ICONS[link.iconType].svg) {
    mediaMarkup = `<span class="rd-lt-btn-media">${SVG_ICONS[link.iconType].svg}</span>`;
  }

  const subtitleMarkup = link.subtitle
    ? `<span class="rd-lt-btn-sub">${escapeHtml(link.subtitle)}</span>`
    : '';

  const relAttr = link.target === '_blank' ? ' rel="noopener"' : '';
  const rdTriggerAttr = rdSelector ? ` data-rd-trigger="${rdSelector}"` : '';

  return `<a href="${escapeHtml(link.url || '#')}"
   id="${btnId}"
   class="rd-lt-btn rd-button-custom${highlightClass}"
   target="${escapeHtml(link.target || '_blank')}"${relAttr}
   data-tree-id="${escapeHtml(state.treeId)}"
   data-tree-name="${escapeHtml(state.treeName)}"
   data-gtm-event="${gtmEvent}"
   data-gtm-category="${gtmCat}"
   data-gtm-label="${gtmLabel}"${rdTriggerAttr}>
  ${mediaMarkup}
  <span class="rd-lt-btn-content">
    <span class="rd-lt-btn-title">${escapeHtml(link.title || 'Link sem título')}</span>
    ${subtitleMarkup}
  </span>
  ${getButtonArrowMarkup(state.design && state.design.btnArrow)}
</a>`;
}

function generateTrackingScript() {
  const webhookStr = JSON.stringify(sheetsWebhookUrl || '');
  return `<script>
(function() {
  var SHEETS_WEBHOOK_URL = ${webhookStr};
  if (window.__rdLinktreeTrackerInitialized) return;
  window.__rdLinktreeTrackerInitialized = true;

  document.addEventListener('click', function(e) {
    var btn = e.target.closest('.rd-lt-btn, .rd-lt-social-link');
    if (!btn) return;

    var params = new URLSearchParams(window.location.search);
    var payload = {
      action: 'click',
      tree_id: btn.getAttribute('data-tree-id') || ${JSON.stringify(state.treeId)},
      tree_name: btn.getAttribute('data-tree-name') || ${JSON.stringify(state.treeName)},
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

    /* 1. Envia para o Google Tag Manager (dataLayer) */
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);

    /* 2. Envia automaticamente para a Planilha Google (Dashboard) sem travar a navegação */
    if (SHEETS_WEBHOOK_URL) {
      try {
        var blob = new Blob([JSON.stringify(payload)], { type: 'text/plain;charset=utf-8' });
        if (navigator.sendBeacon) {
          navigator.sendBeacon(SHEETS_WEBHOOK_URL, blob);
        } else {
          fetch(SHEETS_WEBHOOK_URL, { method: 'POST', body: blob, mode: 'no-cors', keepalive: true });
        }
      } catch (err) {}
    }

    /* 3. Se configurado, aciona o clique de um botão/popup nativo do RD Station */
    var rdTrigger = btn.getAttribute('data-rd-trigger');
    if (rdTrigger) {
      try {
        var nativeRdEl = document.querySelector(rdTrigger);
        if (nativeRdEl && nativeRdEl !== btn) {
          if (btn.getAttribute('href') === '#' || btn.getAttribute('href').indexOf('#rd-') === 0) {
            e.preventDefault();
          }
          nativeRdEl.click();
        }
      } catch (err) {}
    }
  }, true);
})();
</script>`;
}

function generateFullSingleComponentCode() {
  const styles = generateStylesBlock();
  const header = generateHeaderHtml();
  const socials = generateSocialBarHtml();
  const buttons = state.links
    .map((l, i) => (l.disabled ? '' : generateSingleButtonHtml(l, i)))
    .filter(Boolean)
    .join('\n    ');
  const script = generateTrackingScript();

  return `${styles}

<div class="rd-lt-root" data-tree-id="${escapeHtml(state.treeId)}">
  ${header}${socials ? `\n  ${socials}` : ''}
  <div class="rd-lt-links">
    ${buttons}
  </div>
</div>

${script}`;
}

/* =========================================================================
   SELETOR DE PÁGINAS, DASHBOARD GERAL EXTERNO & ANALYTICS POR PÁGINA
   ========================================================================= */

function renderTreeSwitcher() {
  const select = document.getElementById('select-active-tree');
  const gTreeFilter = document.getElementById('g-filter-tree');
  const currentFilterVal = gTreeFilter ? gTreeFilter.value || 'ALL' : 'ALL';

  if (select) select.innerHTML = '';
  if (gTreeFilter) gTreeFilter.innerHTML = `<option value="ALL">Todas as Páginas (Consolidado)</option>`;

  Object.values(treesMap).forEach((tree) => {
    const badge = tree.source === 'sheets' ? '☁️ ' : '💻 ';
    if (select) {
      const opt = document.createElement('option');
      opt.value = tree.treeId;
      opt.textContent = `${badge}${tree.treeName} (${tree.treeId})`;
      if (tree.treeId === state.treeId) opt.selected = true;
      select.appendChild(opt);
    }

    if (gTreeFilter) {
      const fOpt = document.createElement('option');
      fOpt.value = tree.treeId;
      fOpt.textContent = `${tree.treeName} (${tree.treeId})`;
      gTreeFilter.appendChild(fOpt);
    }
  });

  if (gTreeFilter && [...gTreeFilter.options].some((o) => o.value === currentFilterVal)) {
    gTreeFilter.value = currentFilterVal;
  }

  document.getElementById('input-tree-id').value = state.treeId;
  document.getElementById('input-tree-name').value = state.treeName;
  const exportBadge = document.getElementById('export-tree-id-badge');
  if (exportBadge) exportBadge.textContent = state.treeId;
  const treeDashLabel = document.getElementById('tree-dash-id-label');
  if (treeDashLabel) treeDashLabel.textContent = state.treeId;
}

function getAllClicksData() {
  return sheetsWebhookUrl && cloudClicksCache.length > 0 ? cloudClicksCache : getLocalClicks();
}

function renderTrendChart(containerEl, clicksList, maxDays = 14) {
  if (!containerEl) return;
  const countsByDay = {};
  const today = new Date();
  const keys = [];
  for (let i = maxDays - 1; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 24 * 3600 * 1000);
    const key = d.toISOString().slice(0, 10);
    keys.push({
      key,
      label: d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
    });
    countsByDay[key] = 0;
  }

  clicksList.forEach((c) => {
    if (!c.timestamp) return;
    const d = new Date(c.timestamp);
    if (Number.isNaN(d.getTime())) return;
    const key = d.toISOString().slice(0, 10);
    if (key in countsByDay) countsByDay[key] += 1;
  });

  const maxVal = Math.max(1, ...Object.values(countsByDay));
  containerEl.innerHTML = keys
    .map((item) => {
      const val = countsByDay[item.key] || 0;
      const hPct = val === 0 ? 4 : Math.max(10, Math.round((val / maxVal) * 100));
      return `
        <div class="trend-col" title="${item.label}: ${val} cliques">
          <span class="trend-val">${val > 0 ? val : ''}</span>
          <div class="trend-bar" style="height: ${hPct}%; opacity: ${val === 0 ? '0.2' : '1'};"></div>
          <span class="trend-day">${item.label}</span>
        </div>
      `;
    })
    .join('');
}

let lastGlobalFilteredRows = [];

function renderGlobalDashboard() {
  const allClicks = getAllClicksData();

  // Popula filtro de UTMs preservando seleção atual
  const utmSelect = document.getElementById('g-filter-utm');
  if (utmSelect) {
    const prevUtm = utmSelect.value || 'ALL';
    const utmSet = new Set(allClicks.map((c) => c.utm_source || '(direto)'));
    utmSelect.innerHTML = `<option value="ALL">Todas as Origens</option>`;
    [...utmSet].sort().forEach((u) => {
      const opt = document.createElement('option');
      opt.value = u;
      opt.textContent = u;
      utmSelect.appendChild(opt);
    });
    if ([...utmSelect.options].some((o) => o.value === prevUtm)) {
      utmSelect.value = prevUtm;
    }
  }

  const treeFilter = (document.getElementById('g-filter-tree')?.value) || 'ALL';
  const daysFilter = (document.getElementById('g-filter-days')?.value) || '7';
  const utmFilter = (document.getElementById('g-filter-utm')?.value) || 'ALL';
  const deviceFilter = (document.getElementById('g-filter-device')?.value) || 'ALL';

  const now = Date.now();
  const maxAgeMs = daysFilter === 'ALL' ? Infinity : Number(daysFilter) * 24 * 3600 * 1000;

  const filtered = allClicks.filter((c) => {
    if (treeFilter !== 'ALL' && c.tree_id !== treeFilter) return false;
    if (utmFilter !== 'ALL' && (c.utm_source || '(direto)') !== utmFilter) return false;
    if (deviceFilter !== 'ALL' && (c.device || 'Desktop') !== deviceFilter) return false;
    if (maxAgeMs !== Infinity && c.timestamp) {
      const t = new Date(c.timestamp).getTime();
      if (!Number.isNaN(t) && now - t > maxAgeMs) return false;
    }
    return true;
  });

  const total = filtered.length;
  const activeDaysSet = new Set(
    filtered
      .map((c) => (c.timestamp ? new Date(c.timestamp).toISOString().slice(0, 10) : null))
      .filter(Boolean)
  );
  const avgPerDay = activeDaysSet.size > 0 ? (total / activeDaysSet.size).toFixed(1) : '0';

  let mobileCount = 0;
  let desktopCount = 0;
  const utmCounts = {};
  const treeCounts = {};
  const buttonStats = {};

  filtered.forEach((c) => {
    const dev = String(c.device || 'Desktop').toLowerCase();
    if (dev.includes('mob')) mobileCount += 1;
    else desktopCount += 1;

    const utm = c.utm_source || '(direto)';
    utmCounts[utm] = (utmCounts[utm] || 0) + 1;

    const tId = c.tree_id || 'padrao';
    if (!treeCounts[tId]) {
      treeCounts[tId] = { id: tId, name: (treesMap[tId] && treesMap[tId].treeName) || c.tree_name || tId, count: 0 };
    }
    treeCounts[tId].count += 1;

    const key = `${tId}::${c.button_id || c.button_label}`;
    const resolved = resolveButtonDisplay(treesMap[tId], c.button_id, c.button_label, c.button_url);
    if (!buttonStats[key]) {
      buttonStats[key] = {
        treeId: tId,
        treeName: treeCounts[tId].name,
        buttonId: c.button_id || '—',
        buttonLabel: resolved.label,
        buttonHint: resolved.hint,
        count: 0,
        lastClick: c.timestamp || '',
        utms: {}
      };
    } else if (isGenericButtonLabel(buttonStats[key].buttonLabel) && !isGenericButtonLabel(resolved.label)) {
      buttonStats[key].buttonLabel = resolved.label;
      buttonStats[key].buttonHint = resolved.hint;
    }
    buttonStats[key].count += 1;
    if (c.timestamp && c.timestamp > buttonStats[key].lastClick) {
      buttonStats[key].lastClick = c.timestamp;
    }
    buttonStats[key].utms[utm] = (buttonStats[key].utms[utm] || 0) + 1;
  });

  const sortedUtms = Object.entries(utmCounts).sort((a, b) => b[1] - a[1]);
  const sortedTrees = Object.values(treeCounts).sort((a, b) => b.count - a.count);
  const sortedButtons = Object.values(buttonStats).sort((a, b) => b.count - a.count);
  lastGlobalFilteredRows = sortedButtons;

  const mobilePct = total > 0 ? Math.round((mobileCount / total) * 100) : 0;
  const desktopPct = total > 0 ? 100 - mobilePct : 0;

  // KPIs
  document.getElementById('g-kpi-total').textContent = String(total);
  document.getElementById('g-kpi-source').textContent =
    sheetsWebhookUrl && cloudClicksCache.length > 0 ? '☁️ Planilha Google ao vivo' : '⚡ Dados locais';
  document.getElementById('g-kpi-avg').textContent = String(avgPerDay);
  document.getElementById('g-kpi-mobile-pct').textContent = `${mobilePct}%`;
  document.getElementById('g-kpi-device-split').textContent = `${mobileCount} Mobile · ${desktopCount} Desktop`;

  if (sortedButtons.length > 0) {
    const share = Math.round((sortedButtons[0].count / Math.max(1, total)) * 100);
    const gTopEl = document.getElementById('g-kpi-top-btn');
    gTopEl.textContent = truncateText(sortedButtons[0].buttonLabel, 46);
    gTopEl.title = sortedButtons[0].buttonLabel;
    document.getElementById('g-kpi-top-btn-share').textContent = `${sortedButtons[0].count} cliques (${share}% do total)`;
  } else {
    document.getElementById('g-kpi-top-btn').textContent = '—';
    document.getElementById('g-kpi-top-btn-share').textContent = '0 cliques';
  }

  if (sortedUtms.length > 0) {
    const utmShare = Math.round((sortedUtms[0][1] / Math.max(1, total)) * 100);
    document.getElementById('g-kpi-top-utm').textContent = sortedUtms[0][0];
    document.getElementById('g-kpi-top-utm-sub').textContent = `${sortedUtms[0][1]} cliques (${utmShare}%)`;
  } else {
    document.getElementById('g-kpi-top-utm').textContent = '—';
    document.getElementById('g-kpi-top-utm-sub').textContent = 'sem dados no período';
  }

  // Insights Automáticos
  const insightsEl = document.getElementById('g-insights-list');
  if (total === 0) {
    insightsEl.innerHTML = `<div class="insight-chip">Nenhum clique encontrado para os filtros selecionados. Tente ampliar o período para <strong>Todo o histórico</strong>.</div>`;
  } else {
    const chips = [];
    if (sortedButtons[0]) {
      const share = Math.round((sortedButtons[0].count / total) * 100);
      chips.push(
        `<div class="insight-chip">🏆 <strong>Destaque de Conversão:</strong> O botão <strong>${escapeHtml(sortedButtons[0].buttonLabel)}</strong> concentra <strong>${share}%</strong> de todos os cliques (${sortedButtons[0].count} de ${total}).</div>`
      );
    }
    chips.push(
      `<div class="insight-chip">📱 <strong>Perfil de Acesso:</strong> <strong>${mobilePct}%</strong> dos cliques vieram de celulares (Mobile). ${mobilePct >= 65 ? 'Priorize títulos curtos e CTAs acima da dobra no celular.' : 'Bom equilíbrio entre acesso Mobile e Desktop.'}</div>`
    );
    if (sortedUtms[0]) {
      const uShare = Math.round((sortedUtms[0][1] / total) * 100);
      chips.push(
        `<div class="insight-chip">📣 <strong>Melhor Origem:</strong> O canal <strong>${escapeHtml(sortedUtms[0][0])}</strong> gerou <strong>${uShare}%</strong> dos cliques registrados neste filtro.</div>`
      );
    }
    insightsEl.innerHTML = chips.join('');
  }

  // Tendência Diária (14 dias)
  renderTrendChart(document.getElementById('g-trend-chart'), filtered, 14);

  // Barra Mobile vs Desktop
  document.getElementById('g-bar-mobile').style.width = `${total > 0 ? mobilePct : 50}%`;
  document.getElementById('g-bar-desktop').style.width = `${total > 0 ? desktopPct : 50}%`;
  document.getElementById('g-leg-mobile').textContent = `📱 Mobile: ${mobilePct}% (${mobileCount})`;
  document.getElementById('g-leg-desktop').textContent = `💻 Desktop: ${desktopPct}% (${desktopCount})`;

  // Barras de Origens (UTMs)
  const utmBarsEl = document.getElementById('g-utm-bars');
  const maxUtm = sortedUtms.length > 0 ? sortedUtms[0][1] : 1;
  utmBarsEl.innerHTML =
    sortedUtms.length === 0
      ? `<div class="form-hint">Sem origens registradas neste filtro.</div>`
      : sortedUtms
          .slice(0, 5)
          .map(([u, count]) => {
            const pct = Math.max(6, Math.round((count / maxUtm) * 100));
            const share = Math.round((count / Math.max(1, total)) * 100);
            return `
              <div class="bar-row">
                <div class="bar-row-meta">
                  <span>${escapeHtml(u)}</span>
                  <span style="color: var(--brand-color);">${count} (${share}%)</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width: ${pct}%;"></div></div>
              </div>
            `;
          })
          .join('');

  // Ranking de Páginas de Links
  const treesBarsEl = document.getElementById('g-trees-bars');
  const maxTree = sortedTrees.length > 0 ? sortedTrees[0].count : 1;
  treesBarsEl.innerHTML =
    sortedTrees.length === 0
      ? `<div class="form-hint">Sem cliques registrados nas páginas.</div>`
      : sortedTrees
          .slice(0, 8)
          .map((item) => {
            const pct = Math.max(6, Math.round((item.count / maxTree) * 100));
            const share = Math.round((item.count / Math.max(1, total)) * 100);
            return `
              <div class="bar-row">
                <div class="bar-row-meta">
                  <span>${escapeHtml(item.name)} <small style="color: var(--text-muted);">(${escapeHtml(item.id)})</small></span>
                  <span style="color: var(--success);">${item.count} (${share}%)</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width: ${pct}%;"></div></div>
              </div>
            `;
          })
          .join('');

  // Top Botões
  const btnsBarsEl = document.getElementById('g-buttons-bars');
  const maxBtn = sortedButtons.length > 0 ? sortedButtons[0].count : 1;
  btnsBarsEl.innerHTML =
    sortedButtons.length === 0
      ? `<div class="form-hint">Nenhum clique encontrado para este filtro.</div>`
      : sortedButtons
          .slice(0, 8)
          .map((item) => {
            const pct = Math.max(6, Math.round((item.count / maxBtn) * 100));
            const share = Math.round((item.count / Math.max(1, total)) * 100);
            return `
              <div class="bar-row">
                <div class="bar-row-meta">
                  <span>${escapeHtml(item.buttonLabel)} <small style="color: var(--text-muted);">[${escapeHtml(item.treeId)}]</small></span>
                  <span style="color: var(--success);">${item.count} (${share}%)</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width: ${pct}%;"></div></div>
              </div>
            `;
          })
          .join('');

  // Tabela Detalhada Global
  const tbody = document.getElementById('g-table-body');
  if (sortedButtons.length === 0) {
    tbody.innerHTML = `<tr><th scope="row">Sem registros</th><td colspan="5">Nenhum clique registrado para os filtros selecionados.</td></tr>`;
  } else {
    tbody.innerHTML = sortedButtons
      .map((item) => {
        const topUtmEntry = Object.entries(item.utms).sort((a, b) => b[1] - a[1])[0];
        const topUtmStr = topUtmEntry ? `${topUtmEntry[0]} (${topUtmEntry[1]})` : '(direto)';
        return `
          <tr>
            <th scope="row">${escapeHtml(item.buttonLabel)}</th>
            <td><code>${escapeHtml(item.treeId)}</code></td>
            <td><code>${escapeHtml(item.buttonId)}</code></td>
            <td>${escapeHtml(topUtmStr)}</td>
            <td>${escapeHtml(formatDateBr(item.lastClick))}</td>
            <td><strong style="color: var(--success);">${item.count}</strong></td>
          </tr>
        `;
      })
      .join('');
  }
}

function exportGlobalDashboardCsv() {
  if (!lastGlobalFilteredRows || lastGlobalFilteredRows.length === 0) {
    alert('Não há dados no filtro atual para exportar.');
    return;
  }
  const header = ['Botao', 'Pagina_Links', 'ID_Botao', 'Principal_UTM', 'Ultimo_Clique', 'Total_Cliques'];
  const rows = lastGlobalFilteredRows.map((item) => {
    const topUtm = Object.entries(item.utms).sort((a, b) => b[1] - a[1])[0]?.[0] || '(direto)';
    return [
      item.buttonLabel,
      item.treeId,
      item.buttonId,
      topUtm,
      formatDateBr(item.lastClick),
      item.count
    ]
      .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
      .join(';');
  });

  const csvContent = '\uFEFF' + [header.join(';'), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `relatorio-cliques-links-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/* =========================================================================
   DASHBOARD INDIVIDUAL DA PÁGINA ABERTA NO EDITOR (ABA 5)
   ========================================================================= */

function renderDashboard() {
  const allClicks = getAllClicksData();
  const daysFilter = (document.getElementById('dash-filter-days')?.value) || 'ALL';
  const currentId = state?.treeId || '';

  const treeDashLabel = document.getElementById('tree-dash-id-label');
  if (treeDashLabel) treeDashLabel.textContent = currentId;

  const now = Date.now();
  const maxAgeMs = daysFilter === 'ALL' ? Infinity : Number(daysFilter) * 24 * 3600 * 1000;

  const filtered = allClicks.filter((c) => {
    if (c.tree_id !== currentId) return false;
    if (maxAgeMs !== Infinity && c.timestamp) {
      const t = new Date(c.timestamp).getTime();
      if (!Number.isNaN(t) && now - t > maxAgeMs) return false;
    }
    return true;
  });

  const total = filtered.length;
  let mobileCount = 0;
  let desktopCount = 0;
  const utmCounts = {};
  const buttonCountsById = {};

  // Inicializa todos os botões configurados na página (usando o texto real do botão!)
  (state.links || []).forEach((l) => {
    const info = resolveButtonDisplay(state, l.id, l.title || l.gtmLabel, l.url);
    buttonCountsById[l.id] = {
      id: l.id,
      label: info.label,
      shortLabel: info.shortLabel,
      hint: info.hint,
      count: 0,
      utms: {}
    };
  });

  filtered.forEach((c) => {
    const dev = String(c.device || 'Desktop').toLowerCase();
    if (dev.includes('mob')) mobileCount += 1;
    else desktopCount += 1;

    const utm = c.utm_source || '(direto)';
    utmCounts[utm] = (utmCounts[utm] || 0) + 1;

    const bKey = c.button_id || c.button_label || 'botao';
    const info = resolveButtonDisplay(state, c.button_id, c.button_label, c.button_url);
    if (!buttonCountsById[bKey]) {
      buttonCountsById[bKey] = {
        id: bKey,
        label: info.label,
        shortLabel: info.shortLabel,
        hint: info.hint,
        count: 0,
        utms: {}
      };
    } else if (!buttonCountsById[bKey].hint && info.hint) {
      buttonCountsById[bKey].hint = info.hint;
    }
    buttonCountsById[bKey].count += 1;
    buttonCountsById[bKey].utms[utm] = (buttonCountsById[bKey].utms[utm] || 0) + 1;
  });

  const sortedUtms = Object.entries(utmCounts).sort((a, b) => b[1] - a[1]);
  const sortedButtons = Object.values(buttonCountsById).sort((a, b) => b.count - a.count);
  const mobilePct = total > 0 ? Math.round((mobileCount / total) * 100) : 0;

  // KPIs Individuais
  document.getElementById('kpi-total-clicks').textContent = String(total);
  document.getElementById('kpi-source-mode').textContent =
    sheetsWebhookUrl && cloudClicksCache.length > 0 ? '☁️ Planilha ao vivo' : '⚡ Dados locais';
  document.getElementById('kpi-tree-mobile').textContent = `${mobilePct}%`;
  document.getElementById('kpi-tree-devices').textContent = `${mobileCount} Mobile · ${desktopCount} Desktop`;
  document.getElementById('kpi-top-utm').textContent = sortedUtms.length > 0 ? sortedUtms[0][0] : '—';

  const topBtn = sortedButtons.find((b) => b.count > 0);
  if (topBtn) {
    const share = Math.round((topBtn.count / Math.max(1, total)) * 100);
    const kpiTopEl = document.getElementById('kpi-top-btn');
    kpiTopEl.textContent = topBtn.shortLabel || topBtn.label;
    kpiTopEl.title = topBtn.label;
    document.getElementById('kpi-top-btn-count').textContent = `${topBtn.count} cliques (${share}%)`;
  } else {
    document.getElementById('kpi-top-btn').textContent = '—';
    document.getElementById('kpi-top-btn-count').textContent = '0 cliques';
  }

  // Insights Individuais desta Página
  const treeInsightsEl = document.getElementById('tree-insights-list');
  if (treeInsightsEl) {
    const zeroClickBtns = sortedButtons.filter((b) => b.count === 0);
    const chips = [];
    if (topBtn) {
      const share = Math.round((topBtn.count / Math.max(1, total)) * 100);
      chips.push(
        `<div class="insight-chip">⭐ <strong>Líder desta página:</strong> <strong>${escapeHtml(topBtn.shortLabel || topBtn.label)}</strong> gera <strong>${share}%</strong> dos cliques daqui.</div>`
      );
    }
    if (zeroClickBtns.length > 0) {
      chips.push(
        `<div class="insight-chip" style="border-left-color: var(--warning);">⚠️ <strong>Oportunidade:</strong> ${zeroClickBtns.length} ${zeroClickBtns.length === 1 ? 'botão ainda não recebeu' : 'botões ainda não receberam'} cliques neste período (${escapeHtml(zeroClickBtns.map((b) => b.shortLabel || b.label).slice(0, 2).join(', '))}).</div>`
      );
    }
    if (chips.length === 0) {
      chips.push(`<div class="insight-chip">Todos os botões desta página estão recebendo cliques! Clique em <strong>🧪 Simular Clique</strong> para testar novos eventos.</div>`);
    }
    treeInsightsEl.innerHTML = chips.join('');
  }

  // Tendência Diária desta Página (10 dias)
  renderTrendChart(document.getElementById('tree-trend-chart'), filtered, 10);

  // Barras de Desempenho de todos os botões desta página
  const barsContainer = document.getElementById('dashboard-bars-container');
  const maxCount = Math.max(1, sortedButtons[0]?.count || 1);
  if (sortedButtons.length === 0) {
    barsContainer.innerHTML = `<div class="form-hint">Adicione botões na Aba 3 para acompanhar o desempenho.</div>`;
  } else {
    barsContainer.innerHTML = sortedButtons
      .map((item) => {
        const pct = item.count === 0 ? 2 : Math.max(6, Math.round((item.count / maxCount) * 100));
        const share = total > 0 ? Math.round((item.count / total) * 100) : 0;
        const topU = Object.entries(item.utms).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
        const metaParts = [];
        if (item.hint) metaParts.push(item.hint);
        if (topU) metaParts.push(topU);
        return `
          <div class="bar-row">
            <div class="bar-row-meta">
              <span title="${escapeHtml(item.label)}"><strong>${escapeHtml(truncateText(item.label, 68))}</strong>${metaParts.length ? ` <small style="color: var(--text-muted); font-weight: 400;">· ${escapeHtml(metaParts.join(' · '))}</small>` : ''}</span>
              <span style="color: ${item.count > 0 ? 'var(--success)' : 'var(--text-muted)'}; white-space: nowrap;">${item.count} cliques (${share}%)</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${pct}%; opacity: ${item.count === 0 ? '0.2' : '1'};"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // Feed dos Últimos 10 Cliques desta Página
  const feedEl = document.getElementById('tree-recent-feed');
  if (feedEl) {
    const recent = [...filtered].reverse().slice(0, 10);
    if (recent.length === 0) {
      feedEl.innerHTML = `<div class="form-hint">Nenhum clique recente registrado nesta página.</div>`;
    } else {
      feedEl.innerHTML = recent
        .map((c) => {
          const info = resolveButtonDisplay(state, c.button_id, c.button_label, c.button_url);
          return `
            <div class="recent-feed-item">
              <span title="${escapeHtml(info.label)}"><strong>${escapeHtml(truncateText(info.label, 52))}</strong> <small style="color: var(--text-muted);">via ${escapeHtml(c.utm_source || '(direto)')}</small></span>
              <span style="color: var(--text-muted);">${escapeHtml(c.device || 'Desktop')} · ${escapeHtml(formatDateBr(c.timestamp))}</span>
            </div>
          `;
        })
        .join('');
    }
  }
}

/* =========================================================================
   SINCRONIZAÇÃO DO FORMULÁRIO E EDITOR DE LINKS
   ========================================================================= */

function syncFormInputsFromState() {
  document.getElementById('brand-layout').value = state.brand.layout;
  const sizeInput = document.getElementById('brand-logo-size');
  sizeInput.value = state.brand.logoSize;
  sizeInput.style.setProperty('--progress', `${((state.brand.logoSize - 56) / (220 - 56)) * 100}%`);
  document.getElementById('label-logo-size').textContent = `${state.brand.logoSize}px`;

  document.getElementById('brand-logo-url').value = state.brand.logoUrl;
  document.getElementById('brand-banner-url').value = state.brand.bannerUrl;
  document.getElementById('brand-alt').value = state.brand.alt;
  document.getElementById('brand-link').value = state.brand.link;
  document.getElementById('brand-title').value = state.brand.title;
  document.getElementById('brand-bio').value = state.brand.bio;

  const layout = state.brand.layout;
  document.getElementById('group-logo-url').style.display =
    layout === 'logo-circle' || layout === 'logo-rounded' || layout === 'banner-and-logo' ? '' : 'none';
  document.getElementById('group-logo-size').style.display =
    layout === 'logo-circle' || layout === 'logo-rounded' || layout === 'banner-and-logo' ? '' : 'none';
  document.getElementById('group-banner-url').style.display =
    layout === 'banner-full' || layout === 'banner-and-logo' ? '' : 'none';

  document.getElementById('design-transparent-bg').checked = state.design.transparentBg;
  document.getElementById('group-bg-color').style.opacity = state.design.transparentBg ? '0.45' : '1';
  document.getElementById('group-bg-opacity').style.opacity = state.design.transparentBg ? '0.45' : '1';

  const bgOp = state.design.bgOpacity !== undefined ? Number(state.design.bgOpacity) : 5;
  const opRange = document.getElementById('design-bg-opacity');
  const opNum = document.getElementById('design-bg-opacity-num');
  if (opRange && opNum) {
    opRange.value = bgOp;
    opRange.style.setProperty('--progress', `${bgOp}%`);
    opNum.value = bgOp;
    document.getElementById('label-bg-opacity').textContent = `${bgOp}%`;
  }

  document.getElementById('design-bg-color').value = state.design.bgColor;
  document.getElementById('design-bg-color-hex').value = state.design.bgColor;
  document.getElementById('design-text-color').value = state.design.textColor;
  document.getElementById('design-text-color-hex').value = state.design.textColor;
  document.getElementById('design-btn-bg').value = state.design.btnBg;
  document.getElementById('design-btn-bg-hex').value = state.design.btnBg;
  document.getElementById('design-btn-text').value = state.design.btnText;
  document.getElementById('design-btn-text-hex').value = state.design.btnText;
  document.getElementById('design-btn-border').value = state.design.btnBorder;
  document.getElementById('design-btn-border-hex').value = state.design.btnBorder;
  document.getElementById('design-btn-radius').value = state.design.btnRadius;
  document.getElementById('design-max-width').value = state.design.maxWidth;
  document.getElementById('design-icon-size').value = state.design.iconSize;

  const arrowEl = document.getElementById('design-btn-arrow');
  if (arrowEl) arrowEl.value = state.design.btnArrow || 'arrow-right';
  const shadowStyleEl = document.getElementById('design-btn-shadow-style');
  const shadowColorEl = document.getElementById('design-btn-shadow-color');
  const shadowColorHexEl = document.getElementById('design-btn-shadow-color-hex');
  const shadowColorGroup = document.getElementById('group-btn-shadow-color');
  const currentShadowStyle = state.design.btnShadowStyle || 'hover';
  const currentShadowColor = state.design.btnShadowColor || '#000000';
  if (shadowStyleEl) shadowStyleEl.value = currentShadowStyle;
  if (shadowColorEl) shadowColorEl.value = currentShadowColor;
  if (shadowColorHexEl) shadowColorHexEl.value = currentShadowColor;
  if (shadowColorGroup) shadowColorGroup.style.opacity = currentShadowStyle === 'none' ? '0.45' : '1';

  // Sincroniza Aba 2: Redes Sociais
  const sb = ensureSocialBar(state);
  const socialEnabledEl = document.getElementById('social-enabled');
  const socialColorEl = document.getElementById('social-color');
  const socialColorHexEl = document.getElementById('social-color-hex');
  const socialSizeEl = document.getElementById('social-size');
  const socialSizeLabelEl = document.getElementById('label-social-size');
  if (socialEnabledEl) socialEnabledEl.checked = Boolean(sb.enabled);
  if (socialColorEl) socialColorEl.value = sb.color || '#ffffff';
  if (socialColorHexEl) socialColorHexEl.value = sb.color || '#ffffff';
  if (socialSizeEl) {
    socialSizeEl.value = sb.size || 26;
    socialSizeEl.style.setProperty('--progress', `${(((sb.size || 26) - 18) / (42 - 18)) * 100}%`);
  }
  if (socialSizeLabelEl) socialSizeLabelEl.textContent = `${sb.size || 26}px`;

  document.getElementById('input-sheets-url').value = sheetsWebhookUrl;
}

function renderSocialEditor() {
  const container = document.getElementById('social-editor-container');
  if (!container) return;
  const sb = ensureSocialBar(state);
  container.innerHTML = '';

  if (sb.items.length === 0) {
    container.innerHTML = `<div class="info-callout">Nenhuma rede social adicionada ainda. Use os <strong>Atalhos rápidos</strong> acima (Facebook, Instagram, YouTube, WhatsApp, TikTok...) ou clique em <strong>+ Adicionar Rede</strong>.</div>`;
    return;
  }

  sb.items.forEach((item, idx) => {
    const net = SOCIAL_MONO_ICONS[item.network] || SOCIAL_MONO_ICONS.instagram;
    const optionsHtml = Object.entries(SOCIAL_MONO_ICONS)
      .map(([key, info]) => `<option value="${key}" ${item.network === key ? 'selected' : ''}>${info.label}</option>`)
      .join('');

    const row = document.createElement('div');
    row.className = 'social-editor-row';
    row.innerHTML = `
      <div class="social-preview-glyph" style="color: ${escapeHtml(sb.color)};" title="${escapeHtml(net.label)}">
        ${net.svg}
      </div>
      <select data-social-field="network" data-social-idx="${idx}" aria-label="Rede social ${idx + 1}">
        ${optionsHtml}
      </select>
      <input type="url" data-social-field="url" data-social-idx="${idx}" value="${escapeHtml(item.url || '')}" placeholder="${escapeHtml(net.placeholder)}" aria-label="URL da rede social ${idx + 1}" />
      <div class="social-editor-controls">
        <button type="button" class="icon-btn" data-social-up="${idx}" title="Mover para esquerda/cima" ${idx === 0 ? 'disabled' : ''}>↑</button>
        <button type="button" class="icon-btn" data-social-down="${idx}" title="Mover para direita/baixo" ${idx === sb.items.length - 1 ? 'disabled' : ''}>↓</button>
        <button type="button" class="icon-btn" data-social-del="${idx}" title="Remover rede" style="color:#fca5a5;">✕</button>
      </div>
    `;
    container.appendChild(row);
  });
}

function renderLinksEditor() {
  const container = document.getElementById('links-editor-container');
  container.innerHTML = '';

  if (state.links.length === 0) {
    container.innerHTML = `<div class="info-callout">Nenhum link adicionado ainda. Clique em <strong>+ Adicionar Link</strong> acima para criar o primeiro botão.</div>`;
    return;
  }

  state.links.forEach((link, idx) => {
    const isPaused = Boolean(link.disabled);
    const card = document.createElement('div');
    card.className = `link-editor-card${isPaused ? ' is-paused' : ''}`;

    const buildGroupOptions = (groupName) =>
      Object.entries(SVG_ICONS)
        .filter(([, item]) => item.group === groupName)
        .map(([key, item]) => `<option value="${key}" ${link.iconType === key ? 'selected' : ''}>${item.label}</option>`)
        .join('');

    const iconOptionsHtml = `
      <optgroup label="Personalizado">
        ${buildGroupOptions('custom')}
      </optgroup>
      <optgroup label="Redes Sociais (15 Oficiais)">
        ${buildGroupOptions('social')}
      </optgroup>
      <optgroup label="Marketing, Educação &amp; Conversão">
        ${buildGroupOptions('marketing')}
      </optgroup>
    `;

    card.innerHTML = `
      <div class="link-card-header" data-toggle-idx="${idx}">
        <div class="link-card-title">
          <span>#${idx + 1}</span>
          <span class="truncate">${escapeHtml(link.title || 'Link sem título')}</span>
          ${isPaused ? '<span class="paused-pill" title="Este botão está desativado e não aparece na página">Pausado</span>' : ''}
          <span class="gtm-pill" title="Evento GTM">${escapeHtml(link.gtmEvent || 'rd_linktree_click')}</span>
        </div>
        <div class="link-card-controls">
          <button type="button" class="link-status-toggle ${isPaused ? 'off' : 'on'}" data-toggle-active="${idx}" title="${isPaused ? 'Clique para reativar este botão' : 'Clique para desativar temporariamente (ocultar sem apagar)'}" aria-pressed="${!isPaused}">
            ${isPaused ? '○ Pausado' : '● Ativo'}
          </button>
          <button type="button" class="icon-btn" data-move-up="${idx}" title="Mover para cima" aria-label="Mover link ${idx + 1} para cima" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="icon-btn" data-move-down="${idx}" title="Mover para baixo" aria-label="Mover link ${idx + 1} para baixo" ${idx === state.links.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="icon-btn" data-duplicate="${idx}" title="Duplicar este link" aria-label="Duplicar link ${idx + 1}">⧉</button>
          <button type="button" class="icon-btn" data-delete="${idx}" title="Excluir link" aria-label="Excluir link ${idx + 1}" style="color:#fca5a5;">✕</button>
          <button type="button" class="icon-btn" data-toggle-btn="${idx}" aria-label="Expandir ou recolher configurações do link">${link.collapsed ? '▼' : '▲'}</button>
        </div>
      </div>

      <div class="link-card-body ${link.collapsed ? 'collapsed' : ''}">
        <div class="form-grid">
          <div class="form-group">
            <label>Texto Principal do Botão</label>
            <input type="text" data-field="title" data-idx="${idx}" value="${escapeHtml(link.title)}" placeholder="Ex: Falar no WhatsApp" />
          </div>

          <div class="form-group">
            <label>Subtítulo Opcional (abaixo do texto)</label>
            <input type="text" data-field="subtitle" data-idx="${idx}" value="${escapeHtml(link.subtitle)}" placeholder="Ex: Resposta imediata" />
          </div>

          <div class="form-group">
            <label>URL de Destino (ou #ancora do RD)</label>
            <input type="text" data-field="url" data-idx="${idx}" value="${escapeHtml(link.url)}" placeholder="https://... ou #rd-section-form" />
          </div>

          <div class="form-group">
            <label>Abertura do Link</label>
            <select data-field="target" data-idx="${idx}">
              <option value="_blank" ${link.target === '_blank' ? 'selected' : ''}>Nova aba (_blank)</option>
              <option value="_self" ${link.target === '_self' ? 'selected' : ''}>Mesma aba (_self / Âncora RD)</option>
            </select>
          </div>

          <div class="form-group">
            <label>Ícone ou Imagem no Botão</label>
            <select data-field="iconType" data-idx="${idx}">
              ${iconOptionsHtml}
            </select>
          </div>

          <div class="form-group" style="${link.iconType === 'custom_image' ? '' : 'display:none;'}" id="custom-img-group-${idx}">
            <label>URL ou Upload da Imagem do Botão (Cloudinary CDN)</label>
            <div class="upload-inline">
              <input type="text" data-field="customImageUrl" data-idx="${idx}" value="${escapeHtml(link.customImageUrl)}" placeholder="https://res.cloudinary.com/..." />
              <label class="btn btn-secondary btn-sm file-upload-label">
                <span class="upload-btn-text">☁️ Upload Cloudinary</span>
                <input type="file" data-upload-link-img="${idx}" accept="image/*" hidden />
              </label>
            </div>
          </div>

          <div class="form-group full">
            <label class="checkbox-row checkbox-label">
              <input type="checkbox" class="visually-hidden" data-field="highlight" data-idx="${idx}" ${link.highlight ? 'checked' : ''} />
              <span>Destacar este botão com borda luminosa (Ideal para o CTA principal)</span>
            </label>
          </div>
        </div>

        <div class="gtm-subbox">
          <div class="gtm-subbox-title">
            <span>🏷️ Tags do GTM, Dashboard Sheets &amp; Botão Nativo RD</span>
            <span style="font-weight:400; font-size:0.74rem; color:#94a3b8;">Rastreamento automático</span>
          </div>
          <div class="form-grid">
            <div class="form-group">
              <label>ID HTML do Botão (Click ID)</label>
              <input type="text" data-field="id" data-idx="${idx}" value="${escapeHtml(link.id)}" placeholder="rd-btn-whatsapp" />
            </div>

            <div class="form-group">
              <label>Nome do Evento GTM (dataLayer)</label>
              <input type="text" data-field="gtmEvent" data-idx="${idx}" value="${escapeHtml(link.gtmEvent)}" placeholder="click_links_whatsapp" />
            </div>

            <div class="form-group">
              <label>Rótulo no Dashboard / GTM</label>
              <input type="text" data-field="gtmLabel" data-idx="${idx}" value="${escapeHtml(link.gtmLabel)}" placeholder="WhatsApp Comercial" />
            </div>

            <div class="form-group">
              <label title="Se você tiver um botão nativo do RD na LP (ex: #rd-button-joq3m2w0) que abre um Pop-up do RD, informe o seletor aqui">
                Acionar Botão/Popup Nativo do RD (Opcional)
              </label>
              <input type="text" data-field="rdNativeSelector" data-idx="${idx}" value="${escapeHtml(link.rdNativeSelector || '')}" placeholder="Ex: #rd-button-joq3m2w0" />
            </div>
          </div>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function renderModularExportSnippets() {
  const container = document.getElementById('modular-codes-container');
  const baseStylesAndScript = `${generateStylesBlock()}\n${generateTrackingScript()}`;
  const socialsMarkup = generateSocialBarHtml();
  const headerComponentCode = `<div class="rd-lt-root" style="margin-bottom: 12px;">\n  ${generateHeaderHtml()}${socialsMarkup ? `\n  ${socialsMarkup}` : ''}\n</div>`;

  let html = `
    <div class="modular-snippet-card">
      <h4>
        <span>Passo 1: Estilos + Script GTM/Sheets (Cole no 1º Componente HTML ou em Edição Avançada)</span>
      </h4>
      <div class="copyable">
        <span class="copy">
          <button type="button" class="copy-button" command="--copy" commandfor="code-mod-base" aria-label="Copiar estilos e script GTM">
            <span class="icon-copy" aria-hidden="true">📋</span>
            <span class="icon-check" aria-hidden="true">✓</span>
            <span>Copiar Base CSS + Script</span>
          </button>
          <span class="tip" role="status"></span>
        </span>
        <pre><code id="code-mod-base">${escapeHtml(baseStylesAndScript)}</code></pre>
      </div>
    </div>

    <div class="modular-snippet-card">
      <h4>
        <span>Componente HTML — Marca / Topo + Bio</span>
      </h4>
      <div class="copyable">
        <span class="copy">
          <button type="button" class="copy-button" command="--copy" commandfor="code-mod-header" aria-label="Copiar código do topo e marca">
            <span class="icon-copy" aria-hidden="true">📋</span>
            <span class="icon-check" aria-hidden="true">✓</span>
            <span>Copiar Topo</span>
          </button>
          <span class="tip" role="status"></span>
        </span>
        <pre><code id="code-mod-header">${escapeHtml(headerComponentCode)}</code></pre>
      </div>
    </div>
  `;

  state.links.forEach((link, idx) => {
    if (link.disabled) return;
    const snippetId = `code-mod-link-${idx}`;
    const btnWrapperCode = `<div class="rd-lt-root" style="padding-top: 6px; padding-bottom: 6px; background: transparent; box-shadow: none;">\n  ${generateSingleButtonHtml(link, idx)}\n</div>`;

    html += `
      <div class="modular-snippet-card">
        <h4>
          <span>Componente HTML Individual — Botão #${idx + 1}: ${escapeHtml(link.title || 'Sem título')}</span>
        </h4>
        <div class="copyable">
          <span class="copy">
            <button type="button" class="copy-button" command="--copy" commandfor="${snippetId}" aria-label="Copiar código do botão ${idx + 1}">
              <span class="icon-copy" aria-hidden="true">📋</span>
              <span class="icon-check" aria-hidden="true">✓</span>
              <span>Copiar Botão #${idx + 1}</span>
            </button>
            <span class="tip" role="status"></span>
          </span>
          <pre><code id="${snippetId}">${escapeHtml(btnWrapperCode)}</code></pre>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function generateAutoEmbedCode() {
  const safeId = escapeHtml(state.treeId || 'institucional-principal');
  return `<div data-rd-links="${safeId}"></div>\n<script src="https://linktree-rd.vercel.app/embed.js" async></script>`;
}

function updatePreviewAndExport() {
  saveAllTreesLocally();
  const fullCode = generateFullSingleComponentCode();

  const previewMount = document.getElementById('live-preview-mount');
  const buttonsHtml = state.links
    .map((l, i) => (l.disabled ? '' : generateSingleButtonHtml(l, i)))
    .filter(Boolean)
    .join('\n');
  previewMount.innerHTML = `
    ${generateStylesBlock()}
    <div class="rd-lt-root">
      ${generateHeaderHtml()}
      ${generateSocialBarHtml()}
      <div class="rd-lt-links">
        ${buttonsHtml}
      </div>
    </div>
  `;

  const autoEmbedEl = document.getElementById('code-auto-embed');
  if (autoEmbedEl) autoEmbedEl.textContent = generateAutoEmbedCode();

  document.getElementById('code-single-component').textContent = fullCode;
  renderModularExportSnippets();
}

/* =========================================================================
   COPY BUTTON LOGIC (Per modern-web-guidance `copy-button`)
   ========================================================================= */

const copyTimers = new WeakMap();
let lastCopyMessage = '';

function legacyCopy(text) {
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
  }
}

function reportCopyStatus(button, ok) {
  const tip = button.nextElementSibling;
  if (!tip) return;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');
  let message = ok ? 'Copiado!' : 'Falha ao copiar';
  if (message === lastCopyMessage) message += '\u00A0';
  lastCopyMessage = message;
  tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => {
    tip.textContent = message;
  });
  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      tip.textContent = '';
    }, 2000)
  );
}

async function copyFromTarget(button, target) {
  const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
  if (!text) return;
  try {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      if (!legacyCopy(text)) throw new Error('Copy failed');
    }
    reportCopyStatus(button, true);
  } catch {
    reportCopyStatus(button, false);
  }
}

if ('CommandEvent' in window) {
  document.addEventListener(
    'command',
    (event) => {
      if (event.command && event.command.startsWith('--copy')) {
        copyFromTarget(event.source, event.target);
      }
    },
    true
  );
} else {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('button[command^="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute('commandfor'));
    if (target) copyFromTarget(button, target);
  });
}

/* =========================================================================
   EVENT LISTENERS DA APLICAÇÃO
   ========================================================================= */

function initEvents() {
  // Navegação por Abas
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetTab = document.getElementById(btn.dataset.tab);
      if (targetTab) targetTab.classList.add('active');

      if (btn.dataset.tab === 'tab-dashboard') {
        renderDashboard();
      }
    });
  });

  document.getElementById('btn-go-code').addEventListener('click', () => {
    if (currentView === 'home') {
      openTreeInEditor(activeTreeId || Object.keys(treesMap)[0], 'tab-export');
    } else {
      const exportTabBtn = document.querySelector('.tab-btn[data-tab="tab-export"]');
      if (exportTabBtn) exportTabBtn.click();
    }
  });

  // Navegação Página Inicial <-> Editor
  document.getElementById('btn-go-home').addEventListener('click', showHomeView);
  const brandHomeEl = document.getElementById('brand-logo-home');
  if (brandHomeEl) {
    brandHomeEl.addEventListener('click', showHomeView);
    brandHomeEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showHomeView();
      }
    });
  }
  document.getElementById('btn-back-home').addEventListener('click', showHomeView);
  document.getElementById('btn-go-global-dash').addEventListener('click', showGlobalDashboardView);
  document.getElementById('btn-home-new-tree').addEventListener('click', createNewTree);
  document.getElementById('btn-home-dashboard').addEventListener('click', showGlobalDashboardView);

  document.getElementById('home-search-input').addEventListener('input', renderHomeView);

  document.getElementById('home-cards-grid').addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-home-edit]');
    if (editBtn) {
      openTreeInEditor(editBtn.dataset.homeEdit, 'tab-brand');
      return;
    }
    const codeBtn = e.target.closest('[data-home-code]');
    if (codeBtn) {
      openTreeInEditor(codeBtn.dataset.homeCode, 'tab-export');
      return;
    }
    const dupBtn = e.target.closest('[data-home-dup]');
    if (dupBtn) {
      duplicateTreeById(dupBtn.dataset.homeDup);
      return;
    }
    const delBtn = e.target.closest('[data-home-del]');
    if (delBtn) {
      deleteTreeById(delBtn.dataset.homeDel);
      return;
    }
    if (e.target.closest('[data-home-create]')) {
      createNewTree();
    }
  });

  document.getElementById('btn-delete-current-tree').addEventListener('click', () => {
    if (state && state.treeId) {
      deleteTreeById(state.treeId);
    }
  });

  // Gerenciador Multi-Links (Topo do Editor)
  document.getElementById('select-active-tree').addEventListener('change', (e) => {
    const selectedId = e.target.value;
    if (treesMap[selectedId]) {
      activeTreeId = selectedId;
      state = treesMap[selectedId];
      renderTreeSwitcher();
      syncFormInputsFromState();
      renderSocialEditor();
      renderLinksEditor();
      updatePreviewAndExport();
      renderDashboard();
    }
  });

  const newTreeBtn = document.getElementById('btn-new-tree');
  if (newTreeBtn) newTreeBtn.addEventListener('click', createNewTree);

  document.getElementById('input-tree-id').addEventListener('change', (e) => {
    const cleanId = slugify(e.target.value) || state.treeId;
    const oldId = state.treeId;
    if (cleanId !== oldId) {
      delete treesMap[oldId];
      state.treeId = cleanId;
      activeTreeId = cleanId;
      treesMap[cleanId] = state;
      renderTreeSwitcher();
      updatePreviewAndExport();
    }
  });

  document.getElementById('input-tree-name').addEventListener('input', (e) => {
    state.treeName = e.target.value;
    renderTreeSwitcher();
    updatePreviewAndExport();
  });

  document.getElementById('btn-save-cloud').addEventListener('click', () => {
    saveCurrentTreeToSheets();
  });

  // Dashboard Geral Externo & Dashboard Individual
  document.getElementById('btn-connect-sheets').addEventListener('click', () => {
    syncWithGoogleSheets(true);
  });

  document.getElementById('btn-refresh-dashboard').addEventListener('click', () => {
    syncWithGoogleSheets(false);
  });

  document.getElementById('btn-refresh-global-dash').addEventListener('click', () => {
    syncWithGoogleSheets(false);
  });

  document.getElementById('btn-export-csv').addEventListener('click', exportGlobalDashboardCsv);

  ['g-filter-tree', 'g-filter-days', 'g-filter-utm', 'g-filter-device'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', renderGlobalDashboard);
  });

  document.getElementById('dash-filter-days').addEventListener('change', renderDashboard);

  document.getElementById('btn-test-click-cloud').addEventListener('click', async () => {
    const firstBtn = state.links[0] || { id: 'rd-btn-teste', gtmLabel: 'Botão Teste', gtmEvent: 'click_teste', url: '#' };
    const sampleClick = {
      action: 'click',
      timestamp: new Date().toISOString(),
      tree_id: state.treeId,
      tree_name: state.treeName,
      button_id: firstBtn.id,
      button_label: firstBtn.gtmLabel || firstBtn.title || 'Botão Teste',
      gtm_event: firstBtn.gtmEvent || 'rd_linktree_click',
      button_url: firstBtn.url || '#',
      page_url: window.location.href,
      utm_source: 'teste-painel',
      utm_medium: 'dashboard',
      utm_campaign: state.treeId,
      device: 'Desktop'
    };

    recordLocalClick(sampleClick);
    cloudClicksCache.push(sampleClick);
    renderDashboard();

    if (sheetsWebhookUrl) {
      try {
        await fetch(sheetsWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(sampleClick)
        });
        syncWithGoogleSheets(false);
      } catch {}
    }
  });

  // Eventos da Aba 1 (Marca e Topo)
  document.getElementById('brand-layout').addEventListener('change', (e) => {
    state.brand.layout = e.target.value;
    syncFormInputsFromState();
    updatePreviewAndExport();
  });

  document.getElementById('brand-logo-size').addEventListener('input', (e) => {
    const val = Number(e.target.value);
    state.brand.logoSize = val;
    e.target.style.setProperty('--progress', `${((val - 56) / (220 - 56)) * 100}%`);
    document.getElementById('label-logo-size').textContent = `${val}px`;
    updatePreviewAndExport();
  });

  ['logoUrl', 'bannerUrl', 'alt', 'link', 'title', 'bio'].forEach((key) => {
    const mapId = {
      logoUrl: 'brand-logo-url',
      bannerUrl: 'brand-banner-url',
      alt: 'brand-alt',
      link: 'brand-link',
      title: 'brand-title',
      bio: 'brand-bio'
    }[key];

    document.getElementById(mapId).addEventListener('input', (e) => {
      state.brand[key] = e.target.value;
      updatePreviewAndExport();
    });
  });

  async function uploadToCloudinary(fileOrDataUrl, labelEl) {
    const spanEl = labelEl ? labelEl.querySelector('.upload-btn-text') : null;
    const originalLabel = spanEl ? spanEl.textContent : '☁️ Upload Cloudinary';
    if (spanEl) spanEl.textContent = '⏳ Subindo...';

    try {
      const formData = new FormData();
      formData.append('file', fileOrDataUrl);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (!res.ok || !data.secure_url) {
        throw new Error(data.error?.message || 'Erro no upload Cloudinary');
      }

      const optimizedUrl = data.secure_url.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
      if (spanEl) {
        spanEl.textContent = '✓ Enviado!';
        setTimeout(() => {
          spanEl.textContent = originalLabel;
        }, 2500);
      }
      return optimizedUrl;
    } catch (err) {
      if (spanEl) spanEl.textContent = originalLabel;
      alert('Falha ao enviar imagem para o Cloudinary: ' + err.message);
      return null;
    }
  }

  // Converte automaticamente qualquer imagem antiga em Base64 (data:image/...) salva localmente para link do Cloudinary
  async function autoMigrateBase64ImagesToCloudinary() {
    let changed = false;
    if (state.brand.logoUrl && state.brand.logoUrl.startsWith('data:image/')) {
      const url = await uploadToCloudinary(state.brand.logoUrl, null);
      if (url) {
        state.brand.logoUrl = url;
        changed = true;
      }
    }
    if (state.brand.bannerUrl && state.brand.bannerUrl.startsWith('data:image/')) {
      const url = await uploadToCloudinary(state.brand.bannerUrl, null);
      if (url) {
        state.brand.bannerUrl = url;
        changed = true;
      }
    }
    for (let i = 0; i < state.links.length; i++) {
      const l = state.links[i];
      if (l.customImageUrl && l.customImageUrl.startsWith('data:image/')) {
        const url = await uploadToCloudinary(l.customImageUrl, null);
        if (url) {
          l.customImageUrl = url;
          changed = true;
        }
      }
    }
    if (changed) {
      syncFormInputsFromState();
      renderLinksEditor();
      updatePreviewAndExport();
    }
  }
  autoMigrateBase64ImagesToCloudinary();

  function handleImageUpload(fileInput, callback) {
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const labelEl = fileInput.closest('label');
      const uploadedUrl = await uploadToCloudinary(file, labelEl);
      fileInput.value = '';
      if (uploadedUrl) {
        callback(uploadedUrl);
      }
    });
  }

  handleImageUpload(document.getElementById('upload-logo-file'), (cloudUrl) => {
    state.brand.logoUrl = cloudUrl;
    document.getElementById('brand-logo-url').value = cloudUrl;
    updatePreviewAndExport();
  });

  handleImageUpload(document.getElementById('upload-banner-file'), (cloudUrl) => {
    state.brand.bannerUrl = cloudUrl;
    document.getElementById('brand-banner-url').value = cloudUrl;
    updatePreviewAndExport();
  });

  // Eventos da Aba 2 (Barra de Redes Sociais Monocromáticas)
  const addSocialItem = (networkKey = 'instagram') => {
    const sb = ensureSocialBar(state);
    sb.enabled = true;
    const enabledCheck = document.getElementById('social-enabled');
    if (enabledCheck) enabledCheck.checked = true;
    sb.items.push({
      id: `rd-social-${networkKey}-${Date.now().toString().slice(-4)}`,
      network: networkKey,
      url: ''
    });
    renderSocialEditor();
    updatePreviewAndExport();
  };

  const btnAddSocial = document.getElementById('btn-add-social');
  if (btnAddSocial) {
    btnAddSocial.addEventListener('click', () => addSocialItem('instagram'));
  }

  const quickSocialWrap = document.getElementById('social-quick-add');
  if (quickSocialWrap) {
    quickSocialWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-social]');
      if (!btn) return;
      addSocialItem(btn.dataset.quickSocial);
    });
  }

  const socialEnabledInput = document.getElementById('social-enabled');
  if (socialEnabledInput) {
    socialEnabledInput.addEventListener('change', (e) => {
      ensureSocialBar(state).enabled = e.target.checked;
      updatePreviewAndExport();
    });
  }

  const socialColorPicker = document.getElementById('social-color');
  const socialColorHex = document.getElementById('social-color-hex');
  const applySocialColor = (hexVal) => {
    ensureSocialBar(state).color = hexVal;
    if (socialColorPicker) socialColorPicker.value = hexVal;
    if (socialColorHex) socialColorHex.value = hexVal;
    renderSocialEditor();
    updatePreviewAndExport();
  };

  if (socialColorPicker) {
    socialColorPicker.addEventListener('input', (e) => applySocialColor(e.target.value));
  }
  if (socialColorHex) {
    socialColorHex.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(val)) applySocialColor(val);
    });
  }
  document.querySelectorAll('[data-social-color]').forEach((btn) => {
    btn.addEventListener('click', () => applySocialColor(btn.dataset.socialColor));
  });

  const socialSizeRange = document.getElementById('social-size');
  if (socialSizeRange) {
    socialSizeRange.addEventListener('input', (e) => {
      const val = Number(e.target.value) || 26;
      ensureSocialBar(state).size = val;
      e.target.style.setProperty('--progress', `${((val - 18) / (42 - 18)) * 100}%`);
      const lbl = document.getElementById('label-social-size');
      if (lbl) lbl.textContent = `${val}px`;
      updatePreviewAndExport();
    });
  }

  const socialEditorContainer = document.getElementById('social-editor-container');
  if (socialEditorContainer) {
    socialEditorContainer.addEventListener('input', (e) => {
      const field = e.target.dataset.socialField;
      const idx = Number(e.target.dataset.socialIdx);
      const sb = ensureSocialBar(state);
      if (!field || Number.isNaN(idx) || !sb.items[idx]) return;
      sb.items[idx][field] = e.target.value;
      if (field === 'network') {
        sb.items[idx].id = `rd-social-${e.target.value}-${idx + 1}`;
        renderSocialEditor();
      }
      updatePreviewAndExport();
    });

    socialEditorContainer.addEventListener('click', (e) => {
      const sb = ensureSocialBar(state);
      const upBtn = e.target.closest('[data-social-up]');
      if (upBtn) {
        const idx = Number(upBtn.dataset.socialUp);
        if (idx > 0) {
          const tmp = sb.items[idx - 1];
          sb.items[idx - 1] = sb.items[idx];
          sb.items[idx] = tmp;
          renderSocialEditor();
          updatePreviewAndExport();
        }
        return;
      }
      const downBtn = e.target.closest('[data-social-down]');
      if (downBtn) {
        const idx = Number(downBtn.dataset.socialDown);
        if (idx < sb.items.length - 1) {
          const tmp = sb.items[idx + 1];
          sb.items[idx + 1] = sb.items[idx];
          sb.items[idx] = tmp;
          renderSocialEditor();
          updatePreviewAndExport();
        }
        return;
      }
      const delBtn = e.target.closest('[data-social-del]');
      if (delBtn) {
        const idx = Number(delBtn.dataset.socialDel);
        sb.items.splice(idx, 1);
        renderSocialEditor();
        updatePreviewAndExport();
      }
    });
  }

  // Eventos da Aba 3 (Links & GTM)
  document.getElementById('btn-add-link').addEventListener('click', () => {
    const nextNum = state.links.length + 1;
    state.links.push({
      id: `rd-btn-link-${nextNum}`,
      title: `Novo Canal de Atendimento #${nextNum}`,
      subtitle: 'Clique para acessar',
      url: 'https://',
      target: '_blank',
      iconType: 'globe',
      customImageUrl: '',
      highlight: false,
      gtmEvent: `click_links_item_${nextNum}`,
      gtmCategory: 'Links RD',
      gtmLabel: '',
      rdNativeSelector: '',
      collapsed: false
    });
    renderLinksEditor();
    updatePreviewAndExport();
  });

  const linksContainer = document.getElementById('links-editor-container');

  linksContainer.addEventListener('input', (e) => {
    const field = e.target.dataset.field;
    const idx = Number(e.target.dataset.idx);
    if (!field || Number.isNaN(idx) || !state.links[idx]) return;

    const prevTitle = state.links[idx].title;
    if (e.target.type === 'checkbox') {
      state.links[idx][field] = e.target.checked;
    } else {
      state.links[idx][field] = e.target.value;
    }

    if (field === 'title') {
      const currentLabel = String(state.links[idx].gtmLabel || '').trim();
      if (!currentLabel || isGenericButtonLabel(currentLabel) || currentLabel === String(prevTitle || '').trim()) {
        state.links[idx].gtmLabel = e.target.value.trim();
        const cardForLabel = e.target.closest('.link-editor-card');
        const gtmLabelInput = cardForLabel && cardForLabel.querySelector(`input[data-field="gtmLabel"][data-idx="${idx}"]`);
        if (gtmLabelInput) gtmLabelInput.value = state.links[idx].gtmLabel;
      }
    }

    if (field === 'iconType') {
      const customImgGroup = document.getElementById(`custom-img-group-${idx}`);
      if (customImgGroup) {
        customImgGroup.style.display = e.target.value === 'custom_image' ? '' : 'none';
      }
    }

    const card = e.target.closest('.link-editor-card');
    if (card) {
      if (field === 'title') {
        const titleSpan = card.querySelector('.link-card-title .truncate');
        if (titleSpan) titleSpan.textContent = e.target.value || 'Link sem título';
      }
      if (field === 'gtmEvent') {
        const pill = card.querySelector('.gtm-pill');
        if (pill) pill.textContent = e.target.value || 'rd_linktree_click';
      }
    }

    updatePreviewAndExport();
  });

  linksContainer.addEventListener('change', async (e) => {
    if (e.target.dataset.uploadLinkImg !== undefined) {
      const idx = Number(e.target.dataset.uploadLinkImg);
      const file = e.target.files && e.target.files[0];
      if (!file || !state.links[idx]) return;
      const labelEl = e.target.closest('label');
      const uploadedUrl = await uploadToCloudinary(file, labelEl);
      e.target.value = '';
      if (uploadedUrl) {
        state.links[idx].customImageUrl = uploadedUrl;
        const urlInput = linksContainer.querySelector(`input[data-field="customImageUrl"][data-idx="${idx}"]`);
        if (urlInput) urlInput.value = uploadedUrl;
        updatePreviewAndExport();
      }
    }
  });

  linksContainer.addEventListener('click', (e) => {
    const toggleActiveBtn = e.target.closest('[data-toggle-active]');
    if (toggleActiveBtn) {
      e.stopPropagation();
      const idx = Number(toggleActiveBtn.dataset.toggleActive);
      if (state.links[idx]) {
        state.links[idx].disabled = !state.links[idx].disabled;
        renderLinksEditor();
        updatePreviewAndExport();
      }
      return;
    }

    const upBtn = e.target.closest('[data-move-up]');
    if (upBtn) {
      e.stopPropagation();
      const idx = Number(upBtn.dataset.moveUp);
      if (idx > 0) {
        const temp = state.links[idx - 1];
        state.links[idx - 1] = state.links[idx];
        state.links[idx] = temp;
        renderLinksEditor();
        updatePreviewAndExport();
      }
      return;
    }

    const downBtn = e.target.closest('[data-move-down]');
    if (downBtn) {
      e.stopPropagation();
      const idx = Number(downBtn.dataset.moveDown);
      if (idx < state.links.length - 1) {
        const temp = state.links[idx + 1];
        state.links[idx + 1] = state.links[idx];
        state.links[idx] = temp;
        renderLinksEditor();
        updatePreviewAndExport();
      }
      return;
    }

    const dupBtn = e.target.closest('[data-duplicate]');
    if (dupBtn) {
      e.stopPropagation();
      const idx = Number(dupBtn.dataset.duplicate);
      const clone = JSON.parse(JSON.stringify(state.links[idx]));
      clone.id = `${clone.id}-copia`;
      clone.title = `${clone.title} (Cópia)`;
      clone.collapsed = false;
      state.links.splice(idx + 1, 0, clone);
      renderLinksEditor();
      updatePreviewAndExport();
      return;
    }

    const delBtn = e.target.closest('[data-delete]');
    if (delBtn) {
      e.stopPropagation();
      const idx = Number(delBtn.dataset.delete);
      state.links.splice(idx, 1);
      renderLinksEditor();
      updatePreviewAndExport();
      return;
    }

    const toggleHeader = e.target.closest('[data-toggle-idx]');
    if (toggleHeader && !e.target.closest('button:not([data-toggle-btn])')) {
      const idx = Number(toggleHeader.dataset.toggleIdx);
      state.links[idx].collapsed = !state.links[idx].collapsed;
      renderLinksEditor();
    }
  });

  // Eventos da Aba 3 (Design e Cores)
  const colorPairs = [
    ['design-bg-color', 'design-bg-color-hex', 'bgColor'],
    ['design-text-color', 'design-text-color-hex', 'textColor'],
    ['design-btn-bg', 'design-btn-bg-hex', 'btnBg'],
    ['design-btn-text', 'design-btn-text-hex', 'btnText'],
    ['design-btn-border', 'design-btn-border-hex', 'btnBorder'],
    ['design-btn-shadow-color', 'design-btn-shadow-color-hex', 'btnShadowColor']
  ];

  colorPairs.forEach(([pickerId, hexId, prop]) => {
    const picker = document.getElementById(pickerId);
    const hex = document.getElementById(hexId);

    picker.addEventListener('input', (e) => {
      state.design[prop] = e.target.value;
      hex.value = e.target.value;
      updatePreviewAndExport();
    });

    hex.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        state.design[prop] = val;
        picker.value = val;
        updatePreviewAndExport();
      }
    });
  });

  document.getElementById('design-transparent-bg').addEventListener('change', (e) => {
    state.design.transparentBg = e.target.checked;
    document.getElementById('group-bg-color').style.opacity = e.target.checked ? '0.45' : '1';
    document.getElementById('group-bg-opacity').style.opacity = e.target.checked ? '0.45' : '1';
    updatePreviewAndExport();
  });

  const opRangeInput = document.getElementById('design-bg-opacity');
  const opNumInput = document.getElementById('design-bg-opacity-num');

  function updateBgOpacity(rawVal) {
    const clamped = Math.max(0, Math.min(100, Number(rawVal) || 0));
    state.design.bgOpacity = clamped;
    opRangeInput.value = clamped;
    opRangeInput.style.setProperty('--progress', `${clamped}%`);
    opNumInput.value = clamped;
    document.getElementById('label-bg-opacity').textContent = `${clamped}%`;
    updatePreviewAndExport();
  }

  opRangeInput.addEventListener('input', (e) => updateBgOpacity(e.target.value));
  opNumInput.addEventListener('input', (e) => updateBgOpacity(e.target.value));

  ['btnRadius', 'maxWidth', 'iconSize', 'btnArrow', 'btnShadowStyle'].forEach((prop) => {
    const idMap = {
      btnRadius: 'design-btn-radius',
      maxWidth: 'design-max-width',
      iconSize: 'design-icon-size',
      btnArrow: 'design-btn-arrow',
      btnShadowStyle: 'design-btn-shadow-style'
    }[prop];

    const el = document.getElementById(idMap);
    if (!el) return;
    el.addEventListener('change', (e) => {
      state.design[prop] = e.target.value;
      if (prop === 'btnShadowStyle') {
        const grp = document.getElementById('group-btn-shadow-color');
        if (grp) grp.style.opacity = e.target.value === 'none' ? '0.45' : '1';
      }
      updatePreviewAndExport();
    });
  });

  const PRESETS = {
    'apple-light': {
      transparentBg: false,
      bgColor: '#f5f5f7',
      bgOpacity: 85,
      textColor: '#1d1d1f',
      btnBg: '#ffffff',
      btnText: '#1d1d1f',
      btnBorder: '#0071e3',
      btnRadius: '14px'
    },
    'apple-dark': {
      transparentBg: false,
      bgColor: '#1c1c1e',
      bgOpacity: 85,
      textColor: '#f5f5f7',
      btnBg: '#2c2c2e',
      btnText: '#f5f5f7',
      btnBorder: '#0a84ff',
      btnRadius: '14px'
    },
    'rd-dark': {
      transparentBg: false,
      bgColor: '#0f172a',
      bgOpacity: 95,
      textColor: '#f8fafc',
      btnBg: '#1e293b',
      btnText: '#ffffff',
      btnBorder: '#3b82f6'
    },
    'clean-light': {
      transparentBg: false,
      bgColor: '#f8fafc',
      bgOpacity: 95,
      textColor: '#0f172a',
      btnBg: '#ffffff',
      btnText: '#0f172a',
      btnBorder: '#2563eb'
    },
    emerald: {
      transparentBg: false,
      bgColor: '#064e3b',
      bgOpacity: 95,
      textColor: '#ecfdf5',
      btnBg: '#047857',
      btnText: '#ffffff',
      btnBorder: '#34d399'
    },
    'transparent-rd': {
      transparentBg: false,
      bgColor: '#0f172a',
      bgOpacity: 5,
      textColor: '#ffffff',
      btnBg: '#1e293b',
      btnText: '#ffffff',
      btnBorder: '#38bdf8'
    }
  };

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      Object.assign(state.design, preset);
      syncFormInputsFromState();
      updatePreviewAndExport();
    });
  });

  // Alternar Preview Mobile / Desktop
  document.querySelectorAll('[data-device]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-device]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const sim = document.getElementById('rd-simulator');
      sim.classList.toggle('mobile-view', btn.dataset.device === 'mobile');
      sim.classList.toggle('desktop-view', btn.dataset.device === 'desktop');
    });
  });

  // Simulador de clique no Preview (registra no dataLayer, no Dashboard local e na Planilha Google se conectada!)
  document.getElementById('live-preview-mount').addEventListener('click', (e) => {
    const btn = e.target.closest('.rd-lt-btn, .rd-lt-social-link');
    if (!btn) return;
    e.preventDefault();

    const payload = {
      action: 'click',
      timestamp: new Date().toISOString(),
      tree_id: state.treeId,
      tree_name: state.treeName,
      event: btn.getAttribute('data-gtm-event') || 'rd_linktree_click',
      gtm_event: btn.getAttribute('data-gtm-event') || 'rd_linktree_click',
      gtm_category: btn.getAttribute('data-gtm-category') || 'Links RD',
      gtm_label: btn.getAttribute('data-gtm-label') || '',
      button_label: btn.getAttribute('data-gtm-label') || '',
      button_id: btn.id || '',
      button_url: btn.getAttribute('href') || '',
      utm_source: 'preview-studio',
      device: 'Preview'
    };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    recordLocalClick(payload);
    cloudClicksCache.push(payload);
    renderDashboard();

    if (sheetsWebhookUrl) {
      try {
        const blob = new Blob([JSON.stringify(payload)], { type: 'text/plain;charset=utf-8' });
        if (navigator.sendBeacon) navigator.sendBeacon(sheetsWebhookUrl, blob);
      } catch {}
    }

    const logList = document.getElementById('datalayer-log-list');
    const entry = document.createElement('div');
    entry.className = 'console-entry';
    const time = new Date().toLocaleTimeString('pt-BR');
    entry.innerHTML = `<strong>[${time}] Clique (${escapeHtml(state.treeId)}):</strong> <code>${escapeHtml(JSON.stringify({ event: payload.event, button_id: payload.button_id, label: payload.button_label }))}</code>`;
    logList.prepend(entry);
  });

  document.getElementById('btn-clear-console').addEventListener('click', () => {
    document.getElementById('datalayer-log-list').innerHTML =
      `<div class="console-entry">Console limpo. Clique em qualquer botão no Preview acima para testar o rastreamento.</div>`;
  });

  // Baixar arquivo .json com o nome exato do slug para colocar na pasta /trees/ do GitHub
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.treeId || 'links'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('input-import-json').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        const tId = imported.treeId || slugify(file.name.replace(/\.json$/i, '')) || `tree-${Date.now()}`;
        const newTree = {
          treeId: tId,
          treeName: imported.treeName || tId,
          source: 'imported',
          brand: { ...BUILTIN_TREES['institucional-principal'].brand, ...(imported.brand || {}) },
          socialBar: imported.socialBar || { enabled: true, color: (imported.design && imported.design.textColor) || '#ffffff', size: 26, items: [] },
          design: { ...BUILTIN_TREES['institucional-principal'].design, ...(imported.design || {}) },
          links: Array.isArray(imported.links) ? imported.links : []
        };
        treesMap[tId] = newTree;
        activeTreeId = tId;
        state = newTree;
        renderTreeSwitcher();
        syncFormInputsFromState();
        renderLinksEditor();
        updatePreviewAndExport();
      } catch {
        alert('Arquivo JSON inválido.');
      }
    };
    reader.readAsText(file);
  });

  // Eventos de Autenticação (Tela de Bloqueio / Senha Base)
  const lockOverlay = document.getElementById('auth-lock-overlay');
  const passInput = document.getElementById('current-password');
  const togglePassBtn = document.getElementById('btn-toggle-pass');
  const errorBox = document.getElementById('auth-error-box');

  if (sessionAppKey) {
    lockOverlay.hidden = true;
  }

  togglePassBtn.addEventListener('click', () => {
    const isPassword = passInput.type === 'password';
    passInput.type = isPassword ? 'text' : 'password';
    togglePassBtn.textContent = isPassword ? '🙈 Ocultar' : '👁️ Mostrar';
    togglePassBtn.setAttribute('aria-label', isPassword ? 'Ocultar senha' : 'Mostrar senha');
  });

  document.getElementById('auth-signin-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const typed = passInput.value.trim();
    if (!typed) return;

    errorBox.classList.remove('visible');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const origBtnText = submitBtn ? submitBtn.textContent : 'Entrar no Painel';
    if (submitBtn) {
      submitBtn.textContent = '⏳ Verificando acesso...';
      submitBtn.disabled = true;
    }

    const authEndpoint = sheetsWebhookUrl || DEFAULT_SHEETS_WEBHOOK_URL;
    if (authEndpoint) {
      try {
        const sep = authEndpoint.includes('?') ? '&' : '?';
        const res = await fetch(`${authEndpoint}${sep}action=all&key=${encodeURIComponent(typed)}&t=${Date.now()}`);
        const data = await res.json();
        if (!data || data.authError || !data.ok) {
          errorBox.textContent = 'Senha de acesso incorreta. Verifique sua credencial.';
          errorBox.classList.add('visible');
          if (submitBtn) {
            submitBtn.textContent = origBtnText;
            submitBtn.disabled = false;
          }
          return;
        }
      } catch {
        errorBox.textContent = 'Não foi possível validar a credencial com o servidor da Planilha.';
        errorBox.classList.add('visible');
        if (submitBtn) {
          submitBtn.textContent = origBtnText;
          submitBtn.disabled = false;
        }
        return;
      }
    }

    if (submitBtn) {
      submitBtn.textContent = origBtnText;
      submitBtn.disabled = false;
    }

    sessionAppKey = typed;
    sessionStorage.setItem(SESSION_KEY_AUTH, typed);
    lockOverlay.hidden = true;
    passInput.value = '';

    if (sheetsWebhookUrl) {
      syncWithGoogleSheets(false);
    }
  });

  document.getElementById('btn-lock-app').addEventListener('click', () => {
    sessionAppKey = '';
    sessionStorage.removeItem(SESSION_KEY_AUTH);
    lockOverlay.hidden = false;
    passInput.focus();
  });

  // Toggle de Modo Claro / Escuro (seguindo modern-web-guidance `dark-mode-toggle`)
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.getElementById('btn-theme-toggle');

  if (themeToggleBtn && colorSchemeMeta) {
    themeToggleBtn.addEventListener('click', () => {
      const systemScheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      let stored = null;
      try {
        stored = localStorage.getItem('color-scheme');
      } catch {}

      const currentRendered = stored === 'light' || stored === 'dark' ? stored : systemScheme;
      const targetScheme = currentRendered === 'dark' ? 'light' : 'dark';

      if (targetScheme === systemScheme) {
        try {
          localStorage.removeItem('color-scheme');
        } catch {}
        colorSchemeMeta.content = 'light dark';
      } else {
        try {
          localStorage.setItem('color-scheme', targetScheme);
        } catch {}
        colorSchemeMeta.content = targetScheme;
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key === 'color-scheme') {
        colorSchemeMeta.content = event.newValue || 'light dark';
      }
    });
  }
}

// Inicialização
renderHomeView();
renderTreeSwitcher();
syncFormInputsFromState();
renderLinksEditor();
updatePreviewAndExport();
renderDashboard();
renderGlobalDashboard();
initEvents();
loadRepoTreesFolder();
loadAppsScriptPreviewCode();
if (sheetsWebhookUrl && sessionAppKey) {
  syncWithGoogleSheets(false);
}
