document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("theme-btn");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
    });
  }
});
// 监听滚动：向下滑动隐藏导航栏，向上滑动自动弹出
(function() {
  var navbar = document.getElementById('navbar');
  if (!navbar) return;

  var lastScrollTop = 0;
  var threshold = 10;

  window.addEventListener('scroll', function() {
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop <= 50) {
      navbar.classList.remove('nav-hidden');
      lastScrollTop = scrollTop;
      return;
    }

    if (Math.abs(lastScrollTop - scrollTop) >= threshold) {
      if (scrollTop > lastScrollTop) {
        navbar.classList.add('nav-hidden');
      } else {
        navbar.classList.remove('nav-hidden');
      }
      lastScrollTop = scrollTop;
    }
  }, { passive: true });
})();
// 主题切换
(function() {
  var btn = document.getElementById('theme-btn');
  var root = document.documentElement;

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    var icon = btn.querySelector('.material-icons');
    if (icon) {
      icon.textContent = t === 'light' ? 'light_mode' : 'dark_mode';
    }
    try { localStorage.setItem('posc-theme', t); } catch (_) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('posc-theme'); } catch (_) {}
  if (!saved) {
    saved = (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  }
  applyTheme(saved);

  btn.onclick = function() {
    var current = root.getAttribute('data-theme');
    applyTheme(current === 'light' ? 'dark' : 'light');
  };
})();