// ── Profile + Auth header logic ────────────────────────────────────────────
(function () {
  const user = (function() {
    try {
      const local = JSON.parse(localStorage.getItem('skinnutrientsscanner-user') || 'null');
      if (local && local.email) return local;
      const sess = JSON.parse(sessionStorage.getItem('skinnutrientsscanner-user') || 'null');
      if (sess && sess.email) return sess;
    } catch(e) {
      console.error(e);
    }
    return null;
  })();
  const isGuest  = sessionStorage.getItem('skinnutrientsscanner-guest') === 'true';
  const curPage  = window.location.pathname.split('/').pop().toLowerCase();

  // ── Route Protection ──
  // If not logged in and not guest, redirect to login page (unless on home page index.html or login.html itself)
  if (!user && !isGuest && curPage !== 'login.html' && curPage !== 'index.html' && curPage !== '') {
    window.location.href = 'login.html';
    return;
  }

  const scans    = parseInt(localStorage.getItem('skinnutrientsscanner-scans') || '0', 10);
  const btn      = document.getElementById('profile-btn');
  const dropdown = document.getElementById('profile-dropdown');
  const headerRight = document.querySelector('.header-right');

  if (!btn || !dropdown || !headerRight) return;

  // ── Inject Login or Logout button into header-right ──
  const authBtn = document.createElement(user ? 'button' : 'a');
  authBtn.className = user ? 'btn-header-logout' : 'btn-header-login';

  if (user) {
    authBtn.textContent = '🚪 Logout';
    authBtn.addEventListener('click', () => {
      localStorage.removeItem('skinnutrientsscanner-user');
      sessionStorage.removeItem('skinnutrientsscanner-user');
      sessionStorage.removeItem('skinnutrientsscanner-guest');
      window.location.href = 'login.html';
    });
  } else {
    authBtn.href = 'login.html';
    authBtn.textContent = '🔑 Login';
  }

  // Insert before the scan button
  const scanBtn = headerRight.querySelector('.btn-scan');
  headerRight.insertBefore(authBtn, scanBtn);

  // ── Avatar initials ──
  const initials = user
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';
  btn.textContent = initials;

  // ── Dropdown content ──
  if (user) {
    dropdown.innerHTML = `
      <div class="profile-drop-header">
        <div class="profile-avatar-lg">${initials}</div>
        <div>
          <div class="profile-drop-name">${user.name}</div>
          <div class="profile-drop-role">Skin Nutrients Scanner Member</div>
        </div>
      </div>
      <div class="profile-drop-body">
        <div class="profile-info-row">
          <div class="profile-info-icon">✉️</div>
          <div>
            <div class="profile-info-label">Email</div>
            <div class="profile-info-value">${user.email}</div>
          </div>
        </div>
        <div class="profile-info-row">
          <div class="profile-info-icon">📱</div>
          <div>
            <div class="profile-info-label">Phone</div>
            <div class="profile-info-value">${user.phone || 'Not provided'}</div>
          </div>
        </div>
        <div class="profile-stats-row">
          <div class="profile-stat-box">
            <div class="profile-stat-num">${scans}</div>
            <div class="profile-stat-label">Scans done</div>
          </div>
          <div class="profile-stat-box">
            <div class="profile-stat-num">8</div>
            <div class="profile-stat-label">Nutrients in DB</div>
          </div>
        </div>
      </div>
      <div class="profile-drop-footer">
        <button class="btn-profile-action btn-edit-profile" id="btn-edit-profile">✏️ Edit Profile</button>
        <button class="btn-profile-action btn-logout" id="btn-logout">🚪 Log out</button>
      </div>
    `;

    dropdown.querySelector('#btn-logout').addEventListener('click', () => {
      localStorage.removeItem('skinnutrientsscanner-user');
      sessionStorage.removeItem('skinnutrientsscanner-user');
      sessionStorage.removeItem('skinnutrientsscanner-guest');
      window.location.href = 'login.html';
    });

    dropdown.querySelector('#btn-edit-profile').addEventListener('click', () => {
      const newName  = prompt('Enter new name:', user.name);
      const newPhone = prompt('Enter new phone:', user.phone || '');
      if (newName && newName.trim()) {
        user.name  = newName.trim();
        user.phone = newPhone ? newPhone.trim() : user.phone;
        
        // Save back to active session store
        if (localStorage.getItem('skinnutrientsscanner-user')) {
          localStorage.setItem('skinnutrientsscanner-user', JSON.stringify(user));
        } else {
          sessionStorage.setItem('skinnutrientsscanner-user', JSON.stringify(user));
        }

        // Also update the registered account details permanently
        const accounts = JSON.parse(localStorage.getItem('skinnutrientsscanner-accounts') || '{}');
        if (accounts[user.email.toLowerCase()]) {
          accounts[user.email.toLowerCase()].name = user.name;
          accounts[user.email.toLowerCase()].phone = user.phone;
          localStorage.setItem('skinnutrientsscanner-accounts', JSON.stringify(accounts));
        }

        location.reload();
      }
    });

  } else {
    dropdown.innerHTML = `
      <div class="profile-drop-header">
        <div class="profile-avatar-lg">👤</div>
        <div>
          <div class="profile-drop-name">Guest User</div>
          <div class="profile-drop-role">Not signed in</div>
        </div>
      </div>
      <div class="profile-guest-msg">
        <p>Sign in to save your scan history and profile.</p>
        <br/>
        <a href="login.html">Sign in / Create account →</a>
      </div>
    `;
  }

  // Toggle dropdown
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });
  document.addEventListener('click', () => dropdown.classList.remove('open'));
  dropdown.addEventListener('click', (e) => e.stopPropagation());
})();
