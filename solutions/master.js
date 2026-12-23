/**
 * Master Layout Shell & Deck Engine
 * ---------------------------------
 * يضيف تلقائياً الهيدر والفوتر والأجزاء الثابتة حول <main class="stage"><div class="deck" id="deck">
 * في أي صفحة HTML فرعية للحلقة (يعمل محلياً عبر file:// أو أي استضافة ثابتة بدون سيرفر).
 */
(function () {
  const SHELL_TOP = "<header class=\"topbar\">\n   \n    <div class=\"topbar-actions\">\n      <button class=\"icon-btn\" id=\"btnNotes\" type=\"button\" aria-pressed=\"false\" title=\"سكريبت الشرح\">\n        <span id=\"icoNotes\" aria-hidden=\"true\"></span>\n        <span class=\"btn-label\" id=\"lblNotes\">السكريبت</span>\n      </button>\n      <button class=\"icon-btn\" id=\"btnOverview\" type=\"button\" title=\"كل الشرائح\">\n        <span id=\"icoOverview\" aria-hidden=\"true\"></span>\n        <span class=\"btn-label\" id=\"lblOverview\">الفهرس</span>\n      </button>\n      <button class=\"icon-btn\" id=\"btnFullscreen\" type=\"button\" title=\"ملء الشاشة\">\n        <span id=\"icoFullscreen\" aria-hidden=\"true\"></span>\n      </button>\n    </div>\n     <div class=\"top-nav-left\" dir=\"ltr\">\n      <a href=\"../index.html?tab=chat\" class=\"btn-nav-back\" id=\"btnNavBackHome\" aria-label=\"Return to Main Portfolio\" title=\"Return to Main Portfolio\">\n        <svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"16\" height=\"16\"><line x1=\"19\" y1=\"12\" x2=\"5\" y2=\"12\"></line><polyline points=\"12 19 5 12 12 5\"></polyline></svg>\n      </a>\n      <div class=\"brand-badge\">\n        <div class=\"brand-author-container\">\n          <a href=\"../index.html?tab=chat\" class=\"brand-author-header\" title=\"Return to Portfolio\">\n            <img src=\"../profile.jpg\" alt=\"Ahmed El-Mahdi\" class=\"brand-author-avatar\" onerror=\"this.style.display='none'; this.nextElementSibling.style.display='grid';\" />\n            <span class=\"brand-author-avatar-fallback\" aria-hidden=\"true\" style=\"display:none;\">AE</span>\n            <span class=\"brand-author-name\">Ahmed El-Mahdi</span>\n            <span class=\"beta-badge\" id=\"headerBetaBadge\" onclick=\"window.handleBetaBadgeClick(event)\" style=\"cursor: pointer;\" title=\"Ahmed El-Mahdi AI Beta (Click 3x to unlock Deep Dive)\">BETA</span>\n          </a>\n          <span class=\"brand-title\">AI Architecture - Solutions &amp; Systems</span>\n        </div>\n      </div>\n    </div>\n  </header>\n\n  <div class=\"progress-track\" role=\"progressbar\" aria-valuemin=\"1\" aria-valuemax=\"1\" aria-valuenow=\"1\" id=\"progressBar\">\n    <div class=\"progress-fill\" id=\"progressFill\"></div>\n  </div>";
  const SHELL_BOTTOM = "<aside class=\"notes-drawer\" id=\"notesDrawer\" aria-label=\"سكريبت الشرح\">\n    <div class=\"notes-header\">\n      <span class=\"notes-header-title\"><span id=\"icoNotesHeader\" aria-hidden=\"true\"></span><span id=\"notesHeaderLabel\">سكريبت الشرح</span> <span id=\"notesSlideNum\">1</span></span>\n      <button type=\"button\" class=\"icon-btn\" id=\"btnCloseNotes\" style=\"height:28px; padding:0 10px;\">إغلاق</button>\n    </div>\n    <p class=\"notes-text\" id=\"notesText\"></p>\n  </aside>\n\n  <footer class=\"app-footer\" id=\"mainAppFooter\" dir=\"ltr\">\n    <div class=\"footer-left\">\n      <span class=\"footer-title\">Let's Connect &amp; Build</span>\n      <span class=\"footer-subtitle\">Enterprise AI Architecture Consultations, Leadership &amp; Sovereign Advisory.</span>\n    </div>\n    <nav class=\"slide-nav-bar\" aria-label=\"التنقل بين الشرائح\" dir=\"rtl\">\n      <div class=\"nav-group\">\n        <button type=\"button\" class=\"nav-btn\" id=\"btnPrev\"></button>\n        <span class=\"slide-counter\" id=\"slideCounter\" dir=\"ltr\">0 / 0</span>\n        <button type=\"button\" class=\"nav-btn primary\" id=\"btnNext\"></button>\n      </div>\n    </nav>\n    <div class=\"footer-buttons\">\n      <a href=\"https://linkedin.com/in/agelmahdi\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"footer-btn\" id=\"footerLinkedIn\" title=\"LinkedIn Profile\" aria-label=\"LinkedIn\">\n        <svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"currentColor\" width=\"16\" height=\"16\"><path d=\"M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z\"/></svg>\n        <span>LinkedIn</span>\n      </a>\n      <a href=\"https://www.credly.com/users/agelmahdi\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"footer-btn\" id=\"footerCredly\" title=\"Credly Certifications\" aria-label=\"Credly\">\n        <svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"16\" height=\"16\"><circle cx=\"12\" cy=\"8\" r=\"6\"></circle><path d=\"M15.477 12.89L17 22l-5-3-5 3 1.523-9.11\"></path></svg>\n        <span>Credly</span>\n      </a>\n      <a href=\"https://wa.me/201558333533?text=Hi%20Ahmed%2C%20I%20would%20like%20to%20schedule%20a%20deep%20dive%20consultation%20for%20Advanced%20AI%20Architecture.\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"footer-btn footer-btn-whatsapp\" id=\"footerWhatsApp\" title=\"Direct WhatsApp Consultation\" aria-label=\"WhatsApp\">\n        <svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"currentColor\" width=\"16\" height=\"16\"><path d=\"M12.012 0C5.398 0 .04 5.352.04 11.96c0 2.104.543 4.154 1.58 5.944L0 24l6.196-1.62c1.73.94 3.708 1.44 5.804 1.44 6.616 0 11.96-5.352 11.96-11.96C24 5.352 18.64 0 12.012 0zm0 21.96c-1.87 0-3.708-.488-5.334-1.414l-.382-.224-3.666.96.974-3.564-.246-.39a9.882 9.882 0 01-1.516-5.368c0-5.452 4.436-9.89 9.89-9.89 5.452 0 9.89 4.438 9.89 9.89 0 5.452-4.438 9.89-9.89 9.89zm5.412-7.398c-.296-.148-1.758-.868-2.03-.966-.274-.098-.472-.148-.672.148-.198.298-.77 1.036-.944 1.234-.172.196-.346.222-.642.074-.296-.148-1.252-.462-2.386-1.472-.882-.788-1.478-1.76-1.652-2.056-.172-.296-.018-.456.13-.604.134-.132.296-.346.444-.518.148-.172.198-.296.296-.494.098-.198.05-.37-.024-.518-.074-.148-.672-1.62-.92-2.218-.242-.582-.488-.504-.672-.514-.174-.008-.372-.01-.57-.01-.198 0-.52.074-.792.37-.272.296-1.04 1.016-1.04 2.478 0 1.462 1.064 2.876 1.212 3.074.148.198 2.096 3.2 5.076 4.488.71.306 1.262.49 1.692.626.712.226 1.36.194 1.872.118.572-.086 1.758-.72 2.006-1.414.248-.692.248-1.284.172-1.414-.074-.12-.272-.196-.568-.344z\"/></svg>\n        <span>WhatsApp</span>\n      </a>\n      <a href=\"mailto:agelmahdi@gmail.com\" class=\"footer-btn\" id=\"footerEmail\" title=\"Send Email\" aria-label=\"Email\">\n        <svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"16\" height=\"16\"><path d=\"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z\"></path><polyline points=\"22,6 12,13 2,6\"></polyline></svg>\n        <span>Email</span>\n      </a>\n    </div>\n  </footer>\n\n  <dialog id=\"overviewDialog\" aria-label=\"فهرس الشرائح\">\n    <div class=\"dialog-head\">\n      <h2 id=\"overviewHeading\"></h2>\n      <button type=\"button\" class=\"icon-btn\" id=\"btnCloseOverview\">إغلاق</button>\n    </div>\n    <div class=\"overview-tree\" id=\"overviewGrid\"></div>\n  </dialog>\n\n  <dialog id=\"quizDialog\" aria-label=\"اختبار سريع\">\n    <div class=\"dialog-head\">\n      <h2 id=\"quizHeading\"></h2>\n      <button type=\"button\" class=\"icon-btn\" id=\"btnCloseQuiz\">إغلاق</button>\n    </div>\n    <div id=\"quizContainer\"></div>\n    <div style=\"display:flex; justify-content:space-between; align-items:center; margin-top:12px;\">\n      <strong id=\"quizScore\" style=\"color:var(--cyan);\"></strong>\n      <button type=\"button\" class=\"demo-btn secondary\" id=\"btnResetQuiz\"></button>\n    </div>\n  </dialog>";

  function ensureShell() {
    let deckEl = document.getElementById('deck');
    if (!deckEl) {
      const main = document.createElement('main');
      main.className = 'stage';
      deckEl = document.createElement('div');
      deckEl.className = 'deck';
      deckEl.id = 'deck';
      main.appendChild(deckEl);
      document.body.prepend(main);
    }
    const stageEl = deckEl.closest('main') || deckEl;

    if (!document.querySelector('header.topbar')) {
      stageEl.insertAdjacentHTML('beforebegin', SHELL_TOP);
    }
    if (!document.getElementById('mainAppFooter')) {
      stageEl.insertAdjacentHTML('afterend', SHELL_BOTTOM);
    }
  }

  function initDeck(loadedFile, loadFailed = false) {
    ensureShell();
      const ICONS = {
        puzzle: '<path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/>',
        sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4M22 5h-4"/>',
        scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1ZM2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1ZM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
        globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
        bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
        layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
        box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
        blocks: '<rect width="7" height="7" x="14" y="3" rx="1"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3"/>',
        recycle: '<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.78 1.78 0 0 0 0-1.78L19.5 14M9.5 17 7 19.5 9.5 22M14 5l1.196-2.067a1.8 1.8 0 0 1 3.104 0L22 9.5M17.5 8l-.7 3.2-3.2-.7M4.5 12 3.2 8.5"/>',
        refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
        user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
        users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
        plus: '<path d="M5 12h14M12 5v14"/>',
        minus: '<path d="M5 12h14"/>',
        lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
        database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5M3 12A9 3 0 0 0 21 12"/>',
        sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
        creditCard: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
        calculator: '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
        home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
        rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
        atom: '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
        diamond: '<path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"/>',
        shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
        zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
        trendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
        cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
        server: '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
        monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
        link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
        network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>',
        hexagon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
        lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
        key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
        share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
        compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
        workflow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
        xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
        alertTriangle: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
        target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
        film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18M17 3v18M3 7.5h4M3 12h18M3 16.5h4M17 7.5h4M17 16.5h4"/>',
        fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>',
        mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
        moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
        layoutGrid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
        maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
        rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
        arrowLeft: '<path d="m12 19-7-7 7-7M19 12H5"/>',
        arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
        swap: '<path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
        send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
        clipboardCheck: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
        smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
        code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
        play: '<polygon points="6 3 20 12 6 21 6 3"/>',
      };

      const icon = (name, size = 'md') => {
        if (!name) return '';
        const paths = ICONS[name];
        if (!paths) return name;
        return `<svg class="ui-icon ${size}" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
      };

      // Safe no-op fallback if parent portfolio doesn't define handleBetaBadgeClick
      if (typeof window.handleBetaBadgeClick !== 'function') {
        let betaClicks = 0;
        window.handleBetaBadgeClick = (event) => {
          event.preventDefault();
          event.stopPropagation();
          betaClicks += 1;
          if (betaClicks >= 3) {
            betaClicks = 0;
            window.location.href = '../index.html?tab=chat';
          }
        };
      }

      // Chrome icons
      document.getElementById('icoNotes').innerHTML = icon('mic', 'sm');
      document.getElementById('icoNotesHeader').innerHTML = icon('mic', 'sm');
      document.getElementById('icoOverview').innerHTML = icon('layoutGrid', 'sm');
      document.getElementById('icoFullscreen').innerHTML = icon('maximize', 'sm');

      const data = loadFailed ? null : window.DECK_DATA;
      const deckEl = document.getElementById('deck');

      if (!data || !Array.isArray(data.slides) || data.slides.length === 0) {
        deckEl.innerHTML = `
          <section class="slide active" style="justify-content:center; align-items:center; text-align:center;">
            <h2 class="slide-title">لم يتم تحميل بيانات العرض</h2>
            <p class="slide-lead">تأكد من وجود ملف البيانات <span class="en">${loadedFile}</span> في نفس المجلد وتعريف <span class="en">window.DECK_DATA</span></p>
          </section>`;
        return;
      }

      const meta = data.meta || {};
      const seo = data.seo || {};
      const ui = meta.ui || {};
      const themeKey = `deck-theme-v2-${data.id || 'default'}`;

      // Clear static SEO fallback before mounting interactive slides
      deckEl.innerHTML = '';

      // Dynamic SEO & GEO metadata + Schema.org JSON-LD sync from data.seo
      const setMeta = (selector, attr, value) => {
        if (!value) return;
        let el = document.head.querySelector(selector);
        if (!el) {
          el = document.createElement('meta');
          if (selector.includes('property=')) {
            el.setAttribute('property', selector.match(/property="([^"]+)"/)[1]);
          } else if (selector.includes('name=')) {
            el.setAttribute('name', selector.match(/name="([^"]+)"/)[1]);
          }
          document.head.appendChild(el);
        }
        el.setAttribute(attr, value);
      };

      if (data.lang) document.documentElement.lang = data.lang;
      if (data.dir) document.documentElement.dir = data.dir;
      if (meta.documentTitle) document.title = meta.documentTitle;
      if (seo.description) {
        setMeta('meta[name="description"]', 'content', seo.description);
        setMeta('meta[property="og:description"]', 'content', seo.description);
        setMeta('meta[name="twitter:description"]', 'content', seo.description);
      }
      if (Array.isArray(seo.keywords) && seo.keywords.length) {
        setMeta('meta[name="keywords"]', 'content', seo.keywords.join(', '));
      }
      if (seo.author) setMeta('meta[name="author"]', 'content', seo.author);
      if (seo.authorUrl) setMeta('meta[property="article:author"]', 'content', seo.authorUrl);
      if (seo.section) setMeta('meta[property="article:section"]', 'content', seo.section);
      if (seo.datePublished) setMeta('meta[property="article:published_time"]', 'content', seo.datePublished);
      if (seo.dateModified) setMeta('meta[property="article:modified_time"]', 'content', seo.dateModified);
      if (seo.siteName) setMeta('meta[property="og:site_name"]', 'content', seo.siteName);
      if (seo.locale) setMeta('meta[property="og:locale"]', 'content', seo.locale);
      if (meta.documentTitle) {
        setMeta('meta[property="og:title"]', 'content', meta.documentTitle);
        setMeta('meta[name="twitter:title"]', 'content', meta.documentTitle);
      }
      if (seo.ogImage) {
        setMeta('meta[property="og:image"]', 'content', seo.ogImage);
        setMeta('meta[name="twitter:image"]', 'content', seo.ogImage);
      }
      if (seo.canonicalUrl) {
        let link = document.head.querySelector('link[rel="canonical"]');
        if (!link) {
          link = document.createElement('link');
          link.rel = 'canonical';
          document.head.appendChild(link);
        }
        link.href = seo.canonicalUrl;
      }

      if (seo.description || (seo.definedTerms && seo.definedTerms.length) || (seo.faq && seo.faq.length)) {
        const graph = [];
        if (seo.author) {
          graph.push({
            '@type': 'Person',
            '@id': '#author',
            name: seo.author,
            alternateName: seo.authorAlternateName || undefined,
            jobTitle: seo.authorJobTitle || undefined,
            description: seo.authorDescription || undefined,
            url: seo.authorUrl || undefined,
            email: seo.authorEmail ? `mailto:${seo.authorEmail}` : undefined,
            telephone: seo.authorPhone || undefined,
            sameAs: Array.isArray(seo.sameAs) ? seo.sameAs : undefined,
            knowsAbout: Array.isArray(seo.authorKnowsAbout) ? seo.authorKnowsAbout : undefined,
          });
        }
        if (seo.seriesName || meta.seriesTitle) {
          graph.push({
            '@type': 'CreativeWorkSeries',
            '@id': '#series',
            name: seo.seriesName || meta.seriesTitle,
            inLanguage: seo.inLanguage || data.lang || 'ar-EG',
            author: seo.author ? { '@id': '#author' } : undefined,
          });
        }
        graph.push({
          '@type': ['TechArticle', 'LearningResource'],
          '@id': '#article',
          headline: meta.episodeTitle || meta.documentTitle || '',
          description: seo.description || '',
          abstract: seo.abstract || undefined,
          inLanguage: seo.inLanguage || data.lang || 'ar-EG',
          educationalLevel: seo.educationalLevel || undefined,
          learningResourceType: 'Interactive Presentation',
          audience: seo.audienceType ? { '@type': 'EducationalAudience', audienceType: seo.audienceType } : undefined,
          articleSection: seo.section || undefined,
          datePublished: seo.datePublished || undefined,
          dateModified: seo.dateModified || undefined,
          author: seo.author ? { '@id': '#author' } : undefined,
          publisher: seo.author ? { '@id': '#author' } : undefined,
          isPartOf: seo.seriesName || meta.seriesTitle ? { '@id': '#series' } : undefined,
          position: seo.seriesPosition || undefined,
          teaches: seo.teaches || undefined,
          about: Array.isArray(seo.about) ? seo.about.map((name) => ({ '@type': 'Thing', name })) : undefined,
          mentions: Array.isArray(seo.mentions) ? seo.mentions.map((name) => ({ '@type': 'Thing', name })) : undefined,
          keywords: Array.isArray(seo.keywords) ? seo.keywords.join(', ') : undefined,
        });
        graph.push({
          '@type': 'BreadcrumbList',
          '@id': '#breadcrumb',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: `${seo.author || 'Portfolio'} Portfolio`, item: '../index.html?tab=chat' },
            { '@type': 'ListItem', position: 2, name: seo.siteName || meta.seriesTitle || 'Series' },
            { '@type': 'ListItem', position: 3, name: `${meta.episodeLabel ? meta.episodeLabel + ': ' : ''}${meta.episodeTitle || ''}` },
          ],
        });
        if (Array.isArray(seo.definedTerms) && seo.definedTerms.length) {
          graph.push({
            '@type': 'DefinedTermSet',
            '@id': '#glossary',
            name: meta.episodeTitle || 'مصطلحات الحلقة',
            inLanguage: seo.inLanguage || 'ar-EG',
            hasDefinedTerm: seo.definedTerms.map((t) => ({
              '@type': 'DefinedTerm',
              name: t.name,
              alternateName: t.altName || undefined,
              description: t.description,
            })),
          });
        }
        if (Array.isArray(seo.faq) && seo.faq.length) {
          graph.push({
            '@type': 'FAQPage',
            '@id': '#faq',
            inLanguage: seo.inLanguage || 'ar-EG',
            mainEntity: seo.faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          });
        }
        let ld = document.getElementById('deck-jsonld');
        if (!ld) {
          ld = document.createElement('script');
          ld.id = 'deck-jsonld';
          ld.type = 'application/ld+json';
          document.head.appendChild(ld);
        }
        ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
      }
      const brandSeriesEl = document.getElementById('brandSeries');
      const brandEpisodeEl = document.getElementById('brandEpisode');
      if (brandSeriesEl) brandSeriesEl.textContent = meta.seriesTitle || '';
      if (brandEpisodeEl) {
        brandEpisodeEl.textContent =
          meta.episodeLabel && meta.episodeTitle
            ? `${meta.episodeLabel} ${meta.episodeTitle}`
            : meta.episodeLabel || meta.episodeTitle || '';
      }

      if (ui.notesBtn) document.getElementById('lblNotes').textContent = ui.notesBtn;
      if (ui.notesTitle) document.getElementById('notesHeaderLabel').textContent = ui.notesTitle;
      if (ui.overviewBtn) document.getElementById('lblOverview').textContent = ui.overviewBtn;
      document.getElementById('overviewHeading').innerHTML = `${icon('layoutGrid', 'md')} <span>${ui.overviewTitle || 'فهرس الشرائح'}</span>`;
      if (ui.closeBtn) {
        document.getElementById('btnCloseNotes').textContent = ui.closeBtn;
        document.getElementById('btnCloseOverview').textContent = ui.closeBtn;
        document.getElementById('btnCloseQuiz').textContent = ui.closeBtn;
      }

      const escapeAttr = (str = '') => String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
      const renderCallout = (c) => {
        if (!c) return '';
        const variant = c.variant ? ` ${c.variant}` : '';
        return `<div class="callout${variant}"><span class="callout-icon">${icon(c.icon || 'lightbulb', 'md')}</span><span>${c.html || ''}</span></div>`;
      };
      const renderMeta = (s, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        if (!s.eyebrow && !s.badge) return '';
        const badgeClass = s.badgeColor ? `badge-en ${s.badgeColor}` : 'badge-en';
        return `
          <div class="slide-meta">
            <div class="eyebrow"><span class="eyebrow-num">${num}</span> ${s.eyebrow || ''}</div>
            ${s.badge ? `<span class="${badgeClass}">${s.badge}</span>` : ''}
          </div>`;
      };
      const renderHeading = (s) => `
        ${s.headingHtml ? `<h2 class="slide-title">${s.headingHtml}</h2>` : ''}
        ${s.leadHtml ? `<p class="slide-lead">${s.leadHtml}</p>` : ''}`;

      const renderCard = (c) => {
        const styleAttr = c.cardStyle ? ` style="${escapeAttr(c.cardStyle)}"` : '';
        const highlightStyle = !c.cardStyle && c.highlight ? ' style="border-color: var(--border-strong);"' : '';
        const iconClass = c.iconColor ? `card-icon ${c.iconColor}` : 'card-icon';
        const badgeClass = c.badgeColor ? `badge-en ${c.badgeColor}` : 'badge-en';
        return `
          <div class="card"${styleAttr || highlightStyle}>
            ${c.topIcon ? `<div style="color:var(--${c.topIconColor || 'emerald'}); margin-bottom:6px;">${icon(c.topIcon, 'xl')}</div>` : ''}
            ${c.topHtml || ''}
            ${c.icon ? `<div class="${iconClass}">${icon(c.icon, 'md')}</div>` : ''}
            ${c.titleHtml ? `<h3>${c.titleHtml}</h3>` : ''}
            ${c.badge ? `<span class="${badgeClass}" style="width:fit-content; font-size:0.7rem;">${c.badge}</span>` : ''}
            ${c.textHtml ? `<p>${c.textHtml}</p>` : ''}
          </div>`;
      };

      const renderers = {
        hero(s) {
          const tagsHtml = (s.tags || [])
            .map((t) => `<span class="badge-en${t.color ? ' ' + t.color : ''}">${t.label}</span>`)
            .join('');
          return `
            <div class="slide-body">
              <div class="split-hero">
                <div>
                  ${s.pill ? `<div class="hero-pill">${s.pill}</div>` : ''}
                  ${s.headingHtml ? `<h1 class="hero-title">${s.headingHtml}</h1>` : ''}
                  ${s.subheadingEn ? `<div class="hero-en">${s.subheadingEn}</div>` : ''}
                  ${s.descriptionHtml ? `<p class="hero-desc">${s.descriptionHtml}</p>` : ''}
                  ${tagsHtml ? `<div class="hero-tags">${tagsHtml}</div>` : ''}
                </div>
                ${s.svgHtml ? `<div class="diagram-box float-slow" aria-label="${escapeAttr(s.visualAriaLabel || '')}">${s.svgHtml}</div>` : ''}
              </div>
            </div>`;
        },

        cards(s, idx) {
          const cols = Math.min(5, Math.max(1, s.columns || 2));
          const bottomCompareHtml = s.bottomCompare
            ? `<div class="grid-2">${s.bottomCompare.map((b) => `
                <div class="card" style="${b.accent ? 'border-color: var(--cyan); background: linear-gradient(150deg, var(--cyan-soft), var(--surface-solid));' : ''}">
                  ${b.badge ? `<span class="badge-en${b.badgeColor ? ' ' + b.badgeColor : ''}" style="width:fit-content;">${b.badge}</span>` : ''}
                  <h3>${b.titleHtml || ''}</h3>
                  <p>${b.textHtml || ''}</p>
                </div>`).join('')}</div>`
            : '';
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body">
              ${renderCallout(s.topCallout)}
              ${s.sectionLabelHtml ? `<div style="font-weight:800; color:var(--text-muted); font-size:0.9rem;">${s.sectionLabelHtml}</div>` : ''}
              <div class="grid-${cols}">${(s.cards || []).map(renderCard).join('')}</div>
              ${bottomCompareHtml}
              ${renderCallout(s.callout)}
            </div>`;
        },

        split(s, idx) {
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body">
              <div class="split-hero">
                <div style="display:flex; flex-direction:column; gap:14px;">
                  ${(s.cards || []).map((c) => `
                    <div class="card">
                      <div style="display:flex; align-items:center; gap:12px;">
                        ${c.icon ? `<div class="card-icon${c.iconColor ? ' ' + c.iconColor : ''}">${icon(c.icon, 'md')}</div>` : ''}
                        <h3>${c.titleHtml || ''}</h3>
                      </div>
                      <p>${c.textHtml || ''}</p>
                    </div>`).join('')}
                </div>
                ${s.svgHtml ? `<div class="diagram-box" aria-label="${escapeAttr(s.visualAriaLabel || '')}">${s.svgHtml}</div>` : ''}
              </div>
            </div>`;
        },

        'interactive-cards'(s, idx) {
          const cols = s.columns || 3;
          const items = s.items || [];
          const first = items[0] || {};
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body">
              <div class="grid-${cols}" data-role="char-grid">
                ${items.map((it, i) => `
                  <button type="button" class="card card-interactive${i === 0 ? ' selected' : ''}" data-char="${i}">
                    <div style="display:flex; align-items:center; justify-content:space-between; width:100%;">
                      <div class="card-icon${it.iconColor ? ' ' + it.iconColor : ''}">${icon(it.icon || 'puzzle', 'md')}</div>
                      ${it.badge ? `<span class="badge-en${it.badgeColor ? ' ' + it.badgeColor : ''}">${it.badge}</span>` : ''}
                    </div>
                    <h3>${it.titleHtml || ''}</h3>
                    <p>${it.textHtml || ''}</p>
                  </button>`).join('')}
              </div>
              <div class="detail-strip">
                <div>
                  <strong data-role="char-title">${first.detailTitle || ''}</strong>
                  <span data-role="char-text"> ${first.detailText || ''}</span>
                </div>
                <span class="badge-en" data-role="char-tip">${first.detailTip || ''}</span>
              </div>
            </div>`;
        },

        'dao-examples'(s, idx) {
          const d = s.demo || {};
          const firstDb = (d.targets && d.targets[0]) || { name: 'DB', type: '', color: 'var(--cyan)', bg: 'var(--cyan-soft)' };
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body">
              <div class="grid-3">${(s.cards || []).map(renderCard).join('')}</div>
              <div class="diagram-box" style="gap:14px;" data-role="dao-demo">
                <div style="display:flex; align-items:center; justify-content:space-between; width:100%; flex-wrap:wrap; gap:10px;">
                  <div>
                    <strong style="font-size:0.98rem;">${d.titleHtml || ''}</strong>
                    <div style="font-size:0.84rem; color:var(--text-muted);" data-role="dao-caption">${d.initialCaptionHtml || ''}</div>
                  </div>
                  <button type="button" class="demo-btn" data-role="dao-switch">${icon('refresh', 'sm')} <span>${d.buttonLabel || 'تبديل'}</span></button>
                </div>
                <div style="display:grid; grid-template-columns: 1fr auto 1fr auto 1fr; align-items:center; gap:10px; width:100%; text-align:center;">
                  <div class="card" style="padding:12px; align-items:center; background:var(--surface-solid);">
                    <span class="badge-en badge-emerald">${d.appNode?.badge || 'App'}</span>
                    <strong style="font-size:0.92rem;">${d.appNode?.title || ''}</strong>
                    <span style="font-size:0.78rem; color:var(--emerald); display:inline-flex; align-items:center; gap:4px;">${icon('checkCircle', 'sm')} ${d.appNode?.subtitle || ''}</span>
                  </div>
                  <span style="color:var(--cyan); display:grid; place-items:center;" aria-hidden="true">${icon('swap', 'md')}</span>
                  <div class="card" style="padding:12px; align-items:center; border-color:var(--indigo); background:var(--surface-solid);">
                    <span class="badge-en badge-indigo">${d.middleNode?.badge || 'DAO'}</span>
                    <strong style="font-size:0.92rem;">${d.middleNode?.title || ''}</strong>
                    <span style="font-size:0.78rem; color:var(--text-muted);">${d.middleNode?.subtitle || ''}</span>
                  </div>
                  <span style="color:var(--cyan); display:grid; place-items:center;" aria-hidden="true">${icon('swap', 'md')}</span>
                  <div class="card" data-role="dao-card" style="padding:12px; align-items:center; border-color:${firstDb.color}; background:${firstDb.bg};">
                    <span class="badge-en">Active DB</span>
                    <strong style="font-size:0.96rem;" class="en" data-role="dao-name">${firstDb.name}</strong>
                    <span style="font-size:0.78rem; color:var(--text-dim);" data-role="dao-type">${firstDb.type}</span>
                  </div>
                </div>
              </div>
            </div>`;
        },

        layered(s, idx) {
          const layers = s.layers || [];
          const first = layers[0] || {};
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body">
              <div class="split-hero" style="grid-template-columns: 1.15fr 0.85fr;">
                <div class="layer-stack" data-role="layer-stack">
                  ${layers.map((l, i) => `
                    <button type="button" class="layer-btn ${l.cssClass || ''}${i === 0 ? ' active' : ''}" data-layer="${i}">
                      <div>
                        <div class="badge-en${l.badgeColor ? ' ' + l.badgeColor : ''}" style="margin-bottom:6px;">${l.pill || ''}</div>
                        <div style="font-size:1.25rem; font-weight:900;">${l.labelHtml || ''}</div>
                        <div style="font-size:0.86rem; color:var(--text-dim);">${l.subtitle || ''}</div>
                      </div>
                      <span class="layer-icon-wrap" aria-hidden="true">${icon(l.icon || 'layers', 'lg')}</span>
                    </button>`).join('')}
                </div>
                <div class="card" data-role="layer-info" style="border-color: ${first.color || 'var(--cyan)'}; min-height:240px; justify-content:center; background:var(--surface-solid);">
                  <span class="badge-en" data-role="layer-badge" style="width:fit-content;">${first.infoBadge || ''}</span>
                  <h3 data-role="layer-title" style="font-size:1.35rem;">${first.infoTitle || ''}</h3>
                  <p data-role="layer-desc">${first.infoDesc || ''}</p>
                  <div style="margin-top:6px; font-size:0.88rem; color:${first.color || 'var(--cyan)'}; font-weight:700;" data-role="layer-example">${first.infoExample || ''}</div>
                </div>
              </div>
            </div>`;
        },

        table(s, idx) {
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body">
              <div class="compare-table-wrap">
                <table class="compare">
                  <thead><tr>${(s.headersHtml || []).map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                  <tbody>${(s.rowsHtml || []).map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>
              ${renderCallout(s.callout)}
            </div>`;
        },

        soa(s, idx) {
          const clients = s.clients || [];
          const svcs = s.services || [];
          const ys = [24, 92, 160];
          const textYs = [56, 124, 192];
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body">
              <div class="diagram-box" style="gap:16px;" data-role="soa-demo">
                <div style="display:flex; align-items:center; justify-content:space-between; width:100%; flex-wrap:wrap; gap:10px;">
                  <span style="font-weight:800; font-size:0.95rem;">${s.flowTitleHtml || ''}</span>
                  <button type="button" class="demo-btn" data-role="soa-send">${icon('send', 'sm')} <span>${s.buttonHtml || 'Send Request'}</span></button>
                </div>
                <svg viewBox="0 0 760 230" fill="none" xmlns="http://www.w3.org/2000/svg" style="max-height:245px;">
                  ${clients.slice(0, 3).map((label, i) => `
                    <rect x="20" y="${ys[i]}" width="160" height="54" rx="14" fill="var(--surface-solid)" stroke="var(--indigo)" stroke-width="2" />
                    <text x="100" y="${textYs[i]}" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="13.5" font-weight="800">${label}</text>`).join('')}
                  <rect x="275" y="42" width="190" height="150" rx="22" fill="var(--cyan-soft)" stroke="var(--cyan)" stroke-width="2" stroke-dasharray="7 5" />
                  <text x="370" y="106" text-anchor="middle" fill="var(--cyan)" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">${s.hubTitle || 'HTTP'}</text>
                  <text x="370" y="132" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="12.5" font-weight="700">${s.hubSubtitle || ''}</text>
                  ${svcs.slice(0, 3).map((svc, i) => `
                    <rect x="560" y="${ys[i]}" width="180" height="54" rx="14" fill="var(--surface-solid)" stroke="var(--emerald)" stroke-width="2" />
                    <text x="650" y="${ys[i] + 25}" text-anchor="middle" fill="var(--emerald)" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">${svc.en || ''}</text>
                    <text x="650" y="${ys[i] + 43}" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="11.5" font-weight="700">${svc.ar || ''}</text>`).join('')}
                  <path d="M180 51 L275 88" stroke="var(--indigo)" stroke-width="2.2" class="dash-flow" />
                  <path d="M180 119 L275 119" stroke="var(--indigo)" stroke-width="2.2" class="dash-flow" />
                  <path d="M180 187 L275 150" stroke="var(--indigo)" stroke-width="2.2" class="dash-flow" />
                  <path d="M465 88 L560 51" stroke="var(--emerald)" stroke-width="2.2" class="dash-flow" />
                  <path d="M465 119 L560 119" stroke="var(--emerald)" stroke-width="2.2" class="dash-flow" />
                  <path d="M465 150 L560 187" stroke="var(--emerald)" stroke-width="2.2" class="dash-flow" />
                  <circle data-role="soa-packet" cx="180" cy="119" r="9" fill="var(--amber)" opacity="0" />
                </svg>
                <div data-role="soa-log" style="font-size:0.86rem; color:var(--text-muted); font-weight:700; min-height:22px; display:flex; align-items:center; gap:6px;">${s.initialLogHtml || ''}</div>
              </div>
            </div>`;
        },

        simulator(s, idx) {
          const btns = s.buttons || {};
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body" data-role="sim-demo">
              <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="demo-btn" data-role="sim-add">${icon('plus', 'sm')} <span>${btns.addLoad || 'Load'}</span></button>
                  <button type="button" class="demo-btn secondary" data-role="sim-sub">${icon('minus', 'sm')} <span>${btns.reduceLoad || 'Reduce'}</span></button>
                  <button type="button" class="demo-btn danger" data-role="sim-reset">${icon('rotateCcw', 'sm')} <span>${btns.reset || 'Reset'}</span></button>
                </div>
                <span class="badge-en badge-emerald" data-role="sim-status">SYSTEM HEALTHY</span>
              </div>
              <div class="sim-nodes" data-role="sim-nodes">
                ${(s.nodes || []).map((n, i) => `
                  <button type="button" class="node-card" data-node="${i}">
                    <span class="node-status-dot"></span>
                    <strong class="en">${n.name}</strong>
                    <span style="font-size:0.78rem; color:var(--text-muted);" data-role="state">شغّال ${n.lang || ''}</span>
                    <div class="node-load-bar"><div class="node-load-fill" data-role="bar"></div></div>
                    <span class="en" style="font-size:0.82rem;" data-role="load">25% load</span>
                  </button>`).join('')}
              </div>
              <div class="sim-metrics">
                <div class="metric-pill"><span>المستخدمين النشطين</span><strong data-role="m-users">${s.initialUsers || 800}</strong></div>
                <div class="metric-pill"><span>الـ <span class="en">Nodes</span> الشغّالة</span><strong data-role="m-active">0 / 0</strong></div>
                <div class="metric-pill"><span>الاستجابة <span class="en">Latency</span></span><strong data-role="m-latency">0 ms</strong></div>
                <div class="metric-pill"><span>الإنتاجية <span class="en">Throughput</span></span><strong data-role="m-throughput">0 req/s</strong></div>
              </div>
              <div class="callout" data-role="sim-message"></div>
            </div>`;
        },

        recap(s, idx) {
          const hasQuiz = data.quiz && Array.isArray(data.quiz.questions) && data.quiz.questions.length > 0;
          return `
            ${renderMeta(s, idx)}
            ${renderHeading(s)}
            <div class="slide-body">
              <div class="recap-list">
                ${(s.itemsHtml || []).map((it) => `<div class="recap-item"><span class="recap-check">${icon('check', 'sm')}</span><span>${it}</span></div>`).join('')}
              </div>
              <div class="callout" style="justify-content:space-between; flex-wrap:wrap;">
                <span style="display:inline-flex; align-items:center; gap:10px;">
                  <span class="callout-icon">${icon('film', 'md')}</span>
                  <span>${s.nextTeaserHtml || ''}</span>
                </span>
                ${hasQuiz ? `<button type="button" class="demo-btn" data-role="open-quiz">${icon('clipboardCheck', 'sm')} <span>${data.quiz.buttonLabel || 'ابدأ الكويز'}</span></button>` : ''}
              </div>
            </div>`;
        },

        custom(s, idx) {
          return `${renderMeta(s, idx)}${renderHeading(s)}<div class="slide-body">${s.html || ''}</div>`;
        },
      };

      data.slides.forEach((s, idx) => {
        const sec = document.createElement('section');
        sec.className = 'slide' + (idx === 0 ? ' active' : '');
        sec.dataset.title = s.title || `شريحة ${idx + 1}`;
        sec.dataset.notes = s.notes || '';
        const fn = renderers[s.type] || renderers.custom;
        sec.innerHTML = fn(s, idx);
        deckEl.appendChild(sec);
      });

      const slides = Array.from(deckEl.querySelectorAll('.slide'));
      const total = slides.length;
      let current = 0;

      const btnPrev = document.getElementById('btnPrev');
      const btnNext = document.getElementById('btnNext');
      const counter = document.getElementById('slideCounter');
      const progressFill = document.getElementById('progressFill');
      const progressBar = document.getElementById('progressBar');
      const btnNotes = document.getElementById('btnNotes');
      const btnCloseNotes = document.getElementById('btnCloseNotes');
      const notesDrawer = document.getElementById('notesDrawer');
      const notesText = document.getElementById('notesText');
      const notesSlideNum = document.getElementById('notesSlideNum');
      const btnTheme = document.getElementById('btnTheme');
      const themeIcon = document.getElementById('themeIcon');
      const themeLabel = document.getElementById('themeLabel');
      const btnFullscreen = document.getElementById('btnFullscreen');
      const overviewDialog = document.getElementById('overviewDialog');
      const overviewGrid = document.getElementById('overviewGrid');
      const btnOverview = document.getElementById('btnOverview');
      const btnCloseOverview = document.getElementById('btnCloseOverview');
      const quizDialog = document.getElementById('quizDialog');
      const quizHeading = document.getElementById('quizHeading');
      const quizContainer = document.getElementById('quizContainer');
      const quizScore = document.getElementById('quizScore');
      const btnResetQuiz = document.getElementById('btnResetQuiz');
      const btnCloseQuiz = document.getElementById('btnCloseQuiz');

      progressBar.setAttribute('aria-valuemax', String(total));
      btnPrev.innerHTML = `${icon('arrowRight', 'sm')} <span>${ui.prevBtn || 'السابق'}</span>`;

      function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const isLight = theme === 'light';
        if (themeIcon) themeIcon.innerHTML = icon(isLight ? 'moon' : 'sun', 'sm');
        if (themeLabel) themeLabel.textContent = isLight ? (ui.themeDark || 'داكن') : (ui.themeLight || 'فاتح');
        try { localStorage.setItem(themeKey, theme); } catch {}
      }
      if (btnTheme) {
        applyTheme(data.defaultTheme || 'light');
        try {
          const saved = localStorage.getItem(themeKey);
          if (saved === 'light' || saved === 'dark') applyTheme(saved);
        } catch {}
        btnTheme.addEventListener('click', () => {
          applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
        });
      } else {
        applyTheme(data.defaultTheme || 'light');
      }

      function goTo(index) {
        const clamped = Math.max(0, Math.min(total - 1, index));
        slides[current].classList.remove('active');
        current = clamped;
        slides[current].classList.add('active');
        slides[current].scrollTop = 0;

        counter.innerHTML = `<span dir="ltr">${current + 1}</span> / <span dir="ltr">${total}</span>`;
        progressFill.style.width = `${((current + 1) / total) * 100}%`;
        progressBar.setAttribute('aria-valuenow', String(current + 1));

        btnPrev.disabled = current === 0;
        btnNext.disabled = current === total - 1;
        btnNext.innerHTML = current === total - 1
          ? `<span>${ui.finishBtn || 'انتهت الحلقة'}</span> ${icon('check', 'sm')}`
          : `<span>${ui.nextBtn || 'التالي'}</span> ${icon('arrowLeft', 'sm')}`;

        notesSlideNum.textContent = String(current + 1);
        notesText.textContent = slides[current].dataset.notes || '';
        overviewGrid.querySelectorAll('.overview-item').forEach((item, i) => {
          const idx = item.dataset.slideIdx !== undefined ? Number(item.dataset.slideIdx) : i;
          item.classList.toggle('current', idx === current);
        });
      }

      btnPrev.addEventListener('click', () => goTo(current - 1));
      btnNext.addEventListener('click', () => goTo(current + 1));

      function toggleNotes(force) {
        const open = typeof force === 'boolean' ? force : !notesDrawer.classList.contains('open');
        notesDrawer.classList.toggle('open', open);
        btnNotes.setAttribute('aria-pressed', String(open));
      }
      btnNotes.addEventListener('click', () => toggleNotes());
      btnCloseNotes.addEventListener('click', () => toggleNotes(false));

      btnFullscreen.addEventListener('click', () => {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      });

      function openOverview() {
        overviewGrid.innerHTML = '';
        const hasCategories = data.slides.some((s) => Boolean(s.category));

        if (!hasCategories) {
          overviewGrid.className = 'overview-grid';
          slides.forEach((slide, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'overview-item' + (i === current ? ' current' : '');
            btn.innerHTML = `<span class="ov-num">${String(i + 1).padStart(2, '0')}</span><span class="ov-title">${slide.dataset.title}</span>`;
            btn.addEventListener('click', () => { goTo(i); overviewDialog.close(); });
            overviewGrid.appendChild(btn);
          });
          overviewDialog.showModal();
          return;
        }

        overviewGrid.className = 'overview-tree';
        const groups = [];
        const map = new Map();
        data.slides.forEach((s, i) => {
          const catName = s.category || 'عام';
          if (!map.has(catName)) {
            const g = { name: catName, icon: s.categoryIcon || 'layers', items: [] };
            map.set(catName, g);
            groups.push(g);
          }
          map.get(catName).items.push({ index: i, title: s.title || `شريحة ${i + 1}` });
        });

        groups.forEach((group, gi) => {
          const containsCurrent = group.items.some((it) => it.index === current);
          const section = document.createElement('div');
          section.className = 'toc-category open' + (containsCurrent ? ' has-current' : '');

          const head = document.createElement('button');
          head.type = 'button';
          head.className = 'toc-cat-head';
          head.setAttribute('aria-expanded', 'true');
          head.innerHTML = `
            <span class="toc-cat-title">
              <span class="toc-cat-icon">${icon(group.icon, 'sm')}</span>
              <span class="toc-cat-index">${String(gi + 1).padStart(2, '0')}</span>
              <span>${group.name}</span>
            </span>
            <span class="toc-cat-meta">
              <span class="toc-cat-count">${group.items.length}</span>
              <span class="toc-chevron" aria-hidden="true">▾</span>
            </span>`;

          const list = document.createElement('div');
          list.className = 'toc-sub-list';

          group.items.forEach((it) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'overview-item toc-sub-item' + (it.index === current ? ' current' : '');
            btn.dataset.slideIdx = String(it.index);
            btn.innerHTML = `
              <span class="ov-num">${String(it.index + 1).padStart(2, '0')}</span>
              <span class="ov-title">${it.title}</span>`;
            btn.addEventListener('click', () => { goTo(it.index); overviewDialog.close(); });
            list.appendChild(btn);
          });

          head.addEventListener('click', () => {
            const isOpen = section.classList.toggle('open');
            head.setAttribute('aria-expanded', String(isOpen));
          });

          section.appendChild(head);
          section.appendChild(list);
          overviewGrid.appendChild(section);
        });

        overviewDialog.showModal();
      }
      btnOverview.addEventListener('click', openOverview);
      btnCloseOverview.addEventListener('click', () => overviewDialog.close());

      [overviewDialog, quizDialog].forEach((dlg) => {
        dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
      });

      document.addEventListener('keydown', (e) => {
        if (overviewDialog.open || quizDialog.open) return;
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        const isRtl = document.documentElement.dir === 'rtl';
        switch (e.key) {
          case 'ArrowLeft': e.preventDefault(); goTo(current + (isRtl ? 1 : -1)); break;
          case 'ArrowRight': e.preventDefault(); goTo(current + (isRtl ? -1 : 1)); break;
          case 'PageDown': e.preventDefault(); goTo(current + 1); break;
          case 'PageUp': e.preventDefault(); goTo(current - 1); break;
          case 'Home': e.preventDefault(); goTo(0); break;
          case 'End': e.preventDefault(); goTo(total - 1); break;
        }
      });

      let touchStartX = null;
      deckEl.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0]?.clientX ?? null; }, { passive: true });
      deckEl.addEventListener('touchend', (e) => {
        if (touchStartX === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 55) {
          const isRtl = document.documentElement.dir === 'rtl';
          goTo(current + ((dx > 0) === isRtl ? 1 : -1));
        }
      }, { passive: true });

      slides.forEach((sec, idx) => {
        const s = data.slides[idx];

        if (s.type === 'interactive-cards') {
          const grid = sec.querySelector('[data-role="char-grid"]');
          const titleEl = sec.querySelector('[data-role="char-title"]');
          const textEl = sec.querySelector('[data-role="char-text"]');
          const tipEl = sec.querySelector('[data-role="char-tip"]');
          grid.querySelectorAll('[data-char]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const item = s.items[Number(btn.dataset.char)];
              grid.querySelectorAll('[data-char]').forEach((b) => b.classList.remove('selected'));
              btn.classList.add('selected');
              titleEl.textContent = item.detailTitle || '';
              textEl.textContent = ' ' + (item.detailText || '');
              tipEl.textContent = item.detailTip || '';
            });
          });
        }

        if (s.type === 'dao-examples' && s.demo?.targets?.length) {
          let dbIdx = 0;
          const d = s.demo;
          const btn = sec.querySelector('[data-role="dao-switch"]');
          const card = sec.querySelector('[data-role="dao-card"]');
          const nameEl = sec.querySelector('[data-role="dao-name"]');
          const typeEl = sec.querySelector('[data-role="dao-type"]');
          const capEl = sec.querySelector('[data-role="dao-caption"]');
          btn.addEventListener('click', () => {
            dbIdx = (dbIdx + 1) % d.targets.length;
            const db = d.targets[dbIdx];
            nameEl.textContent = db.name;
            typeEl.textContent = db.type;
            card.style.borderColor = db.color;
            card.style.background = db.bg;
            capEl.innerHTML = (d.switchCaptionTemplate || '{name}').replace('{name}', db.name);
          });
        }

        if (s.type === 'layered' && s.layers?.length) {
          const stack = sec.querySelector('[data-role="layer-stack"]');
          const infoBox = sec.querySelector('[data-role="layer-info"]');
          const badgeEl = sec.querySelector('[data-role="layer-badge"]');
          const titleEl = sec.querySelector('[data-role="layer-title"]');
          const descEl = sec.querySelector('[data-role="layer-desc"]');
          const exEl = sec.querySelector('[data-role="layer-example"]');
          stack.querySelectorAll('[data-layer]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const info = s.layers[Number(btn.dataset.layer)];
              stack.querySelectorAll('[data-layer]').forEach((b) => b.classList.remove('active'));
              btn.classList.add('active');
              badgeEl.textContent = info.infoBadge || '';
              titleEl.textContent = info.infoTitle || '';
              descEl.textContent = info.infoDesc || '';
              exEl.textContent = info.infoExample || '';
              infoBox.style.borderColor = info.color || 'var(--cyan)';
              exEl.style.color = info.color || 'var(--cyan)';
            });
          });
        }

        if (s.type === 'soa' && s.routes?.length) {
          const btn = sec.querySelector('[data-role="soa-send"]');
          const packet = sec.querySelector('[data-role="soa-packet"]');
          const log = sec.querySelector('[data-role="soa-log"]');
          let busy = false;
          let rIdx = 0;
          btn.addEventListener('click', () => {
            if (busy) return;
            busy = true;
            const r = s.routes[rIdx % s.routes.length];
            rIdx++;
            log.textContent = s.sendingLog || 'جاري إرسال الرسالة';
            packet.setAttribute('opacity', '1');
            const waypoints = [
              r.from,
              [275, r.from[1] < 119 ? 88 : r.from[1] > 119 ? 150 : 119],
              [370, 119],
              [465, r.to[1] < 119 ? 88 : r.to[1] > 119 ? 150 : 119],
              r.to,
            ];
            const start = performance.now();
            const totalMs = 950;
            function tick(now) {
              const t = Math.min(1, (now - start) / totalMs);
              const scaled = t * (waypoints.length - 1);
              const step = Math.min(waypoints.length - 2, Math.floor(scaled));
              const localT = scaled - step;
              packet.setAttribute('cx', (waypoints[step][0] + (waypoints[step + 1][0] - waypoints[step][0]) * localT).toFixed(1));
              packet.setAttribute('cy', (waypoints[step][1] + (waypoints[step + 1][1] - waypoints[step][1]) * localT).toFixed(1));
              if (t < 1) requestAnimationFrame(tick);
              else {
                log.innerHTML = `${icon('checkCircle', 'sm')} <span>${r.label}</span>`;
                log.style.color = 'var(--emerald)';
                setTimeout(() => { packet.setAttribute('opacity', '0'); busy = false; }, 350);
              }
            }
            requestAnimationFrame(tick);
          });
        }

        if (s.type === 'simulator' && s.nodes?.length) {
          const count = s.nodes.length;
          let nodeUp = s.nodes.map(() => true);
          let users = s.initialUsers || 800;
          const minU = s.minUsers || 400;
          const maxU = s.maxUsers || 3600;
          const stepU = s.stepUsers || 400;
          const cap = s.perNodeCapacity || 800;

          const nodesWrap = sec.querySelector('[data-role="sim-nodes"]');
          const mUsers = sec.querySelector('[data-role="m-users"]');
          const mActive = sec.querySelector('[data-role="m-active"]');
          const mLatency = sec.querySelector('[data-role="m-latency"]');
          const mThroughput = sec.querySelector('[data-role="m-throughput"]');
          const statusBadge = sec.querySelector('[data-role="sim-status"]');
          const msgEl = sec.querySelector('[data-role="sim-message"]');

          function renderSim() {
            const upCount = nodeUp.filter(Boolean).length;
            const perNodeUsers = upCount > 0 ? users / upCount : users;
            const loadPct = upCount > 0 ? Math.min(100, Math.round((perNodeUsers / cap) * 100)) : 0;

            nodesWrap.querySelectorAll('.node-card').forEach((card, i) => {
              const isUp = nodeUp[i];
              card.classList.toggle('down', !isUp);
              card.querySelector('[data-role="state"]').textContent = isUp ? `شغّال ${s.nodes[i].lang || ''}` : 'متوقف';
              const bar = card.querySelector('[data-role="bar"]');
              bar.style.width = isUp ? `${loadPct}%` : '0%';
              bar.classList.remove('warn', 'crit');
              if (loadPct >= 85) bar.classList.add('crit');
              else if (loadPct >= 60) bar.classList.add('warn');
              card.querySelector('[data-role="load"]').textContent = isUp ? `${loadPct}% load` : 'OFFLINE';
            });

            mUsers.textContent = users.toLocaleString('en-US');
            mActive.textContent = `${upCount} / ${count}`;

            if (upCount === 0) {
              mLatency.textContent = '∞';
              mThroughput.textContent = '0 req/s';
              statusBadge.textContent = 'SYSTEM DOWN';
              statusBadge.className = 'badge-en badge-rose';
              msgEl.innerHTML = `<span class="callout-icon" style="color:var(--rose);">${icon('xCircle', 'md')}</span><span>كل الـ <span class="en">Nodes</span> وقعت اضغط على أي <span class="en">Node</span> لإعادتها للخدمة</span>`;
            } else {
              const latency = Math.round(22 + (perNodeUsers / 18) * (loadPct >= 85 ? 1.9 : 1));
              const throughput = Math.min(upCount * 850, users * 2);
              mLatency.textContent = `${latency} ms`;
              mThroughput.textContent = `${throughput.toLocaleString('en-US')} req/s`;

              if (upCount === count && loadPct < 75) {
                statusBadge.textContent = 'SYSTEM HEALTHY';
                statusBadge.className = 'badge-en badge-emerald';
                msgEl.innerHTML = `<span class="callout-icon" style="color:var(--emerald);">${icon('checkCircle', 'md')}</span><span>السيستم متماسك وموزّع بالتساوي عبر ${count} <span class="en">Nodes</span> مختلفة في أنظمة التشغيل واللغات <span class="en">Heterogeneous</span></span>`;
              } else if (loadPct >= 85) {
                statusBadge.textContent = 'HIGH LOAD';
                statusBadge.className = 'badge-en badge-amber';
                msgEl.innerHTML = `<span class="callout-icon" style="color:var(--amber);">${icon('alertTriangle', 'md')}</span><span>الخدمة شغّالة بدون انقطاع لكن الحمل عالي ${loadPct}% وقت إضافة <span class="en">Nodes</span> جديدة <span class="en">Scale Out</span></span>`;
              } else {
                statusBadge.textContent = 'FAULT-TOLERANT ACTIVE';
                statusBadge.className = 'badge-en';
                msgEl.innerHTML = `<span class="callout-icon">${icon('shield', 'md')}</span><span>رغم توقّف ${count - upCount} <span class="en">Node</span> السيستم مكمل شغل بدون انقطاع وبـ ${upCount} <span class="en">Nodes</span> متبقية</span>`;
              }
            }
          }

          nodesWrap.querySelectorAll('.node-card').forEach((card) => {
            card.addEventListener('click', () => { const i = Number(card.dataset.node); nodeUp[i] = !nodeUp[i]; renderSim(); });
          });
          sec.querySelector('[data-role="sim-add"]').addEventListener('click', () => { users = Math.min(maxU, users + stepU); renderSim(); });
          sec.querySelector('[data-role="sim-sub"]').addEventListener('click', () => { users = Math.max(minU, users - stepU); renderSim(); });
          sec.querySelector('[data-role="sim-reset"]').addEventListener('click', () => { nodeUp = s.nodes.map(() => true); users = s.initialUsers || 800; renderSim(); });
          renderSim();
        }
      });

      if (data.quiz && Array.isArray(data.quiz.questions) && data.quiz.questions.length > 0) {
        const qCfg = data.quiz;
        quizHeading.innerHTML = `${icon('clipboardCheck', 'md')} <span>${qCfg.title || 'كويز سريع'}</span>`;
        btnResetQuiz.innerHTML = `${icon('rotateCcw', 'sm')} <span>${qCfg.resetLabel || 'أعد المحاولة'}</span>`;

        function renderQuiz() {
          const answered = {};
          quizScore.textContent = qCfg.promptText || '';
          quizContainer.innerHTML = '';
          qCfg.questions.forEach((item, qi) => {
            const box = document.createElement('div');
            box.className = 'quiz-q';
            const h3 = document.createElement('h3');
            h3.textContent = item.q;
            box.appendChild(h3);

            const opts = document.createElement('div');
            opts.className = 'quiz-options';
            const fb = document.createElement('div');
            fb.className = 'quiz-feedback';

            item.options.forEach((optText, oi) => {
              const b = document.createElement('button');
              b.type = 'button';
              b.className = 'quiz-opt';
              b.textContent = optText;
              b.addEventListener('click', () => {
                if (answered[qi] !== undefined) return;
                answered[qi] = oi === item.answer;
                opts.querySelectorAll('.quiz-opt').forEach((ob, idx) => {
                  if (idx === item.answer) ob.classList.add('correct');
                  else if (idx === oi) ob.classList.add('wrong');
                });
                fb.style.color = answered[qi] ? 'var(--emerald)' : 'var(--rose)';
                fb.innerHTML = answered[qi]
                  ? `${icon('checkCircle', 'sm')} <span>${item.explain}</span>`
                  : `${icon('xCircle', 'sm')} <span>مش دي ${item.explain}</span>`;
                const score = Object.values(answered).filter(Boolean).length;
                quizScore.textContent = `${qCfg.scoreLabel || 'النتيجة'} ${score} / ${qCfg.questions.length}`;
              });
              opts.appendChild(b);
            });
            box.appendChild(opts);
            box.appendChild(fb);
            quizContainer.appendChild(box);
          });
        }

        document.querySelectorAll('[data-role="open-quiz"]').forEach((btn) => {
          btn.addEventListener('click', () => { renderQuiz(); quizDialog.showModal(); });
        });
        btnResetQuiz.addEventListener('click', renderQuiz);
      }
      btnCloseQuiz.addEventListener('click', () => quizDialog.close());

      goTo(0);
  }

  // Expose safe initializer & auto-boot
  window.initDeckMaster = initDeck;

  function boot() {
    // إذا كانت الصفحة الفرعية حمّلت episode-X-data.js مسبقاً
    if (window.DECK_DATA) {
      initDeck('inline');
      return;
    }
    // دعم الفتح عبر ?ep=episode-6-data.js على master.html
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('ep') || '';
    const isSafeLocalJs = /^[a-zA-Z0-9_-][a-zA-Z0-9._-]*\.js$/.test(requested) && !requested.includes('..');
    const fallbackFile = (window.DECK_MASTER_CONFIG && window.DECK_MASTER_CONFIG.defaultDataFile) || '';
    const targetFile = isSafeLocalJs ? requested : fallbackFile;

    if (!targetFile) {
      initDeck('', false);
      return;
    }
    const s = document.createElement('script');
    s.src = targetFile;
    s.async = false;
    s.onload = () => initDeck(targetFile);
    s.onerror = () => initDeck(targetFile, true);
    document.body.appendChild(s);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
