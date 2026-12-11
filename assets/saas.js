// BooDoo SaaS Starter — Client-Side State & Interactions
const THEME_KEY = 'boodoo_saas_theme';
const SIDEBAR_KEY = 'boodoo_saas_sidebar_collapsed';

export function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-boodoo-theme', saved);
  document.documentElement.setAttribute('data-bs-theme', saved);
  updateThemeButtons(saved);

  document.querySelectorAll('[data-saas-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-boodoo-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-boodoo-theme', next);
      document.documentElement.setAttribute('data-bs-theme', next);
      localStorage.setItem(THEME_KEY, next);
      updateThemeButtons(next);
    });
  });
}

function updateThemeButtons(theme) {
  document.querySelectorAll('[data-saas-theme-toggle]').forEach((btn) => {
    const label = btn.querySelector('.saas-theme-label');
    const text = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    if (label) {
      label.textContent = text;
    } else {
      btn.textContent = text;
    }
    btn.setAttribute('title', `Switch to ${text}`);
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
  });
}

export function showToast(message) {
  const existing = document.querySelector('.saas-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'saas-toast';
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

export function initUsageMeters() {
  document.querySelectorAll('[data-boodoo="usage-meter"]').forEach((meter) => {
    const used = Number(meter.dataset.boodooUsed || 0);
    const limit = Number(meter.dataset.boodooLimit || 100);
    const pct = Math.min(100, Math.max(0, Math.round((used / limit) * 100)));
    const fill = meter.querySelector('.usage-meter__fill');
    if (fill) fill.style.width = `${pct}%`;
  });
}

export function initApiKeyFields() {
  document.querySelectorAll('[data-boodoo="api-key-field"]').forEach((field) => {
    const input = field.querySelector('.api-key-field__input');
    const toggleBtn = field.querySelector('[data-boodoo-toggle="visibility"]');
    const copyBtn = field.querySelector('[data-boodoo-copy]');

    if (toggleBtn && input) {
      toggleBtn.addEventListener('click', () => {
        const isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        const label = isHidden ? 'Hide' : 'Show';
        toggleBtn.setAttribute('aria-label', label);
        toggleBtn.setAttribute('title', label);
        const icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.className = isHidden ? 'hi-hide' : 'hi-eye';
        } else {
          toggleBtn.textContent = label;
        }
      });
    }

    if (copyBtn && input) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(input.value);
          showToast('API key copied to clipboard');
        } catch {
          showToast('Copied API key');
        }
      });
    }
  });
}

export function initNotificationCenters() {
  document.querySelectorAll('[data-boodoo="notification-center"]').forEach((center) => {
    const trigger = center.querySelector('.notification-center__trigger');
    const panel = center.querySelector('.notification-center__panel');
    const badge = center.querySelector('.notification-center__badge');
    const markAll = center.querySelector('[data-boodoo-mark-all-read]');

    if (trigger && panel) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        panel.hidden = !panel.hidden;
      });
      document.addEventListener('click', (e) => {
        if (!center.contains(e.target)) panel.hidden = true;
      });
    }

    if (markAll) {
      markAll.addEventListener('click', () => {
        center.querySelectorAll('.notification-center__item--unread').forEach((item) => {
          item.classList.remove('notification-center__item--unread');
        });
        if (badge) badge.textContent = '0';
        showToast('All notifications marked as read');
      });
    }
  });
}

