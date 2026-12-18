// Theme Toggle & Scroll Progress Bar
(function() {
  // Initialize theme
  const savedTheme = localStorage.getItem('skin-scanner-theme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
  }
  
  // Toggle theme
  const toggleBtn = document.querySelector('.theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function() {
      document.body.classList.toggle('light-mode');
      const isDark = !document.body.classList.contains('light-mode');
      localStorage.setItem('skin-scanner-theme', isDark ? 'dark' : 'light');
      updateToggleIcon();
    });
  }
  
  function updateToggleIcon() {
    const darkIcon = document.querySelector('.toggle-icon-dark');
    const lightIcons = document.querySelectorAll('.toggle-icon-light');
    const isDark = !document.body.classList.contains('light-mode');
    
    if (isDark) {
      darkIcon?.classList.add('active');
      lightIcons.forEach(icon => icon.classList.remove('active'));
    } else {
      darkIcon?.classList.remove('active');
      lightIcons[1]?.classList.add('active');
    }
  }
  
  updateToggleIcon();
  
  // Scroll Progress Bar
  const progressBar = document.querySelector('.scroll-progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', function() {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / scrollHeight) * 100;
      progressBar.style.width = scrolled + '%';
    });
  }
})();
