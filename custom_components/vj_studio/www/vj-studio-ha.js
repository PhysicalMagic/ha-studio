/**
 * VJ Studio — Home Assistant Flat Borderless Theme & Multi-Hue Engine
 * Versie: 1.4.0
 *
 * Zelfstandige Home Assistant frontend-module (geen userscript).
 * Werkt automatisch op desktop, wandtablet én iOS/Android Companion App.
 */
(() => {
  if (window.__VJ_STUDIO_HA_LOADED__) return;
  window.__VJ_STUDIO_HA_LOADED__ = true;

  const DEFAULT_CONFIG = {
  "baseHue": 47,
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
  const STORAGE_KEY = 'vj_studio_ha_config_v3';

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
    if (!document.getElementById('vj-studio-ha-fonts')) {
      const link = document.createElement('link');
      link.id = 'vj-studio-ha-fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
    if (!document.getElementById('vj-studio-ha-global-style')) {
      const st = document.createElement('style');
      st.id = 'vj-studio-ha-global-style';
      st.textContent = `
        html, body {
          background-color: #191817 !important;
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace !important;
          -webkit-font-smoothing: antialiased;
        }
      `;
      document.head.appendChild(st);
    }
  }

  function applyGlobalTokens() {
    if (!isVjThemeActive()) return;
    const root = document.documentElement;
    const pal = paletteForHue(runtimeConfig.baseHue);
    const gap = Number(runtimeConfig.cardGap || 12) + 'px';
    const secGap = (Number(runtimeConfig.cardGap || 12) + 12) + 'px';

    const mono = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

    root.style.setProperty('--primary-font-family', mono);
    root.style.setProperty('--ha-font-family-body', mono);
    root.style.setProperty('--ha-font-family-heading', mono);
    root.style.setProperty('--ha-font-family-sans', mono);
    root.style.setProperty('--ha-font-family-code', mono);
    root.style.setProperty('--ha-font-family-longform', mono);
    root.style.setProperty('--wa-font-sans', mono);
    root.style.setProperty('--wa-font-mono', mono);
    root.style.setProperty('--vj-theme-hue', String(pal.hue));
    root.style.setProperty('--vj-card-gap', gap);
    root.style.setProperty('--vj-accent-1', pal.a1);
    root.style.setProperty('--vj-accent-2', pal.a2);
    root.style.setProperty('--vj-accent-4', pal.a4);
    root.style.setProperty('--vj-accent-8', pal.a8);
    root.style.setProperty('--primary-color', pal.a1);
    root.style.setProperty('--accent-color', pal.a1);
    root.style.setProperty('--mdc-theme-primary', pal.a1);
    root.style.setProperty('--mdc-theme-secondary', pal.a1);
    root.style.setProperty('--mdc-theme-on-primary', '#191817');
    root.style.setProperty('--mdc-theme-on-secondary', '#191817');
    root.style.setProperty('--md-sys-color-primary', pal.a1);
    root.style.setProperty('--md-sys-color-on-primary', '#191817');
    root.style.setProperty('--wa-color-brand-fill-loud', pal.a1);
    root.style.setProperty('--wa-color-brand-on-loud', '#191817');
    root.style.setProperty('--state-active-color', pal.a1);
    root.style.setProperty('--state-light-active-color', pal.a1);
    root.style.setProperty('--state-switch-on-color', pal.a1);
    root.style.setProperty('--text-primary-color', '#eae7e3');
    root.style.setProperty('--sidebar-selected-background-color', 'transparent');
    root.style.setProperty('--ha-sidebar-selected-background-color', 'transparent');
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
    root.style.setProperty('--row-gap', gap);
    root.style.setProperty('--column-gap', gap);
    root.style.setProperty('--ha-card-border-width', '0px');
    root.style.setProperty('--ha-card-border-radius', '0px');
    root.style.setProperty('--ha-card-box-shadow', 'none');
  }

  function buildShadowCss(tagName, host) {
    const gap = Number(runtimeConfig.cardGap || 12) + 'px';
    const secGap = (Number(runtimeConfig.cardGap || 12) + 16) + 'px';
    const isLine = runtimeConfig.sliderStyle === 'line';
    const tinted = runtimeConfig.surfaceMode === 'tinted';
    const mono = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";
    const sans = mono;

    let css = `
      *, *::before, *::after {
        border-radius: 0 !important;
        box-shadow: none !important;
        scrollbar-width: thin;
        scrollbar-color: #3e3c39 #191817;
      }
      :host, div, span:not(.mdi):not([class*="icon"]), p, a, button, label, h1, h2, h3, h4, td, th, li, input, select, textarea, ::slotted(*) {
        font-family: ${mono} !important;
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
          --ha-sidebar-selected-background-color: transparent !important;
          --sidebar-selected-background-color: transparent !important;
          --md-list-item-container-color: transparent !important;
          --ha-color-fill-primary-normal-resting: transparent !important;
          --ha-color-fill-primary-quiet-resting: transparent !important;
        }
        .menu, ha-md-list {
          background-color: #191817 !important;
          padding: 10px 8px !important;
        }
        ha-md-list-item, a[role="option"] {
          background-color: transparent !important;
          background: transparent !important;
          border: none !important;
          margin: 2px 0 !important;
          min-height: 36px !important;
          border-left: 2px solid transparent !important;
        }
        ha-md-list-item::before, ha-md-list-item::after,
        a::before, a::after,
        .selected::before, .iron-selected::before,
        md-ripple, md-focus-ring {
          opacity: 0 !important;
          background: transparent !important;
          display: none !important;
        }
        ha-md-list-item .item-text, a[role="option"] span, .item-text {
          font-family: ${mono} !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          letter-spacing: 0.06em !important;
          text-transform: uppercase !important;
        }
        ha-md-list-item.selected, a.iron-selected, .iron-selected {
          background-color: transparent !important;
          background: transparent !important;
          color: var(--vj-accent-1, #c8a21a) !important;
          border-left: 2px solid var(--vj-accent-1, #c8a21a) !important;
          --mdc-theme-text-primary-on-background: var(--vj-accent-1, #c8a21a);
        }
        .notifications, .notification-badge, .badge, span.badge {
          background: #262523 !important;
          background-color: #262523 !important;
          color: #bab6b0 !important;
          border: none !important;
          font-family: ${mono} !important;
          font-size: 10px !important;
          font-weight: 800 !important;
          padding: 2px 6px !important;
        }
        .title {
          font-family: ${mono} !important;
          font-size: 12px !important;
          font-weight: 800 !important;
          letter-spacing: 0.02em !important;
          text-transform: uppercase !important;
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
        ha-tab, paper-tab, sl-tab, wa-tab {
          font-family: ${mono} !important;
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
        .container, .wrapper {
          gap: ${secGap} !important;
          column-gap: ${secGap} !important;
          row-gap: ${secGap} !important;
          background-color: #191817 !important;
          padding: 28px 34px !important;
        }
      `;
    }

    if (tagName === 'HUI-SECTION' || tagName === 'HUI-GRID-SECTION') {
      css += `
        :host {
          background-color: transparent !important;
          padding: 0 !important;
          --row-gap: ${gap} !important;
          --column-gap: ${gap} !important;
          --ha-section-grid-row-gap: ${gap} !important;
          --ha-section-grid-column-gap: ${gap} !important;
        }
        .section-header, .header {
          background-color: transparent !important;
          color: var(--vj-accent-1, #8a8680) !important;
          font-family: ${mono} !important;
          font-size: 10.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.09em !important;
          text-transform: uppercase !important;
          padding: 8px 0 8px 0 !important;
          margin: 0 !important;
          border: none !important;
        }
        .grid, .cards, .container, ha-sortable > div {
          gap: ${gap} !important;
          row-gap: ${gap} !important;
          column-gap: ${gap} !important;
          background-color: transparent !important;
        }
        .container > *:has(hui-heading-card):not(:first-child) {
          margin-top: 18px !important;
        }
      `;
    }

    // HA 2024.10+ Heading Card (Buttons, Achter, Midden, Ramen, Deuren, etc.) -> Volledig transparant & los
    if (tagName === 'HUI-HEADING-CARD') {
      css += `
        :host {
          display: block !important;
          background: transparent !important;
          --ha-card-background: transparent !important;
          --card-background-color: transparent !important;
        }
        ha-card, .card {
          background: transparent !important;
          background-color: transparent !important;
          border: none !important;
          padding: 12px 0 4px 0 !important;
          min-height: 0 !important;
        }
        .container, .content, .header {
          background: transparent !important;
          background-color: transparent !important;
          padding: 0 !important;
          min-height: 0 !important;
          border: none !important;
          justify-content: flex-start !important;
          gap: 8px !important;
        }
        .title, h1, h2, p {
          font-family: ${mono} !important;
          font-size: 10.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.09em !important;
          text-transform: uppercase !important;
          color: var(--vj-accent-1, #eae7e3) !important;
          margin: 0 !important;
        }
        ha-icon, ha-state-icon {
          color: var(--vj-accent-1, #eae7e3) !important;
          --mdc-icon-size: 14px !important;
        }
        .badges {
          gap: 8px !important;
        }
      `;
    }

    if (tagName === 'HUI-CARD') {
      css += `
        :host {
          border: none !important;
          outline: none !important;
          --ha-card-border-width: 0px !important;
          --ha-card-border-radius: 0px !important;
        }
      `;
    }

    if (tagName === 'HUI-GRID-CARD' || tagName === 'HUI-VERTICAL-STACK-CARD' || tagName === 'HUI-HORIZONTAL-STACK-CARD') {
      css += `
        #root {
          gap: ${gap} !important;
          row-gap: ${gap} !important;
          column-gap: ${gap} !important;
          background-color: transparent !important;
        }
      `;
    }

    if (tagName === 'HA-CARD') {
      const parentHost = host && host.getRootNode && host.getRootNode().host;
      const insideHeading = parentHost && parentHost.tagName === 'HUI-HEADING-CARD';
      const insideConfigList = parentHost && [
        'HA-CONFIG-DASHBOARD',
        'HA-CONFIG-SYSTEM',
        'HA-CONFIG-SECTIONS',
        'HA-CONFIG-NAVIGATION',
        'HA-NAVIGATION-LIST',
        'HA-CONFIG-INTEGRATIONS',
        'HA-CONFIG-CLOUD'
      ].includes(parentHost.tagName);
      const insideButtonCard = parentHost && parentHost.tagName === 'BUTTON-CARD';
      if (insideHeading || insideConfigList) {
        css += `
          :host, :host(:hover) {
            background: transparent !important;
            background-color: transparent !important;
            border: none !important;
            outline: none !important;
            box-shadow: none !important;
          }
        `;
      } else if (insideButtonCard) {
        // Behoud eventuele inline active kleur van custom:button-card (bijv. Kerst On, 100%, Deur Kamer)
        css += `
          :host {
            background-color: var(--ha-card-background, #232220);
            border: none !important;
            outline: none !important;
            border-width: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            color: #eae7e3;
            transition: background-color 90ms linear;
          }
          :host(:hover) {
            filter: brightness(1.08);
          }
        `;
      } else {
        css += `
          :host {
            background-color: ${tinted ? 'var(--vj-card-tint, #232220)' : '#232220'} !important;
            border: none !important;
            outline: none !important;
            border-width: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            color: #eae7e3 !important;
            transition: background-color 90ms linear;
          }
          :host(:hover) {
            background-color: #2b2a27 !important;
          }
          .card-header {
            font-family: ${mono} !important;
            font-size: 10.5px !important;
            font-weight: 800 !important;
            letter-spacing: 0.07em !important;
            text-transform: uppercase !important;
            color: var(--vj-accent-1, #bab6b0) !important;
            padding: 14px 16px 6px !important;
          }
        `;
      }
    }

    if (tagName === 'BUTTON-CARD') {
      css += `
        ha-card, #card {
          border: none !important;
          outline: none !important;
          border-radius: 0 !important;
          box-shadow: none !important;
        }
        #name {
          font-family: ${sans} !important;
          font-weight: 600 !important;
        }
        #state, #label {
          font-family: ${mono} !important;
          font-variant-numeric: tabular-nums !important;
        }
      `;
    }

    if (tagName === 'HUI-TILE-CARD' || tagName === 'HUI-BUTTON-CARD' || tagName === 'HUI-ENTITY-CARD') {
      css += `
        ha-card, #card {
          background-color: ${tinted ? 'var(--vj-card-tint, #232220)' : '#232220'} !important;
          border: none !important;
          outline: none !important;
          color: #eae7e3;
        }
        .info .primary, .name, .header .name {
          font-family: ${sans} !important;
          font-weight: 600 !important;
          color: #eae7e3;
        }
        .info .secondary, .value, .measurement, .state {
          font-family: ${mono} !important;
          font-variant-numeric: tabular-nums !important;
        }
        ha-tile-icon, .icon-container, .icon {
          border-radius: 0 !important;
        }
      `;
    }

    if (tagName === 'HA-TILE-INFO') {
      css += `
        .primary {
          font-family: ${mono} !important;
          font-size: 12.5px !important;
          font-weight: 600 !important;
          color: #eae7e3 !important;
          letter-spacing: -0.01em !important;
        }
        .secondary {
          font-family: ${mono} !important;
          font-size: 10px !important;
          font-weight: 600 !important;
          font-variant-numeric: tabular-nums !important;
          color: #8a8680 !important;
        }
      `;
    }

    if (tagName === 'HA-TILE-ICON') {
      css += `
        :host {
          --tile-icon-border-radius: 0px !important;
        }
        .container, .shape {
          border-radius: 0 !important;
        }
        .badge {
          border-radius: 0 !important;
          background: #2b2020 !important;
          color: #f08a82 !important;
          width: 14px !important;
          height: 14px !important;
        }
      `;
    }

    if (tagName === 'HUI-LIGHT-BRIGHTNESS-CARD-FEATURE') {
      css += `
        :host {
          --feature-color: var(--vj-accent-1, #c8a21a) !important;
          --control-slider-color: var(--vj-accent-4, #8a6f10) !important;
        }
      `;
    }

    if (tagName === 'HUI-LIGHT-COLOR-FAVORITES-CARD-FEATURE') {
      css += `
        .container {
          gap: 6px !important;
        }
        .color {
          border-radius: 0 !important;
        }
      `;
    }

    if (tagName === 'HUI-SENSOR-CARD' || tagName === 'HUI-GRAPH-HEADER-FOOTER' || tagName === 'MINI-GRAPH-CARD') {
      css += `
        ha-card {
          background-color: ${tinted ? 'var(--vj-card-tint, #232220)' : '#232220'} !important;
          border: none !important;
        }
        .header {
          border-bottom: 1px solid #1b1a18 !important;
          padding-bottom: 10px !important;
        }
        .header .name, .name {
          font-family: ${mono} !important;
          font-size: 10.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.07em !important;
          text-transform: uppercase !important;
          color: var(--vj-accent-1, #48c774) !important;
        }
        .info .value, .value {
          font-family: ${mono} !important;
          font-variant-numeric: tabular-nums !important;
          font-weight: 800 !important;
          color: #ffffff !important;
        }
        .info .measurement, .measurement {
          font-family: ${mono} !important;
          font-weight: 700 !important;
          color: var(--vj-accent-1, #48c774) !important;
        }
        svg path {
          stroke: var(--vj-accent-1, #48c774) !important;
        }
        svg path.fill, .fill {
          fill: var(--vj-accent-1, #48c774) !important;
        }
        .line {
          stroke: var(--vj-accent-1, #48c774) !important;
        }
        .min, .max {
          font-family: ${mono} !important;
          font-size: 9.5px !important;
          background: #1b1a18 !important;
          color: #8a8680 !important;
          padding: 2px 5px !important;
        }
      `;
    }

    if (tagName === 'HA-CONTROL-SLIDER') {
      const isVertical = host && host.hasAttribute && host.hasAttribute('vertical');
      if (isVertical) {
        css += `
          :host {
            --control-slider-border-radius: 0px !important;
            --control-slider-background: #2e2c29 !important;
            --control-slider-color: var(--vj-accent-1, #c8a21a) !important;
          }
          .container, .slider, .slider-track-background, .slider-track-bar, .slider-track-cursor {
            border-radius: 0 !important;
            border: none !important;
          }
        `;
      } else {
        css += `
          :host {
            --control-slider-border-radius: 0px !important;
            --control-slider-thickness: 18px !important;
            --control-slider-background: ${isLine ? 'transparent' : '#2b2a28'} !important;
            --control-slider-color: var(--vj-accent-4, #8a6f10) !important;
            height: 18px !important;
            align-self: center !important;
          }
          .container {
            position: relative !important;
            height: 18px !important;
            background: ${isLine ? 'transparent' : '#2b2a28'} !important;
            border-radius: 0 !important;
            border: none !important;
            overflow: hidden !important;
          }
          .slider {
            height: 18px !important;
            border-radius: 0 !important;
            overflow: hidden !important;
            --control-slider-color: ${isLine ? 'var(--vj-accent-1, #c8a21a)' : 'var(--vj-accent-4, #8a6f10)'} !important;
          }
          .slider-track-background {
            height: ${isLine ? '2px' : '100%'} !important;
            top: ${isLine ? '8px' : '0'} !important;
            background: ${isLine ? '#494642' : '#2b2a28'} !important;
            border-radius: 0 !important;
          }
          .slider-track-bar {
            height: ${isLine ? '2px' : '100%'} !important;
            top: ${isLine ? '8px' : '0'} !important;
            background: ${isLine ? 'var(--vj-accent-1, #c8a21a)' : 'var(--vj-accent-4, #8a6f10)'} !important;
            background-color: ${isLine ? 'var(--vj-accent-1, #c8a21a)' : 'var(--vj-accent-4, #8a6f10)'} !important;
            border-radius: 0 !important;
          }
          .slider-track-cursor::after {
            width: ${isLine ? '6px' : '4px'} !important;
            height: ${isLine ? '10px' : '18px'} !important;
            top: ${isLine ? '4px' : '0'} !important;
            border-radius: 0 !important;
            background: ${isLine ? '#eae7e3' : 'var(--vj-accent-1, #c8a21a)'} !important;
          }
        `;
      }
    }

    if (tagName === 'HA-CONTROL-BUTTON' || tagName === 'HA-BUTTON' || tagName === 'WA-BUTTON' || tagName === 'MD-OUTLINED-BUTTON' || tagName === 'HA-CHIP' || tagName === 'HA-ASSIST-CHIP') {
      css += `
        :host {
          --control-button-border-radius: 0px !important;
          --control-button-background-color: #2b2a28 !important;
          --ha-button-border-radius: 0px !important;
          --wa-border-radius-m: 0px !important;
          color: #bab6b0 !important;
        }
        .button, button, .container {
          border-radius: 0 !important;
          border: none !important;
          outline: none !important;
          font-family: ${mono} !important;
          font-variant-numeric: tabular-nums !important;
        }
        .button:hover, button:hover {
          color: #ffffff !important;
        }
      `;
    }

    if (tagName === 'HUI-ENTITY-BADGE' || tagName === 'HUI-BADGE' || tagName === 'HA-BADGE') {
      css += `
        :host {
          --ha-card-border-radius: 0px !important;
          --ha-card-border-width: 0px !important;
          border: none !important;
        }
        .badge, a, div.badge {
          border-radius: 0 !important;
          background: #232220 !important;
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
          padding: 6px 12px !important;
        }
        .badge, a, div.badge, span, p, .info {
          font-family: ${mono} !important;
          font-variant-numeric: tabular-nums !important;
          font-size: 10.5px !important;
        }
      `;
    }

    if (tagName === 'HA-SWITCH' || tagName === 'MD-SWITCH' || tagName === 'WA-SWITCH') {
      css += `
        :host {
          --switch-checked-button-color: var(--vj-accent-1, #c8a21a) !important;
          --switch-checked-track-color: var(--vj-accent-4, #8a6f10) !important;
          --mdc-theme-secondary: var(--vj-accent-1, #c8a21a) !important;
          --md-switch-selected-track-color: var(--vj-accent-4, #8a6f10) !important;
          --md-switch-selected-handle-color: var(--vj-accent-1, #c8a21a) !important;
          --md-switch-selected-hover-track-color: var(--vj-accent-2, #b59216) !important;
          --md-switch-selected-focus-track-color: var(--vj-accent-4, #8a6f10) !important;
          --wa-color-brand-fill-loud: var(--vj-accent-1, #c8a21a) !important;
        }
      `;
    }

    if (tagName === 'HA-FAB' || tagName === 'MD-FAB') {
      css += `
        :host {
          --mdc-theme-secondary: var(--vj-accent-1, #c8a21a) !important;
          --mdc-theme-on-secondary: #191817 !important;
          --md-fab-container-color: var(--vj-accent-1, #c8a21a) !important;
          --md-sys-color-primary-container: var(--vj-accent-1, #c8a21a) !important;
          --md-sys-color-on-primary-container: #191817 !important;
        }
        button, .mdc-fab {
          background-color: var(--vj-accent-1, #c8a21a) !important;
          color: #191817 !important;
          font-family: ${mono} !important;
          font-weight: 800 !important;
          border-radius: 0 !important;
        }
      `;
    }

    if (tagName === 'HA-DATA-TABLE') {
      css += `
        .mdc-data-table, .mdc-data-table__table-container {
          background-color: #191817 !important;
          border: none !important;
        }
        .mdc-data-table__header-row {
          background-color: #1f1e1d !important;
        }
        .mdc-data-table__header-cell {
          font-family: ${mono} !important;
          font-size: 10.5px !important;
          text-transform: uppercase !important;
          letter-spacing: 0.06em !important;
          color: #8a8680 !important;
        }
        .mdc-data-table__row {
          background-color: #191817 !important;
          border-bottom: 1px solid #242321 !important;
        }
        .mdc-data-table__row:hover {
          background-color: #232220 !important;
        }
      `;
    }

    if (tagName === 'HA-TEXTFIELD' || tagName === 'MD-OUTLINED-TEXT-FIELD' || tagName === 'HA-SEARCH-INPUT' || tagName === 'HA-INPUT-SEARCH' || tagName === 'HA-SELECT') {
      css += `
        :host {
          --mdc-text-field-fill-color: #232220 !important;
          --mdc-text-field-idle-line-color: transparent !important;
          --mdc-text-field-hover-line-color: transparent !important;
          --mdc-select-fill-color: #232220 !important;
          --mdc-select-idle-line-color: transparent !important;
          --md-outlined-field-outline-color: #2b2a28 !important;
          --md-outlined-field-hover-outline-color: #3a3835 !important;
          --md-outlined-field-focus-outline-color: var(--vj-accent-1, #c8a21a) !important;
          --ha-border-radius-md: 0px !important;
        }
        .mdc-text-field, .mdc-select__anchor, input {
          background-color: #232220 !important;
          border-radius: 0 !important;
          font-family: ${sans} !important;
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
          font-family: ${mono} !important;
        }
      `;
    }

    if (
      tagName === 'HA-CONFIG-DASHBOARD' ||
      tagName === 'HA-CONFIG-SYSTEM' ||
      tagName === 'HA-CONFIG-SECTIONS' ||
      tagName === 'HA-CONFIG-NAVIGATION' ||
      tagName === 'HA-NAVIGATION-LIST' ||
      tagName === 'HA-CONFIG-INTEGRATIONS' ||
      tagName === 'HA-CONFIG-INFO' ||
      tagName === 'HA-CONFIG-CLOUD'
    ) {
      css += `
        :host {
          --ha-card-background: transparent !important;
          --card-background-color: transparent !important;
          --md-list-container-color: transparent !important;
          --md-list-item-container-color: #232220 !important;
          --md-list-item-hover-state-layer-opacity: 0 !important;
          --md-list-item-pressed-state-layer-opacity: 0 !important;
        }
        ha-card, .card-content, .content {
          background: transparent !important;
          background-color: transparent !important;
          border: none !important;
          padding: 0 !important;
        }
        ha-divider, hr, .divider {
          display: none !important;
        }
        ha-md-list {
          display: flex !important;
          flex-direction: column !important;
          gap: 6px !important;
          background: transparent !important;
          background-color: transparent !important;
          padding: 0 !important;
        }
        ha-md-list-item, a[role="listitem"] {
          background: #232220 !important;
          background-color: #232220 !important;
          border: none !important;
          border-radius: 0 !important;
          margin: 0 !important;
          min-height: 54px !important;
          transition: background-color 90ms linear;
        }
        ha-md-list-item:hover, a[role="listitem"]:hover {
          background: #2b2a27 !important;
          background-color: #2b2a27 !important;
        }
        ha-md-list-item:hover .icon-background ha-svg-icon,
        ha-md-list-item:hover .icon-background ha-icon {
          color: var(--vj-accent-1, #c8a21a) !important;
        }
        .icon-background {
          background: #2b2a28 !important;
          background-color: #2b2a28 !important;
          color: #bab6b0 !important;
          border-radius: 0 !important;
          width: 34px !important;
          height: 34px !important;
        }
        .icon-background ha-svg-icon, .icon-background ha-icon {
          color: #bab6b0 !important;
          --mdc-icon-size: 18px !important;
        }
        md-ripple, md-focus-ring {
          opacity: 0 !important;
          display: none !important;
        }
      `;
    }

    if (tagName === 'HA-MD-LIST-ITEM') {
      const parentRootHost = host && host.getRootNode && host.getRootNode().host;
      const insideSidebar = parentRootHost && parentRootHost.tagName === 'HA-SIDEBAR';
      if (!insideSidebar) {
        css += `
          :host {
            --md-list-item-container-shape: 0px !important;
            --md-list-item-leading-icon-color: #bab6b0 !important;
            --md-list-item-label-text-font: ${mono} !important;
            --md-list-item-supporting-text-font: ${mono} !important;
            border-radius: 0 !important;
          }
          .headline, [slot="headline"], ::slotted([slot="headline"]) {
            font-family: ${mono} !important;
            font-size: 12.5px !important;
            font-weight: 600 !important;
            color: #eae7e3 !important;
            letter-spacing: -0.01em !important;
          }
          .supporting-text, [slot="supporting-text"], ::slotted([slot="supporting-text"]) {
            font-family: ${mono} !important;
            font-size: 10.5px !important;
            font-weight: 400 !important;
            color: #8a8680 !important;
          }
          md-ripple, md-focus-ring {
            opacity: 0 !important;
            display: none !important;
          }
        `;
      }
    }

    if (tagName === 'HUI-HOME-VIEW' || tagName === 'HA-HOME-VIEW') {
      css += `
        :host, .container, .content, .sections {
          background-color: #191817 !important;
        }
        .container, .content {
          padding: 28px 34px !important;
          gap: ${secGap} !important;
        }
        .areas, .grid {
          gap: ${gap} !important;
          row-gap: ${gap} !important;
          column-gap: ${gap} !important;
        }
        .header, h1, h2 {
          font-family: ${mono} !important;
          font-size: 11px !important;
          font-weight: 800 !important;
          letter-spacing: 0.08em !important;
          text-transform: uppercase !important;
          color: #8a8680 !important;
        }
      `;
    }

    if (tagName === 'HUI-AREA-CARD') {
      css += `
        ha-card, .container {
          background-color: #232220 !important;
          border: none !important;
          border-radius: 0 !important;
        }
        ha-card:hover {
          background-color: #2b2a27 !important;
        }
        .name {
          font-family: ${mono} !important;
          font-size: 12.5px !important;
          font-weight: 700 !important;
          color: #eae7e3 !important;
        }
        .secondary, .sensors, .state {
          font-family: ${mono} !important;
          font-size: 10px !important;
          color: #8a8680 !important;
          font-variant-numeric: tabular-nums !important;
        }
        .icon-container, ha-icon, ha-svg-icon {
          color: #bab6b0 !important;
          background: transparent !important;
          border-radius: 0 !important;
        }
      `;
    }

    return css;
  }

  function extractSectionTitle(sectionEl) {
    const cfg = sectionEl._config || sectionEl.config;
    if (cfg && cfg.title) return String(cfg.title);

    // Check internal shadowRoot header
    if (sectionEl.shadowRoot) {
      const h = sectionEl.shadowRoot.querySelector('.section-header, h2, .header');
      if (h && h.textContent && h.textContent.trim()) return h.textContent.trim();

      // HA 2024.10+: section title lives inside a hui-heading-card!
      const headingCards = sectionEl.shadowRoot.querySelectorAll('hui-heading-card');
      for (const hc of headingCards) {
        const hcCfg = hc._config || hc.config;
        if (hcCfg && hcCfg.heading) return String(hcCfg.heading);
        if (hc.shadowRoot) {
          const t = hc.shadowRoot.querySelector('.title, h1, h2, p');
          if (t && t.textContent && t.textContent.trim()) return t.textContent.trim();
        }
      }

      // Fallback: check first card title/entity in section
      const cards = sectionEl.shadowRoot.querySelectorAll('hui-card');
      for (const c of cards) {
        const cCfg = c._config || c.config;
        if (cCfg) {
          if (cCfg.heading) return String(cCfg.heading);
          if (cCfg.title) return String(cCfg.title);
          if (cCfg.name) return String(cCfg.name);
          if (cCfg.entity) return String(cCfg.entity);
        }
      }
    }
    return '';
  }

  function resolveSectionHue(sectionEl) {
    if (!runtimeConfig.multiSectionColors) {
      return runtimeConfig.baseHue;
    }

    const cfg = sectionEl._config || sectionEl.config;
    if (cfg && cfg.vj_hue !== undefined && cfg.vj_hue !== null) {
      return Number(cfg.vj_hue);
    }

    const clean = extractSectionTitle(sectionEl).trim().toLowerCase();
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

  function writePaletteVars(el, pal) {
    el.style.setProperty('--vj-hue', String(pal.hue));
    el.style.setProperty('--vj-accent-1', pal.a1);
    el.style.setProperty('--vj-accent-2', pal.a2);
    el.style.setProperty('--vj-accent-4', pal.a4);
    el.style.setProperty('--vj-accent-8', pal.a8);
    el.style.setProperty('--vj-card-tint', pal.a8);
    el.style.setProperty('--primary-color', pal.a1);
    el.style.setProperty('--accent-color', pal.a1);
    el.style.setProperty('--mdc-theme-primary', pal.a1);
    el.style.setProperty('--state-active-color', pal.a1);
    el.style.setProperty('--state-light-active-color', pal.a1);
    el.style.setProperty('--state-switch-on-color', pal.a1);
    el.style.setProperty('--state-fan-active-color', pal.a1);
    el.style.setProperty('--state-binary_sensor-active-color', pal.a1);
    el.style.setProperty('--slider-color', pal.a1);
    el.style.setProperty('--tile-color', pal.a1);
  }

  function applySectionPalette(sectionEl) {
    const hue = resolveSectionHue(sectionEl);
    const pal = paletteForHue(hue);
    writePaletteVars(sectionEl, pal);

    // HA 2024.10+: elke hui-heading-card in een section krijgt mogelijk eigen sub-sectiekleur
    if (sectionEl.shadowRoot) {
      let currentPal = pal;
      const children = sectionEl.shadowRoot.querySelectorAll('hui-card, hui-heading-card');
      for (const child of children) {
        const innerHeading = child.tagName === 'HUI-HEADING-CARD'
          ? child
          : child.querySelector && child.querySelector('hui-heading-card');
        if (innerHeading) {
          const hCfg = innerHeading._config || innerHeading.config;
          let hText = (hCfg && hCfg.heading) || '';
          if (!hText && innerHeading.shadowRoot) {
            const t = innerHeading.shadowRoot.querySelector('.title, h1, h2, p');
            if (t) hText = t.textContent || '';
          }
          if (runtimeConfig.multiSectionColors && hText.trim()) {
            const clean = hText.trim().toLowerCase();
            let matched = false;
            for (const rule of runtimeConfig.sectionRules) {
              try {
                if (rule.match && new RegExp(rule.match, 'i').test(clean)) {
                  currentPal = paletteForHue(rule.hue);
                  matched = true;
                  break;
                }
              } catch {}
            }
            if (!matched) currentPal = paletteForHue(runtimeConfig.baseHue);
          }
        }
        writePaletteVars(child, currentPal);
      }
    }
  }

  function applyCardOverridePalette(cardEl) {
    const cfg = cardEl._config || cardEl.config;
    if (!cfg || cfg.vj_hue === undefined) return;
    writePaletteVars(cardEl, paletteForHue(Number(cfg.vj_hue)));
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
    const nextCss = buildShadowCss(host.tagName, host);
    if (styleEl.textContent !== nextCss) {
      styleEl.textContent = nextCss;
    }

    if (host.tagName === 'HUI-SECTION' || host.tagName === 'HUI-GRID-SECTION') {
      applySectionPalette(host);
    } else if (host.tagName && (host.tagName.startsWith('HUI-') || host.tagName === 'BUTTON-CARD')) {
      applyCardOverridePalette(host);
    }

    if (!styledRoots.has(root)) {
      styledRoots.add(root);
      const mo = new MutationObserver(() => {
        walkTree(root);
        if (host.tagName === 'HUI-SECTION' || host.tagName === 'HUI-GRID-SECTION') {
          applySectionPalette(host);
        }
      });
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
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(12,11,10,0.86);display:flex;align-items:center;justify-content:center;padding:20px;font-family:"JetBrains Mono",monospace;';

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