export function initCharts() {
  const mrrEl = document.querySelector('[data-saas-chart="mrr"]');
  if (mrrEl) {
    const data = [
      { m: 'Jul', v: 14200 }, { m: 'Aug', v: 16800 }, { m: 'Sep', v: 18500 },
      { m: 'Oct', v: 20900 }, { m: 'Nov', v: 22400 }, { m: 'Dec', v: 24850 },
    ];
    const max = 28000, w = 480, h = 180, px = 28, py = 20, iw = w - px * 2, ih = h - py * 2;
    const pts = data.map((d, i) => ({
      ...d,
      x: px + (i / (data.length - 1)) * iw,
      y: py + ih - (d.v / max) * ih,
    }));
    const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const area = `${line} L ${pts[pts.length - 1].x} ${h - py} L ${pts[0].x} ${h - py} Z`;
    mrrEl.innerHTML = `<svg viewBox="0 0 ${w} ${h}" class="w-100" style="height:200px" role="img" aria-label="MRR Growth Chart">
      <defs><linearGradient id="htmlMrrGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6366f1" stop-opacity="0.35"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0.02"/></linearGradient></defs>
      <path d="${area}" fill="url(#htmlMrrGrad)"/><path d="${line}" fill="none" stroke="#6366f1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#6366f1" stroke="#fff" stroke-width="2"/><text x="${p.x}" y="${h - 2}" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.7">${p.m}</text>`).join('')}
    </svg>`;
  }

  const apiEl = document.querySelector('[data-saas-chart="api"]');
  if (apiEl) {
    const data = [
      { d: 'Mon', r: 52000 }, { d: 'Tue', r: 61000 }, { d: 'Wed', r: 58000 },
      { d: 'Thu', r: 72000 }, { d: 'Fri', r: 68500 }, { d: 'Sat', r: 49000 }, { d: 'Sun', r: 59600 },
    ];
    const max = 80000, w = 480, h = 180, px = 20, py = 20, iw = w - px * 2, ih = h - py * 2, bw = 32, step = iw / data.length;
    apiEl.innerHTML = `<svg viewBox="0 0 ${w} ${h}" class="w-100" style="height:200px" role="img" aria-label="API Requests Bar Chart">
      ${data.map((d, i) => {
        const bh = (d.r / max) * ih;
        const x = px + i * step + (step - bw) / 2;
        const y = py + ih - bh;
        return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="#818cf8"/><text x="${x + bw / 2}" y="${h - 2}" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.7">${d.d}</text>`;
      }).join('')}
    </svg>`;
  }
}

export function initMobileNav() {
  document.querySelectorAll('[data-saas-mobile-nav-toggle]').forEach((btn) => {
    const targetId = btn.getAttribute('aria-controls');
    const nav = targetId ? document.getElementById(targetId) : null;
    if (!nav) return;
    btn.addEventListener('click', () => {
      const isHidden = nav.hidden;
      nav.hidden = !isHidden;
      btn.setAttribute('aria-expanded', String(isHidden));
    });
  });
}

export function initSidebarCollapse() {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;
  const saved = localStorage.getItem(SIDEBAR_KEY) === 'true';
  if (saved) sidebar.classList.add('sidebar-collapsed');

  document.querySelectorAll('[data-saas-sidebar-toggle]').forEach((btn) => {
    btn.setAttribute('aria-expanded', String(!saved));
    btn.addEventListener('click', () => {
      const collapsed = sidebar.classList.toggle('sidebar-collapsed');
      localStorage.setItem(SIDEBAR_KEY, String(collapsed));
      btn.setAttribute('aria-expanded', String(!collapsed));
      btn.setAttribute('title', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    });
  });
}

function initTablePagination() {
  document.querySelectorAll('[data-saas-pagination]').forEach((container) => {
    const tableSelector = container.getAttribute('data-saas-pagination');
    const table = tableSelector ? document.querySelector(tableSelector) : container.closest('.card')?.querySelector('table');
    if (!table) return;

    const tbody = table.querySelector('tbody');
    const list = container.querySelector('.pagination');
    const info = container.querySelector('[data-saas-pagination-info]');
    if (!tbody || !list) return;

    const rows = Array.from(tbody.querySelectorAll('tr'));
    const pageSize = Math.max(1, parseInt(container.getAttribute('data-page-size') || '5', 10));
    const total = rows.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    let currentPage = 1;

    function render() {
      const start = (currentPage - 1) * pageSize;
      const end = Math.min(start + pageSize, total);

      rows.forEach((row, index) => {
        row.hidden = index < start || index >= end;
      });

      if (info) {
        info.textContent = total === 0 ? 'Showing 0 of 0' : `Showing ${start + 1}–${end} of ${total}`;
      }

      list.innerHTML = '';

      const createItem = (label, page, disabled, active, ariaLabel) => {
        const li = document.createElement('li');
        li.className = `page-item${disabled ? ' disabled' : ''}${active ? ' active' : ''}`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'page-link';
        btn.textContent = label;
        if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
        if (active) btn.setAttribute('aria-current', 'page');
        if (disabled) btn.disabled = true;
        btn.addEventListener('click', () => {
          if (!disabled && page !== currentPage) {
            currentPage = page;
            render();
          }
        });
        li.appendChild(btn);
        return li;
      };

      list.appendChild(createItem('Previous', currentPage - 1, currentPage === 1, false, 'Previous page'));
      for (let p = 1; p <= totalPages; p += 1) {
        list.appendChild(createItem(String(p), p, false, p === currentPage, `Page ${p}`));
      }
      list.appendChild(createItem('Next', currentPage + 1, currentPage === totalPages, false, 'Next page'));
    }

    render();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSidebarCollapse();
  initMobileNav();
  initUsageMeters();
  initApiKeyFields();
  initNotificationCenters();
  initCharts();
  initTablePagination();
});
