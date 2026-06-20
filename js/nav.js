/* ============================================================
   CINEVAULT — nav.js
   Injects sidebar + topbar into every page, keeps DRY
   ============================================================ */

(function () {

// ===== POSTHOG =====
(function initPostHog() {
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://us.i.posthog.com/static/array.js';

  script.onload = () => {
    posthog.init(
      'phc_v4Ya8zkFoSMjDG5Zz5d6wm928hVNoTSWKdUtRJcJX3Bg',
      {
        api_host: 'https://us.i.posthog.com',
        capture_pageview: true,
        autocapture: true,
        persistence: 'localStorage'
      }
    );

    posthog.capture('page_loaded', {
      page: window.location.pathname,
      title: document.title
    });

    window.trackEvent = function(name, props = {}) {
      if (typeof posthog !== 'undefined') {
        posthog.capture(name, props);
      }
    };
  };

  document.head.appendChild(script);
})();

  const SIDEBAR_HTML = `
  <aside class="sidebar" role="navigation" aria-label="Main Navigation">
    <div class="sidebar-logo">
      <div class="logo-icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="m354-287 126-76 126 77-33-144 111-96-146-13-58-136-57 135-146 13 111 97-34 143ZM233-120l65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-350Z"/></svg>
      </div>
      <span class="logo-text">CineVault</span>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-label">Menu</div>
      <nav class="sidebar-nav">
        <a href="index.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#F5C518"><path d="M160-120v-480l320-240 320 240v480H560v-280H400v280H160Z"/></svg></span><span>Home</span>
        </a>
        <a href="discover.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#F5C518"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg></span><span>Discover</span>
        </a>
        <a href="watched.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-400q0-105 50-187t110-138q60-56 110-85.5l50-29.5v132q0 37 25 58.5t56 21.5q17 0 32.5-7t28.5-23l18-22q72 42 116 116.5T800-400q0 88-43 160.5T644-125q17-24 26.5-52.5T680-238q0-40-15-75.5T622-377L480-516 339-377q-29 29-44 64t-15 75q0 32 9.5 60.5T316-125q-70-42-113-114.5T160-400Zm320-4 85 83q17 17 26 38t9 45q0 49-35 83.5T480-120q-50 0-85-34.5T360-238q0-23 9-44.5t26-38.5l85-83Z"/></svg></span><span>Trending</span>
        </a>
      </nav>
    </div>

    <div class="sidebar-divider"></div>

    <div class="sidebar-section">
      <div class="sidebar-section-label">My Space</div>
      <nav class="sidebar-nav">
        <a href="watchlist.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m380-340 280-180-280-180v360Zm-60 220v-80H160q-33 0-56.5-23.5T80-280v-480q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v480q0 33-23.5 56.5T800-200H640v80H320ZM160-280h640v-480H160v480Zm0 0v-480 480Z"/></svg></span><span>Watchlist</span>
        </a>
        <a href="watched.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m424-312 282-282-56-56-226 226-114-114-56 56 170 170ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z"/></svg></span><span>Watched</span>
        </a>
        <a href="calendar.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z"/></svg></span><span>Calendar</span>
        </a>
        <a href="reviews.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m233-120 65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Z"/></svg></span><span>Reviews</span>
        </a>
        <a href="lists.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M348.5-291.5Q360-303 360-320t-11.5-28.5Q337-360 320-360t-28.5 11.5Q280-337 280-320t11.5 28.5Q303-280 320-280t28.5-11.5Zm0-160Q360-463 360-480t-11.5-28.5Q337-520 320-520t-28.5 11.5Q280-497 280-480t11.5 28.5Q303-440 320-440t28.5-11.5Zm0-160Q360-623 360-640t-11.5-28.5Q337-680 320-680t-28.5 11.5Q280-657 280-640t11.5 28.5Q303-600 320-600t28.5-11.5ZM440-280h240v-80H440v80Zm0-160h240v-80H440v80Zm0-160h240v-80H440v80ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Z"/></svg></span><span>Playlists</span>
        </a>
      </nav>
    </div>

    <div class="sidebar-divider"></div>

    <div class="sidebar-section">
      <div class="sidebar-section-label">Social</div>
      <nav class="sidebar-nav">
        <a href="friends.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M40-160v-112q0-34 17.5-62.5T104-378q62-31 126-46.5T360-440q66 0 130 15.5T616-378q29 15 46.5 43.5T680-272v112H40Zm720 0v-120q0-44-24.5-84.5T666-434q51 6 96 20.5t84 35.5q36 20 55 44.5t19 53.5v120H760ZM247-527q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47Zm466 0q-47 47-113 47-11 0-28-2.5t-28-5.5q27-32 41.5-71t14.5-81q0-42-14.5-81T544-792q14-5 28-6.5t28-1.5q66 0 113 47t47 113q0 66-47 113Z"/></svg></span><span>Friends</span>
        </a>
        <a href="notifications.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-200v-80h80v-280q0-83 50-147.5T420-792v-28q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v28q80 20 130 84.5T720-560v280h80v80H160ZM480-80q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80Z"/></svg></span><span>Notifications</span>
        </a>
      </nav>
    </div>

    <div class="sidebar-divider"></div>

    <div class="sidebar-section">
      <nav class="sidebar-nav">
        <a href="profile.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M234-276q51-39 114-61.5T480-360q69 0 132 22.5T726-276q35-41 54.5-93T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 59 19.5 111t54.5 93Zm146.5-204.5Q340-521 340-580t40.5-99.5Q421-720 480-720t99.5 40.5Q620-639 620-580t-40.5 99.5Q539-440 480-440t-99.5-40.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"/></svg></span><span>Profile</span>
        </a>
        <a href="settings.html">
          <span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm112-260q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Z"/></svg></span><span>Settings</span>
        </a>
      </nav>
    </div>

    <div class="sidebar-bottom">
      <a href="profile.html" class="user-widget" style="text-decoration:none;">
        <div class="user-avatar">R</div>
        <div class="user-info">
          <div class="user-name">Raneen</div>
          <div class="user-level">Level 12</div>
          <div class="user-xp-bar">
            <div class="user-xp-fill" id="sidebar-xp-fill" style="width:62%"></div>
          </div>
        </div>
      </a>
    </div>
  </aside>`;

  const TOPBAR_HTML = `
  <header class="topbar" role="banner">
    <div class="search-bar">
      <span class="search-icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="currentColor"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
      </span>
      <input type="search" placeholder="Search movies, shows, people…" id="global-search" autocomplete="off">
    </div>
    <div class="topbar-actions">
      <button class="icon-btn" title="Notifications" onclick="window.location='notifications.html'">
       <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-200v-80h80v-280q0-83 50-147.5T420-792v-28q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v28q80 20 130 84.5T720-560v280h80v80H160ZM480-80q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80Z"/></svg><span class="notif-badge"></span>
      </button>
      <button class="icon-btn" title="Add Movie" onclick="window.location='discover.html'" aria-label="Add Movie">
        <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="currentColor"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg>
      </button>
      <a href="profile.html">
        <div class="icon-btn" title="Profile" style="background:linear-gradient(135deg,var(--purple),var(--blue));color:#fff;font-weight:700;">R</div>
      </a>
    </div>
  </header>`;

  document.addEventListener('DOMContentLoaded', () => {
    // Inject sidebar
    const sidebarTarget = document.getElementById('sidebar-mount');
    if (sidebarTarget) sidebarTarget.innerHTML = SIDEBAR_HTML;

    // Inject topbar
    const topbarTarget = document.getElementById('topbar-mount');
    if (topbarTarget) topbarTarget.innerHTML = TOPBAR_HTML;

    // Global search redirect
    setTimeout(() => {
      const gs = document.getElementById('global-search');
      if (gs) {
        gs.addEventListener('keydown', e => {
          if (e.key === 'Enter' && gs.value.trim()) {
            window.location.href = `discover.html?q=${encodeURIComponent(gs.value.trim())}`;
          }
        });
      }
    }, 0);

    // Toast container
    if (!document.getElementById('toast-container')) {
      const tc = document.createElement('div');
      tc.id = 'toast-container';
      document.body.appendChild(tc);
    }
  });
})();
