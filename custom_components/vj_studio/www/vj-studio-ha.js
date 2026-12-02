/**
 * VJ Studio — Home Assistant Flat Borderless Theme & Multi-Hue Engine
 * Versie: 1.1.0
 *
 * Zelfstandige Home Assistant frontend-module (geen userscript).
 * Werkt automatisch op desktop, wandtablet én iOS/Android Companion App.
 *
 * Installatie in /config/configuration.yaml:
 *   frontend:
 *     themes: !include_dir_merge_named themes
 *     extra_module_url:
 *       - /local/vj-studio-ha.js
 */
(() => {
  if (window.__VJ_STUDIO_HA_LOADED__) return;
  window.__VJ_STUDIO_HA_LOADED__ = true;

  const DEFAULT_CONFIG = {
  "baseHue": 84,
  "cardGap": 12,
  "multiSectionColors": true,
  "sliderStyle": "bar",
  "surfaceMode": "grey",
  "sectionRules": [
    {
      "id": "buttons",
      "label": "Buttons / Scènes",
      "match": "button|scene|snel|actie",
      "hue": 84
    },
    {
      "id": "achter",
      "label": "Achter (Verlichting)",
      "match": "achter",
      "hue": 42
    },
    {
      "id": "midden",
      "label": "Midden (Verlichting)",
      "match": "midden(?!.*uplight)",
      "hue": 42
    },
    {
      "id": "uplight",
      "label": "Midden Uplight",
      "match": "uplight",
      "hue": 84
    },
    {
      "id": "voor",
      "label": "Voor & Voorzolder",
      "match": "voor|zolder",
      "hue": 72
    },
    {
      "id": "kerst",
      "label": "Kerst / Schakelaars",
      "match": "kerst|plug|switch",
      "hue": 25
    },
    {
      "id": "maan",
      "label": "Maan / Astronomie",
      "match": "maan|moon|zon|sun",
      "hue": 265
    },
    {
      "id": "klimaat",
      "label": "Klimaat & Grafieken",
      "match": "temperatuur|luchtvochtigheid|klimaat|climate|temp|energy",
      "hue": 148
    },
    {
      "id": "openingen",
      "label": "Ramen & Deuren",
      "match": "raam|ramen|deur|deuren|window|door|alarm|security",
      "hue": 242
    },
    {
      "id": "hvac",
      "label": "Airco & Ventilator",
      "match": "airco|ventilator|fan|hvac",
      "hue": 190
    }
  ]
};
  const STORAGE_KEY = 'vj_studio_ha_config_v2';

  function loadConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_CONFIG);
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        sectionRules: Array.isArray(parsed.sectionRules) && parsed.sectionRules.length
          ? parsed.sectionRules
          : structuredClone(DEFAULT_CONFIG.sectionRules)
      };
    } catch {
      return structuredClone(DEFAULT_CONFIG);
    }
  }

  let runtimeConfig = loadConfig();

  function saveConfig(next) {
    runtimeConfig = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
    applyGlobalTokens();
    refreshAllHosts();
  }

  function resetConfig() {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    runtimeConfig = structuredClone(DEFAULT_CONFIG);
    applyGlobalTokens();
    refreshAllHosts();
  }

  function oklchToHex(L, C, Hdeg) {
    const hRad = (Hdeg * Math.PI) / 180;
    const a = C * Math.cos(hRad);
    const b = C * Math.sin(hRad);
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
    const l = l_ * l_ * l_;
    const m = m_ * m_ * m_;
    const s = s_ * s_ * s_;
    const rLin = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
    const toSrgb = (x) => {
      const c = Math.max(0, Math.min(1, x));
      const v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
      return Math.round(v * 255).toString(16).padStart(2, '0');
    };
    return '#' + toSrgb(rLin) + toSrgb(gLin) + toSrgb(bLin);
  }

  function paletteForHue(hue) {
    const h = ((Number(hue) % 360) + 360) % 360;
    return {
      hue: h,
      a1: oklchToHex(0.730, 0.155, h),
      a2: oklchToHex(0.620, 0.135, h),
      a4: oklchToHex(0.470, 0.105, h),
      a8: oklchToHex(0.240, 0.032, h)
    };
  }

  function isVjThemeActive() {
    const val = getComputedStyle(document.documentElement).getPropertyValue('--vj-studio-theme').trim();
    return val === '1' || val === '"1"';
  }

  function ensureFonts() {
    if (document.getElementById('vj-studio-ha-fonts')) return;
    const link = document.createElement('link');
    link.id = 'vj-studio-ha-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700;800&display=swap';
    document.head.appendChild(link);
  }

  function applyGlobalTokens() {
    if (!isVjThemeActive()) return;
    const root = document.documentElement;
    const pal = paletteForHue(runtimeConfig.baseHue);
    const gap = Number(runtimeConfig.cardGap || 12) + 'px';
    const secGap = (Number(runtimeConfig.cardGap || 12) + 8) + 'px';

    root.style.setProperty('--vj-theme-hue', String(pal.hue));
    root.style.setProperty('--vj-card-gap', gap);
    root.style.setProperty('--vj-accent-1', pal.a1);
    root.style.setProperty('--vj-accent-2', pal.a2);
    root.style.setProperty('--vj-accent-4', pal.a4);
    root.style.setProperty('--vj-accent-8', pal.a8);
    root.style.setProperty('--primary-color', pal.a1);
    root.style.setProperty('--accent-color', pal.a1);
    root.style.setProperty('--state-active-color', pal.a1);
    root.style.setProperty('--state-light-active-color', pal.a1);
    root.style.setProperty('--sidebar-selected-background-color', pal.a8);
    root.style.setProperty('--sidebar-selected-icon-color', pal.a1);
    root.style.setProperty('--sidebar-selected-text-color', pal.a1);
    root.style.setProperty('--app-header-selection-bar-color', pal.a1);
    root.style.setProperty('--slider-color', pal.a1);
    root.style.setProperty('--switch-checked-button-color', pal.a1);
    root.style.setProperty('--switch-checked-track-color', pal.a4);
    root.style.setProperty('--grid-card-gap', gap);
    root.style.setProperty('--ha-view-sections-column-gap', secGap);
    root.style.setProperty('--ha-view-sections-row-gap', secGap);
    root.style.setProperty('--ha-section-grid-row-gap', gap);
    root.style.setProperty('--ha-section-grid-column-gap', gap);
  }

  function buildShadowCss(tagName) {
    const gap = Number(runtimeConfig.cardGap || 12) + 'px';
    const secGap = (Number(runtimeConfig.cardGap || 12) + 10) + 'px';
    const isLine = runtimeConfig.sliderStyle === 'line';
    const tinted = runtimeConfig.surfaceMode === 'tinted';
    let css = `
      *, *::before, *::after {
        border-radius: 0 !important;
        box-shadow: none !important;
        scrollbar-width: thin;
        scrollbar-color: #3e3c39 #191817;
      }
      *::-webkit-scrollbar { width: 6px; height: 6px; }
      *::-webkit-scrollbar-track { background: #191817; }
      *::-webkit-scrollbar-thumb { background: #3e3c39; border: none; }
      *::-webkit-scrollbar-thumb:hover { background: var(--vj-accent-4, #8a6f10); }
    `;

    if (tagName === 'HA-SIDEBAR') {
      css += `
        :host {
          background-color: #191817 !important;
          border-right: 1px solid #242321 !important;
        }
        .menu, ha-md-list {
          background-color: #191817 !important;
          padding: 8px !important;
        }
        ha-md-list-item, a[role="option"] {
          background-color: transparent !important;
          border: none !important;
          margin: 2px 0 !important;
          min-height: 36px !important;
          font-family: 'JetBrains Mono', monospace !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        ha-md-list-item.selected, a.iron-selected, .iron-selected {
          background-color: transparent !important;
          color: var(--vj-accent-1, #c8a21a) !important;
          border-left: 2px solid var(--vj-accent-1, #c8a21a) !important;
          --mdc-theme-text-primary-on-background: var(--vj-accent-1, #c8a21a);
        }
        .title {
          font-family: 'JetBrains Mono', monospace !important;
          font-weight: 800 !important;
          letter-spacing: -0.02em !important;
        }
      `;
    }

    if (tagName === 'HUI-ROOT') {
      css += `
        .header, app-header, .toolbar {
          background-color: #191817 !important;
          border-bottom: 1px solid #242321 !important;
          min-height: 44px !important;
        }
        #view {
          background-color: #191817 !important;
        }
        ha-tab, paper-tab, sl-tab {
          font-family: 'JetBrains Mono', monospace !important;
          font-size: 10.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.06em !important;
          text-transform: uppercase !important;
        }
      `;
    }

    if (tagName === 'HUI-SECTIONS-VIEW' || tagName === 'HUI-MASONRY-VIEW') {
      css += `
        :host {
          background-color: #191817 !important;
        }
        .container {
          gap: ${secGap} !important;
          background-color: #191817 !important;
          padding: 20px !important;
        }
      `;
    }

    if (tagName === 'HUI-SECTION' || tagName === 'HUI-GRID-SECTION') {
      css += `
        :host {
          background-color: transparent !important;
          padding: 0 !important;
        }
        .section-header, h2, .header {
          background-color: transparent !important;
          color: var(--vj-accent-1, #8a8680) !important;
          font-family: 'JetBrains Mono', monospace !important;
          font-size: 10.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.08em !important;
          text-transform: uppercase !important;
          padding: 0 0 10px 0 !important;
          margin: 0 !important;
          border: none !important;
        }
        .cards, .container {
          gap: ${gap} !important;
          background-color: transparent !important;
        }
      `;
    }

    if (tagName === 'HUI-GRID-CARD' || tagName === 'HUI-VERTICAL-STACK-CARD' || tagName === 'HUI-HORIZONTAL-STACK-CARD') {
      css += `
        #root {
          gap: ${gap} !important;
          background-color: transparent !important;
        }
      `;
    }

    if (tagName === 'HA-CARD') {
      css += `
        :host {
          background: ${tinted ? 'var(--vj-card-tint, #232220)' : '#232220'} !important;
          border: none !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          color: #eae7e3 !important;
          transition: background-color 100ms linear;
        }
        :host(:hover) {
          background: #2b2a27 !important;
        }
        .card-header {
          font-family: 'JetBrains Mono', monospace !important;
          font-size: 10.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.06em !important;
          text-transform: uppercase !important;
          color: #8a8680 !important;
          padding: 14px 16px 6px !important;
        }
      `;
    }

    if (tagName === 'HUI-TILE-CARD' || tagName === 'HUI-BUTTON-CARD' || tagName === 'HUI-ENTITY-CARD' || tagName === 'HUI-SENSOR-CARD') {
      css += `
        ha-card {
          background: ${tinted ? 'var(--vj-card-tint, #232220)' : '#232220'} !important;
          border: none !important;
        }
        .info .primary, .name, .header .name {
          font-family: 'Plus Jakarta Sans', sans-serif !important;
          font-weight: 600 !important;
          color: #eae7e3 !important;
        }
        .info .secondary, .value, .measurement, .state {
          font-family: 'JetBrains Mono', monospace !important;
          font-variant-numeric: tabular-nums !important;
        }
        .value, .measurement {
          color: #ffffff !important;
          font-weight: 800 !important;
        }
        ha-tile-icon, .icon-container, .icon {
          border-radius: 0 !important;
        }
      `;
    }

    if (tagName === 'HA-CONTROL-SLIDER') {
      css += `
        :host {
          --control-slider-border-radius: 0px !important;
          --control-slider-thickness: ${isLine ? '2px' : '22px'} !important;
          --control-slider-background: ${isLine ? '#3a3835' : '#2e2c29'} !important;
          --control-slider-color: var(--vj-accent-1, #c8a21a) !important;
        }
        .container, .slider, .slider-track-background, .slider-track-bar, .slider-track-cursor {
          border-radius: 0 !important;
        }
        .slider-track-cursor::after {
          width: ${isLine ? '8px' : '8px'} !important;
          height: ${isLine ? '12px' : '100%'} !important;
          border-radius: 0 !important;
          background: #ffffff !important;
        }
      `;
    }

    if (tagName === 'HA-CONTROL-BUTTON') {
      css += `
        :host {
          --control-button-border-radius: 0px !important;
          --control-button-background-color: #2b2a28 !important;
        }
        .button {
          border-radius: 0 !important;
          border: none !important;
          font-family: 'JetBrains Mono', monospace !important;
          font-variant-numeric: tabular-nums !important;
        }
      `;
    }

    if (tagName === 'HUI-ENTITY-BADGE' || tagName === 'HUI-BADGE' || tagName === 'HA-BADGE') {
      css += `
        :host {
          --ha-card-border-radius: 0px !important;
        }
        .badge {
          border-radius: 0 !important;
          background: #232220 !important;
          border: none !important;
          font-family: 'JetBrains Mono', monospace !important;
          font-variant-numeric: tabular-nums !important;
          font-size: 11px !important;
          padding: 6px 12px !important;
        }
      `;
    }

    if (tagName === 'HA-DIALOG' || tagName === 'HA-MORE-INFO-DIALOG') {
      css += `
        .mdc-dialog__surface, ha-adaptive-dialog {
          background-color: #1f1e1d !important;
          border: 1px solid #2b2a28 !important;
          border-radius: 0 !important;
          box-shadow: none !important;
        }
      `;
    }

    return css;
  }

  function resolveSectionHue(sectionEl) {
    if (!runtimeConfig.multiSectionColors) {
      return runtimeConfig.baseHue;
    }

    const cfg = sectionEl._config || sectionEl.config;
    if (cfg && cfg.vj_hue !== undefined && cfg.vj_hue !== null) {
      return Number(cfg.vj_hue);
    }

    let titleText = '';
    if (cfg && cfg.title) titleText = String(cfg.title);
    if (!titleText && sectionEl.shadowRoot) {
      const h = sectionEl.shadowRoot.querySelector('.section-header, h2, .header');
      if (h) titleText = h.textContent || '';
    }
    const clean = titleText.trim().toLowerCase();
    if (clean) {
      for (const rule of runtimeConfig.sectionRules) {
        try {
          if (rule.match && new RegExp(rule.match, 'i').test(clean)) {
            return Number(rule.hue);
          }
        } catch {}
      }
    }

    return runtimeConfig.baseHue;
  }

  function applySectionPalette(sectionEl) {
    const hue = resolveSectionHue(sectionEl);
    const pal = paletteForHue(hue);
    sectionEl.style.setProperty('--vj-hue', String(pal.hue));
    sectionEl.style.setProperty('--vj-accent-1', pal.a1);
    sectionEl.style.setProperty('--vj-accent-2', pal.a2);
    sectionEl.style.setProperty('--vj-accent-4', pal.a4);
    sectionEl.style.setProperty('--vj-accent-8', pal.a8);
    sectionEl.style.setProperty('--vj-card-tint', pal.a8);
    sectionEl.style.setProperty('--primary-color', pal.a1);
    sectionEl.style.setProperty('--accent-color', pal.a1);
    sectionEl.style.setProperty('--state-active-color', pal.a1);
    sectionEl.style.setProperty('--state-light-active-color', pal.a1);
    sectionEl.style.setProperty('--state-switch-on-color', pal.a1);
    sectionEl.style.setProperty('--state-binary_sensor-active-color', pal.a1);
    sectionEl.style.setProperty('--slider-color', pal.a1);
    sectionEl.style.setProperty('--tile-color', pal.a1);
  }

  function applyCardOverridePalette(cardEl) {
    const cfg = cardEl._config || cardEl.config;
    if (!cfg || cfg.vj_hue === undefined) return;
    const pal = paletteForHue(Number(cfg.vj_hue));
    cardEl.style.setProperty('--vj-hue', String(pal.hue));
    cardEl.style.setProperty('--vj-accent-1', pal.a1);
    cardEl.style.setProperty('--vj-accent-2', pal.a2);
    cardEl.style.setProperty('--vj-accent-4', pal.a4);
    cardEl.style.setProperty('--vj-accent-8', pal.a8);
    cardEl.style.setProperty('--vj-card-tint', pal.a8);
    cardEl.style.setProperty('--primary-color', pal.a1);
    cardEl.style.setProperty('--state-active-color', pal.a1);
    cardEl.style.setProperty('--state-light-active-color', pal.a1);
    cardEl.style.setProperty('--tile-color', pal.a1);
  }

  const styledRoots = new WeakSet();
  const observedHosts = new Set();

  function injectStyleIntoRoot(host) {
    if (!isVjThemeActive() || !host || !host.shadowRoot) return;
    const root = host.shadowRoot;
    observedHosts.add(host);

    let styleEl = root.querySelector('style[data-vj-studio]');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.setAttribute('data-vj-studio', '1');
      root.appendChild(styleEl);
    }
    const nextCss = buildShadowCss(host.tagName);
    if (styleEl.textContent !== nextCss) {
      styleEl.textContent = nextCss;
    }

    if (host.tagName === 'HUI-SECTION' || host.tagName === 'HUI-GRID-SECTION') {
      applySectionPalette(host);
    } else if (host.tagName && host.tagName.startsWith('HUI-') && host.tagName.endsWith('-CARD')) {
      applyCardOverridePalette(host);
    }

    if (!styledRoots.has(root)) {
      styledRoots.add(root);
      const mo = new MutationObserver(() => walkTree(root));
      mo.observe(root, { childList: true, subtree: true });
      walkTree(root);
    }
  }

  function walkTree(node) {
    if (!node || !isVjThemeActive()) return;
    if (node.shadowRoot) {
      injectStyleIntoRoot(node);
    }
    const children = node.querySelectorAll ? node.querySelectorAll('*') : [];
    for (let i = 0; i < children.length; i++) {
      const el = children[i];
      if (el.shadowRoot) {
        injectStyleIntoRoot(el);
      }
    }
  }

  function refreshAllHosts() {
    for (const host of observedHosts) {
      if (host.isConnected && host.shadowRoot) {
        injectStyleIntoRoot(host);
      }
    }
  }

  const origAttachShadow = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function (init) {
    const root = origAttachShadow.call(this, init);
    if (init && init.mode === 'open') {
      queueMicrotask(() => {
        if (isVjThemeActive()) injectStyleIntoRoot(this);
      });
    }
    return root;
  };

  function openThemeStudioModal() {
    if (document.getElementById('vj-ha-theme-modal')) return;
    const overlay = document.createElement('div');
    overlay.id = 'vj-ha-theme-modal';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(12,11,10,0.86);display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Plus Jakarta Sans",sans-serif;';

    const box = document.createElement('div');
    box.style.cssText = 'width:100%;max-width:520px;max-height:86vh;display:grid;grid-template-rows:44px 1fr 52px;background:#1f1e1d;color:#eae7e3;';

    const header = document.createElement('div');
    header.style.cssText = 'background:#191817;padding:0 16px;display:flex;align-items:center;justify-content:space-between;font-family:"JetBrains Mono",monospace;font-size:11px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;border-bottom:1px solid #2b2a28;';
    header.innerHTML = '<span>VJ Studio · Theme View Kleuren</span>';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'SLUIT [ESC]';
    closeBtn.style.cssText = 'background:#2b2a28;color:#eae7e3;border:none;padding:7px 12px;font-family:"JetBrains Mono",monospace;font-size:10px;font-weight:800;cursor:pointer;';
    closeBtn.onclick = () => overlay.remove();
    header.appendChild(closeBtn);

    const body = document.createElement('div');
    body.style.cssText = 'padding:16px;overflow:auto;display:flex;flex-direction:column;gap:12px;';

    const baseRow = document.createElement('div');
    baseRow.style.cssText = 'background:#262523;padding:14px;display:flex;flex-direction:column;gap:10px;';
    baseRow.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:800;text-transform:uppercase;color:#8a8680;">
        <span>Basis Theme Hue</span>
        <span id="vj-m-base-val" style="color:#fff;">${runtimeConfig.baseHue}°</span>
      </div>
      <input id="vj-m-base-range" type="range" min="0" max="360" value="${runtimeConfig.baseHue}" style="width:100%;accent-color:var(--vj-accent-1);" />
    `;
    body.appendChild(baseRow);

    const rulesWrap = document.createElement('div');
    rulesWrap.style.cssText = 'display:flex;flex-direction:column;gap:8px;';

    runtimeConfig.sectionRules.forEach((rule, idx) => {
      const pal = paletteForHue(rule.hue);
      const row = document.createElement('div');
      row.style.cssText = 'background:#262523;padding:12px 14px;display:grid;grid-template-columns:12px 1fr 120px 44px;align-items:center;gap:12px;';
      row.innerHTML = `
        <span class="vj-sw" style="width:12px;height:12px;background:${pal.a1};display:block;"></span>
        <div>
          <div style="font-size:12px;font-weight:700;color:#fff;">${rule.label}</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#8a8680;">${rule.match}</div>
        </div>
        <input type="range" min="0" max="360" value="${rule.hue}" data-idx="${idx}" style="width:100%;" />
        <span class="vj-hv" style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:800;text-align:right;color:#fff;">${rule.hue}°</span>
      `;
      const range = row.querySelector('input');
      const sw = row.querySelector('.vj-sw');
      const hv = row.querySelector('.vj-hv');
      range.oninput = () => {
        const nextHue = Number(range.value);
        runtimeConfig.sectionRules[idx].hue = nextHue;
        sw.style.background = paletteForHue(nextHue).a1;
        hv.textContent = nextHue + '°';
        saveConfig(runtimeConfig);
      };
      rulesWrap.appendChild(row);
    });
    body.appendChild(rulesWrap);

    const footer = document.createElement('div');
    footer.style.cssText = 'background:#191817;padding:0 16px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid #2b2a28;';
    const resetBtn = document.createElement('button');
    resetBtn.textContent = 'HERSTEL STANDAARD';
    resetBtn.style.cssText = 'background:#2b2a28;color:#bab6b0;border:none;padding:8px 12px;font-family:"JetBrains Mono",monospace;font-size:10px;font-weight:800;cursor:pointer;';
    resetBtn.onclick = () => { resetConfig(); overlay.remove(); openThemeStudioModal(); };

    const doneBtn = document.createElement('button');
    doneBtn.textContent = 'GEREED';
    doneBtn.style.cssText = 'background:var(--vj-accent-1,#c8a21a);color:#191817;border:none;padding:8px 16px;font-family:"JetBrains Mono",monospace;font-size:10px;font-weight:800;cursor:pointer;';
    doneBtn.onclick = () => overlay.remove();

    footer.appendChild(resetBtn);
    footer.appendChild(doneBtn);

    box.appendChild(header);
    box.appendChild(body);
    box.appendChild(footer);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    const baseRange = box.querySelector('#vj-m-base-range');
    const baseVal = box.querySelector('#vj-m-base-val');
    baseRange.oninput = () => {
      runtimeConfig.baseHue = Number(baseRange.value);
      baseVal.textContent = runtimeConfig.baseHue + '°';
      saveConfig(runtimeConfig);
    };
  }

  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'v') {
      openThemeStudioModal();
    } else if (e.key === 'Escape') {
      const m = document.getElementById('vj-ha-theme-modal');
      if (m) m.remove();
    }
  });

  window.VJStudioHA = {
    openThemeStudio: openThemeStudioModal,
    reset: resetConfig,
    getConfig: () => runtimeConfig
  };

  function boot() {
    ensureFonts();
    applyGlobalTokens();
    walkTree(document.body);
    const rootObserver = new MutationObserver(() => {
      applyGlobalTokens();
      walkTree(document.body);
    });
    rootObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'class'],
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
