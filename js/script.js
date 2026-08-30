// 打字机效果（增加元素存在性检查）
(function() {
  var el = document.getElementById('typer');
  if (!el) return;

  var lines = [
    'POSC 是一个公益、开源的技术研究社区。',
    '我们研究 PenOS 系统机制，开发第三方 miniapp。',
    '探索阿尔法蛋、科大讯飞等智能硬件的更多可能性。',
    '让设备物尽其用。仅供学习与技术探讨。',
    '海内存知己，天涯若比邻。'
  ];
  var li = 0, ci = 0, del = false;

  function tick() {
    var s = lines[li];
    if (!del) {
      el.textContent = s.slice(0, ++ci);
      if (ci === s.length) {
        if (li === lines.length - 1) return;
        del = true;
        return setTimeout(tick, 1800);
      }
      return setTimeout(tick, 70);
    } else {
      el.textContent = s.slice(0, --ci);
      if (ci === 0) {
        del = false;
        li++;
      }
      setTimeout(tick, del ? 25 : 400);
    }
  }
  tick();
})();

// 主题切换
(function() {
  var btn = document.getElementById('theme-btn');
  if (!btn) return;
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

// GitHub 仓库加载（增加容器存在性检查）
(function() {
  var container = document.getElementById('repo-container');
  if (!container) return;
  var org = 'penosext';
  var apiUrl = 'https://api.github.com/orgs/' + org + '/repos?sort=updated&per_page=20';
  
  var blockedRepos = ['youdao-pen-loli', 'YDpen-3rd-applist'];

  fetch(apiUrl)
    .then(function(response) {
      if (!response.ok) {
        throw new Error('GitHub API 响应异常: ' + response.status);
      }
      return response.json();
    })
    .then(function(data) {
      if (!Array.isArray(data) || data.length === 0) {
        container.innerHTML = `
          <div class="repo-loading">
            <span class="material-icons status-icon">auto_awesome</span>
            <span>该组织暂无公开仓库</span>
          </div>`;
        return;
      }

      var filteredData = data.filter(function(repo) {
        return !blockedRepos.includes(repo.name);
      });

      if (filteredData.length === 0) {
        container.innerHTML = `
          <div class="repo-loading">
            <span class="material-icons status-icon">auto_awesome</span>
            <span>暂无可见的公开仓库</span>
          </div>`;
        return;
      }

      var html = '';
      filteredData.forEach(function(repo) {
        var desc = repo.description || '暂无描述';
        if (desc.length > 120) desc = desc.slice(0, 120) + '…';
        var starCount = repo.stargazers_count || 0;
        var lang = repo.language || '';
        var langBadge = lang ? '<span style="margin-left:12px;font-size:12px;background:var(--ic-bg);padding:2px 10px;border-radius:99px;color:var(--dim);">' + lang + '</span>' : '';

        html += `
          <div class="card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <h3 style="font-size:18px;margin:0;">${repo.name}</h3>
              <span class="repo-star">
                <span class="material-icons">star</span> ${starCount}
              </span>
            </div>
            <div style="margin-bottom:10px;display:flex;align-items:center;flex-wrap:wrap;gap:4px;">
              <span class="badge" style="margin-bottom:0;">public</span>
              ${langBadge}
            </div>
            <p>${desc}</p>
            <a class="link" href="${repo.html_url}" target="_blank">${repo.html_url}</a>
          </div>
        `;
      });

      container.innerHTML = html;
    })
    .catch(function(err) {
      container.innerHTML = `
        <div class="repo-error">
          <span class="material-icons status-icon">warning</span>
          <span>无法加载仓库：${err.message}</span>
        </div>`;
      console.warn('GitHub API 加载失败:', err);
    });
})();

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