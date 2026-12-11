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
    whatsapp: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.625.846 5.059 2.284 7.033l-1.492 4.467 4.621-1.454c1.908 1.24 4.181 1.954 6.587 1.954 6.627 0 12-5.373 12-12s-5.373-12-12-12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    x_twitter: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
    threads: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
    spotify: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>',
    pinterest: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
    google: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>',
    behance: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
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
