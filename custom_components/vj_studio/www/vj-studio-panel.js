/**
 * VJ Studio — Home Assistant Sidebar Theme & Layout Editor Panel (<vj-studio-panel>)
 * Versie: 2.0.5
 */
(() => {
  if (customElements.get('vj-studio-panel')) return;

  class VjStudioPanel extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._hass = null;
      this._narrow = false;
      this._panel = null;
      this._activeTab = 'geometrie';
      this._previewTab = 'dashboard';
      this._dirty = false;
      this._saving = false;
      this._toast = '';
      this._toastTimer = null;
      this._draft = null;
      this._unsubscribe = null;
    }

    set hass(value) {
      const first = !this._hass;
      this._hass = value;
      if (first && !this._draft) {
        this._initDraft();
        this._renderShell();
      }
    }

    set narrow(value) {
      const next = Boolean(value);
      if (this._narrow !== next) {
        this._narrow = next;
        if (this.shadowRoot.innerHTML) this._renderHeader();
      }
    }

    set panel(value) {
      this._panel = value;
    }

    connectedCallback() {
      this._initDraft();
      this._renderShell();
      if (this._engine() && typeof this._engine().subscribe === 'function') {
        this._unsubscribe = this._engine().subscribe((cfg) => {
          if (!this._dirty) {
            this._draft = cfg;
            this._renderAll();
          }
        });
      }
    }

    disconnectedCallback() {
      if (this._unsubscribe) {
        try { this._unsubscribe(); } catch {}
        this._unsubscribe = null;
      }
    }

    _engine() {
      return window.VJStudioHA || null;
    }

    _initDraft() {
      const eng = this._engine();
      if (eng && typeof eng.getConfig === 'function') {
        this._draft = eng.getConfig();
      } else {
        this._draft = {
          activePresetId: 'vj-flat-mono',
          presets: [{
            id: 'vj-flat-mono',
            name: 'VJ Studio Flat Mono',
            description: 'Standaard profiel',
            builtIn: true,
            tokens: {
              borderRadius: 0, buttonRadius: 0, badgeRadius: 0, controlRadius: 0, sliderRadius: 0, iconRadius: 0,
              cardGap: 12, cardInnerGap: 10, sectionGap: 28, sectionColumnGap: 28, sectionRowGap: 28, viewPadding: 28,
              cardPadding: 14, cardPaddingX: 14, cardPaddingY: 14, listGap: 6, cardMargin: 0,
              borderWidth: 0, borderColor: '#2b2a28', dividerVisible: false,
              headerBorderColor: '#242321', sidebarBorderColor: '#242321', sidebarItemGap: 0, sidebarItemBorderColor: '#191817',
              surfaceMode: 'grey', canvasBg: '#191817', cardBg: '#232220', cardHoverBg: '#2b2a27',
              sidebarBg: '#191817', headerBg: '#191817',
              fontFamily: 'jetbrains', fontScale: 100, letterSpacing: 0,
              uppercaseHeaders: true, uppercaseTitles: false, headingWeight: 800, bodyWeight: 600,
              sliderStyle: 'bar', sliderHeight: 18, forceAccentSliders: true, respectButtonColors: true, overrideButtonPadding: false,
              monochromeSettingsIcons: true, graphLineWidth: 2, graphFillOpacity: 0.14,
              baseHue: 84, accentSaturation: 100, multiSectionColors: true, sectionRules: []
            }
          }],
          mobileOverrides: { enabled: false, breakpointPx: 640, cardGap: 8, sectionGap: 14, viewPadding: 12, cardPadding: 12, fontScale: 95 },
          customCss: ''
        };
      }
    }

    _activePreset() {
      if (!this._draft || !Array.isArray(this._draft.presets)) return null;
      return this._draft.presets.find((p) => p.id === this._draft.activePresetId) || this._draft.presets[0];
    }

    _tokens() {
      const p = this._activePreset();
      return p ? p.tokens : {};
    }

    _palette(hue, sat) {
      const eng = this._engine();
      if (eng && typeof eng.paletteForHue === 'function') {
        return eng.paletteForHue(hue, sat);
      }
      return { hue: Number(hue || 84), a1: '#c8a21a', a2: '#b59216', a4: '#8a6f10', a8: '#25200e' };
    }

    _fontStack(id) {
      const eng = this._engine();
      const opts = (eng && eng.fontOptions) || [];
      const found = opts.find((f) => f.id === id);
      return found ? found.stack : "'JetBrains Mono', ui-monospace, monospace";
    }

    _showToast(msg) {
      this._toast = msg;
      const el = this.shadowRoot.getElementById('vj-toast');
      if (el) {
        el.textContent = msg;
        el.classList.add('is-visible');
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
      }
    }

    _applyLivePreview() {
      this._dirty = true;
      const eng = this._engine();
      if (eng && typeof eng.previewConfig === 'function') {
        eng.previewConfig(this._draft);
      }
      this._updateDirtyBadge();
      this._renderPreview();
    }

    _updateDirtyBadge() {
      const badge = this.shadowRoot.getElementById('vj-dirty-flag');
      if (badge) {
        badge.textContent = this._dirty ? 'NIET OPGESLAGEN' : 'GESYNCHRONISEERD';
        badge.classList.toggle('is-dirty', this._dirty);
      }
    }

    async _handleSave() {
      if (this._saving) return;
      this._saving = true;
      const btn = this.shadowRoot.getElementById('vj-save-btn');
      if (btn) btn.textContent = 'OPSLAAN...';
      const eng = this._engine();
      if (eng && typeof eng.saveToServer === 'function') {
        const res = await eng.saveToServer(this._draft);
        if (res && res.ok) {
          this._dirty = false;
          this._showToast(res.localOnly ? 'Lokaal opgeslagen' : 'Opgeslagen naar Home Assistant ✓');
        } else {
          this._showToast('Opslaan mislukt: ' + (res && res.error ? res.error : 'onbekend'));
        }
      }
      this._saving = false;
      if (btn) btn.textContent = 'OPSLAAN';
      this._updateDirtyBadge();
    }

    async _handleReset() {
      const eng = this._engine();
      if (eng && typeof eng.resetOnServer === 'function') {
        this._draft = await eng.resetOnServer();
      } else {
        this._initDraft();
      }
      this._dirty = false;
      this._renderAll();
      this._showToast('Standaardinstellingen hersteld');
    }

    _renderShell() {
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
            height: 100%;
            width: 100%;
            background: #191817;
            color: #eae7e3;
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            --vj-p-a1: #c8a21a;
            --vj-p-a4: #8a6f10;
          }
          *, *::before, *::after {
            box-sizing: border-box;
            scrollbar-width: thin;
            scrollbar-color: #3d3a36 #191817;
          }
          .shell {
            display: grid;
            grid-template-rows: auto 1fr;
            height: 100vh;
            width: 100%;
            background: #191817;
          }
          .topbar {
            background: #1d1c1b;
            border-bottom: 1px solid #262523;
            padding: 10px 18px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
          }
          .tb-left, .tb-right {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
          }
          .menu-btn {
            background: #232220;
            color: #eae7e3;
            border: none;
            width: 34px;
            height: 34px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
          }
          .brand {
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #ffffff;
          }
          .brand span { color: var(--vj-p-a1); }
          .sync-flag {
            font-size: 10px;
            font-weight: 700;
            padding: 4px 8px;
            background: #232220;
            color: #8a8680;
            letter-spacing: 0.05em;
          }
          .sync-flag.is-dirty {
            background: #2e2412;
            color: #f0b44c;
          }
          select, input[type="text"], input[type="number"], textarea {
            background: #232220;
            color: #eae7e3;
            border: none;
            font-family: inherit;
            font-size: 11px;
            padding: 8px 10px;
            outline: none;
          }
          select:focus, input[type="text"]:focus, textarea:focus {
            outline: 1px solid var(--vj-p-a1);
          }
          .btn {
            background: #282724;
            color: #eae7e3;
            border: none;
            padding: 8px 12px;
            font-family: inherit;
            font-size: 10.5px;
            font-weight: 800;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            cursor: pointer;
            transition: background-color 90ms linear;
          }
          .btn:hover { background: #33312e; color: #ffffff; }
          .btn.is-primary { background: var(--vj-p-a1); color: #191817; }
          .btn.is-primary:hover { filter: brightness(1.1); }
          .btn.is-danger { background: #3b1918; color: #f08a82; }

          .workspace {
            display: grid;
            grid-template-columns: minmax(420px, 1.15fr) minmax(340px, 0.85fr);
            overflow: hidden;
            min-height: 0;
          }
          @media (max-width: 1024px) {
            .workspace {
              grid-template-columns: 1fr;
              overflow: auto;
            }
            .shell { height: auto; min-height: 100vh; }
          }

          .editor-pane {
            display: flex;
            flex-direction: column;
            border-right: 1px solid #262523;
            min-height: 0;
            background: #191817;
          }
          .tabbar {
            display: flex;
            flex-wrap: wrap;
            gap: 4px;
            padding: 10px 18px;
            background: #1b1a19;
            border-bottom: 1px solid #242321;
          }
          .tab-btn {
            background: #232220;
            color: #9d9891;
            border: none;
            padding: 8px 12px;
            font-family: inherit;
            font-size: 10.5px;
            font-weight: 800;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            cursor: pointer;
          }
          .tab-btn:hover { color: #eae7e3; background: #2b2a27; }
          .tab-btn.is-active { background: var(--vj-p-a1); color: #191817; }

          .editor-body {
            flex: 1;
            overflow-y: auto;
            padding: 18px;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }
          .sec-title {
            font-size: 10.5px;
            font-weight: 800;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--vj-p-a1);
            margin-bottom: 6px;
          }
          .grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }
          @media (max-width: 640px) {
            .grid-2 { grid-template-columns: 1fr; }
          }
          .ctrl-card {
            background: #232220;
            padding: 12px 14px;
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          .ctrl-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            font-size: 11px;
            font-weight: 700;
          }
          .ctrl-label { color: #eae7e3; }
          .ctrl-val { color: var(--vj-p-a1); font-variant-numeric: tabular-nums; font-size: 11px; }
          .ctrl-hint { font-size: 10px; color: #8a8680; line-height: 1.4; }
          .vj-slider {
            position: relative;
            height: 20px;
            background: #171615;
            overflow: hidden;
            cursor: ew-resize;
            margin: 2px 0;
          }
          .vj-slider-fill {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 0;
            background: var(--vj-p-a4);
            pointer-events: none;
          }
          .vj-slider-thumb {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 6px;
            background: var(--vj-p-a1);
            transform: translateX(-50%);
            pointer-events: none;
          }
          .vj-slider input[type="range"] {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            margin: 0;
            opacity: 0;
            cursor: ew-resize;
          }
          input[type="color"] {
            width: 34px;
            height: 26px;
            padding: 0;
            border: none;
            background: transparent;
            cursor: pointer;
          }
          .seg-group {
            display: flex;
            gap: 4px;
          }
          .seg-opt {
            flex: 1;
            background: #2b2a28;
            color: #bab6b0;
            border: none;
            padding: 7px 8px;
            font-family: inherit;
            font-size: 10px;
            font-weight: 700;
            text-transform: uppercase;
            cursor: pointer;
          }
          .seg-opt.is-active {
            background: var(--vj-p-a1);
            color: #191817;
          }
          .rule-item {
            background: #232220;
            padding: 12px;
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          .rule-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
          }
          .rule-swatch {
            width: 12px;
            height: 12px;
            display: inline-block;
            flex-shrink: 0;
          }
          .preset-row {
            background: #232220;
            padding: 12px 14px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
          }
          .preset-row.is-active {
            outline: 1px solid var(--vj-p-a1);
          }

          .preview-pane {
            display: flex;
            flex-direction: column;
            min-height: 0;
            background: #151413;
          }
          .preview-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 18px;
            background: #1b1a19;
            border-bottom: 1px solid #242321;
            gap: 8px;
          }
          .preview-stage {
            flex: 1;
            overflow: auto;
            transition: background-color 120ms linear;
          }
          .toast {
            position: fixed;
            bottom: 18px;
            left: 50%;
            transform: translateX(-50%) translateY(14px);
            background: #2a2618;
            color: var(--vj-p-a1);
            padding: 10px 16px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.04em;
            opacity: 0;
            pointer-events: none;
            transition: opacity 150ms ease, transform 150ms ease;
            z-index: 9999;
          }
          .toast.is-visible {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        </style>
        <div class="shell">
          <header class="topbar" id="vj-topbar"></header>
          <div class="workspace">
            <section class="editor-pane">
              <div class="tabbar" id="vj-tabbar"></div>
              <div class="editor-body" id="vj-editor-body"></div>
            </section>
            <section class="preview-pane">
              <div class="preview-head" id="vj-preview-head"></div>
              <div class="preview-stage" id="vj-preview-stage"></div>
            </section>
          </div>
        </div>
        <div class="toast" id="vj-toast"></div>
      `;

      this._bindRootEvents();
      this._renderAll();
    }

    _renderAll() {
      const t = this._tokens();
      const pal = this._palette(t.baseHue, t.accentSaturation);
      this.style.setProperty('--vj-p-a1', pal.a1);
      this.style.setProperty('--vj-p-a4', pal.a4);
      this._renderHeader();
      this._renderTabbar();
      this._renderEditorBody();
      this._renderPreviewHead();
      this._renderPreview();
    }

    _renderHeader() {
      const tb = this.shadowRoot.getElementById('vj-topbar');
      if (!tb) return;
      const presets = (this._draft && this._draft.presets) || [];
      const activeId = this._draft ? this._draft.activePresetId : '';

      tb.innerHTML = `
        <div class="tb-left">
          ${this._narrow ? '<button type="button" class="menu-btn" id="vj-ha-menu" title="Menu">☰</button>' : ''}
          <div class="brand">VJ STUDIO <span>· THEME &amp; LAYOUT EDITOR</span></div>
          <span class="sync-flag ${this._dirty ? 'is-dirty' : ''}" id="vj-dirty-flag">${this._dirty ? 'NIET OPGESLAGEN' : 'GESYNCHRONISEERD'}</span>
        </div>
        <div class="tb-right">
          <select id="vj-preset-select" title="Kies actieve preset">
            ${presets.map((p) => `<option value="${p.id}" ${p.id === activeId ? 'selected' : ''}>${p.name}</option>`).join('')}
          </select>
          <button type="button" class="btn" id="vj-new-preset">+ Preset</button>
          <button type="button" class="btn" id="vj-toggle-dock" title="Zwevend live-venster op elk dashboard">Live Dock</button>
          <button type="button" class="btn" id="vj-reset-btn">Herstel</button>
          <button type="button" class="btn is-primary" id="vj-save-btn">Opslaan</button>
        </div>
      `;
    }

    _renderTabbar() {
      const bar = this.shadowRoot.getElementById('vj-tabbar');
      if (!bar) return;
      const tabs = [
        { id: 'geometrie', label: 'Geometrie & Ruimte' },
        { id: 'typografie', label: 'Typografie' },
        { id: 'kleuren', label: 'Kleuren & Secties' },
        { id: 'sliders', label: 'Sliders & Iconen' },
        { id: 'presets', label: 'Presets & Geavanceerd' }
      ];
      bar.innerHTML = tabs.map((tb) => `
        <button type="button" class="tab-btn ${this._activeTab === tb.id ? 'is-active' : ''}" data-tab="${tb.id}">${tb.label}</button>
      `).join('');
    }

    _sliderMarkup(attrs, val, min, max, step, fillBg = '', thumbBg = '') {
      const span = Math.max(0.0001, Number(max) - Number(min));
      const pct = Math.max(0, Math.min(100, ((Number(val) - Number(min)) / span) * 100));
      return `
        <div class="vj-slider">
          <div class="vj-slider-fill" style="width:${pct}%;${fillBg ? 'background:' + fillBg + ';' : ''}"></div>
          <div class="vj-slider-thumb" style="left:${pct}%;${thumbBg ? 'background:' + thumbBg + ';' : ''}"></div>
          <input type="range" min="${min}" max="${max}" step="${step}" value="${val}" ${attrs} />
        </div>
      `;
    }

    _rangeCard(label, key, min, max, step, unit, hint = '', fallback = 0) {
      const t = this._tokens();
      const val = Number(t[key] ?? fallback);
      return `
        <div class="ctrl-card">
          <div class="ctrl-top">
            <span class="ctrl-label">${label}</span>
            <span class="ctrl-val" data-val-for="${key}">${val}${unit}</span>
          </div>
          ${this._sliderMarkup(`data-token-range="${key}" data-unit="${unit}"`, val, min, max, step)}
          ${hint ? `<div class="ctrl-hint">${hint}</div>` : ''}
        </div>
      `;
    }

    _toggleCard(label, key, optTrue, optFalse, hint = '', defaultVal = false) {
      const t = this._tokens();
      const val = t[key] === undefined ? Boolean(defaultVal) : Boolean(t[key]);
      return `
        <div class="ctrl-card">
          <div class="ctrl-top">
            <span class="ctrl-label">${label}</span>
            <span class="ctrl-val" data-bool-for="${key}">${val ? optTrue : optFalse}</span>
          </div>
          <div class="seg-group">
            <button type="button" class="seg-opt ${val ? 'is-active' : ''}" data-token-bool="${key}:1">${optTrue}</button>
            <button type="button" class="seg-opt ${!val ? 'is-active' : ''}" data-token-bool="${key}:0">${optFalse}</button>
          </div>
          ${hint ? `<div class="ctrl-hint">${hint}</div>` : ''}
        </div>
      `;
    }

    _renderEditorBody() {
      const body = this.shadowRoot.getElementById('vj-editor-body');
      if (!body) return;
      const t = this._tokens();

      if (this._activeTab === 'geometrie') {
        const cPadX = t.cardPaddingX ?? t.cardPadding ?? 14;
        const cPadY = t.cardPaddingY ?? t.cardPadding ?? 14;
        const sideItemBorderCol = t.sidebarItemBorderColor || t.canvasBg || '#191817';
        const headBorderCol = t.headerBorderColor || '#242321';
        const sideBorderCol = t.sidebarBorderColor || '#242321';
        const bdgRad = t.badgeRadius ?? t.buttonRadius ?? 0;
        const ctrlRad = t.controlRadius ?? t.buttonRadius ?? 0;
        const sldRad = t.sliderRadius ?? 0;
        body.innerHTML = `
          <div>
            <div class="sec-title">Hoeken &amp; Vorm</div>
            <div class="grid-2">
              ${this._rangeCard('Corner Radius (Kaarten)', 'borderRadius', 0, 24, 1, 'px', '0px = volledig strak en hoekig voor tegels/kaarten')}
              ${this._rangeCard('Knop Radius (Button-Cards)', 'buttonRadius', 0, 24, 1, 'px', 'Alleen voor button-cards en ha-buttons')}
              ${this._rangeCard('Badge &amp; Chip Radius', 'badgeRadius', 0, 24, 1, 'px', 'Alleen voor status-badges en Mushroom chips', bdgRad)}
              ${this._rangeCard('Kaart-Control Radius', 'controlRadius', 0, 24, 1, 'px', 'Kleine actieknoppen in lampkaarten (thermometer, kleur)', ctrlRad)}
              ${this._rangeCard('Slider Corner Radius', 'sliderRadius', 0, 24, 1, 'px', 'Hoeken van sliders (volledig los van kaart-hoeken)', sldRad)}
              ${this._rangeCard('Icoon-vak Radius', 'iconRadius', 0, 24, 1, 'px', 'Vierkant of rond voor lamp-, Mushroom- en instellingen-iconen')}
              ${this._rangeCard('Border Dikte', 'borderWidth', 0, 3, 1, 'px', '0px = strikt no-border beleid')}
            </div>
          </div>
          <div>
            <div class="sec-title">Ruimte, Padding &amp; Margin</div>
            <div class="grid-2">
              ${this._rangeCard('Kaart Gap (Tussen Kaarten)', 'cardGap', 2, 32, 1, 'px', 'Alleen ruimte tussen losse tegels/kaarten onderling')}
              ${this._rangeCard('Kaart Element Gap (Binnenin)', 'cardInnerGap', 2, 24, 1, 'px', 'Ruimte binnen een kaart tussen icoon, tekst en slider', 10)}
              ${this._rangeCard('Kaart Padding Horizontaal', 'cardPaddingX', 4, 36, 1, 'px', 'Links en rechts binnenruimte in kaarten', cPadX)}
              ${this._rangeCard('Kaart Padding Verticaal', 'cardPaddingY', 4, 36, 1, 'px', 'Boven en onder binnenruimte in kaarten', cPadY)}
              ${this._rangeCard('Sectie Gap Breedte (Horizontaal)', 'sectionColumnGap', 8, 64, 1, 'px', 'Ruimte tussen kolommen naast elkaar', t.sectionGap)}
              ${this._rangeCard('Sectie Gap Hoogte (Verticaal)', 'sectionRowGap', 8, 64, 1, 'px', 'Verticale ruimte tussen secties onder elkaar', t.sectionGap)}
              ${this._rangeCard('Dashboard View Padding', 'viewPadding', 4, 56, 1, 'px', 'Buitenmarge van de hele pagina')}
              ${this._rangeCard('Instellingen Rij-Gap', 'listGap', 0, 20, 1, 'px', 'Ruimte tussen losse Instellingen-strips')}
              ${this._rangeCard('Kaart Buiten-Inset (Margin)', 'cardMargin', 0, 20, 1, 'px', 'Extra inspringing rond elke individuele kaart')}
              ${this._toggleCard('Button-Card Padding &amp; Hoogte', 'overrideButtonPadding', 'Kaart Padding', 'Eigen Padding &amp; Hoogte', 'Behoud eigen button-card hoogte (bijv. 50px) &amp; padding; hoeken en gap blijven actief', false)}
            </div>
          </div>
          <div>
            <div class="sec-title">Scheiding, Sidebar Lijnen &amp; Randkleuren</div>
            <div class="grid-2">
              ${this._toggleCard('Header &amp; Sidebar Buitenlijn', 'dividerVisible', '1px Lijn', 'Geen Lijn', 'Enkele 1px scheidingslijn (geen dubbele lijn)')}
              <div class="ctrl-card">
                <div class="ctrl-top">
                  <span class="ctrl-label">Kaart Border Kleur</span>
                  <span class="ctrl-val" data-color-val="borderColor">${t.borderColor}</span>
                </div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <input type="color" value="${t.borderColor}" data-token-color="borderColor" />
                  <span class="ctrl-hint">Randkleur van kaarten &amp; badges bij Border Dikte &gt; 0px</span>
                </div>
              </div>
              <div class="ctrl-card">
                <div class="ctrl-top">
                  <span class="ctrl-label">Header Lijn Kleur</span>
                  <span class="ctrl-val" data-color-val="headerBorderColor">${headBorderCol}</span>
                </div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <input type="color" value="${headBorderCol}" data-token-color="headerBorderColor" />
                  <span class="ctrl-hint">Kleur van de 1px onderlijn onder de bovenbalk (bij 1px Lijn)</span>
                </div>
              </div>
              <div class="ctrl-card">
                <div class="ctrl-top">
                  <span class="ctrl-label">Sidebar Buitenlijn Kleur</span>
                  <span class="ctrl-val" data-color-val="sidebarBorderColor">${sideBorderCol}</span>
                </div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <input type="color" value="${sideBorderCol}" data-token-color="sidebarBorderColor" />
                  <span class="ctrl-hint">Kleur van de 1px lijn tussen sidebar en dashboard</span>
                </div>
              </div>
              ${this._rangeCard('Sidebar Item Lijn / Gap', 'sidebarItemGap', 0, 4, 1, 'px', 'Volledige breedte lijn tussen sidebar-items (bijv. 1px)', 0)}
              <div class="ctrl-card">
                <div class="ctrl-top">
                  <span class="ctrl-label">Sidebar Item Lijn Kleur</span>
                  <span class="ctrl-val" data-color-val="sidebarItemBorderColor">${sideItemBorderCol}</span>
                </div>
                <div style="display:flex;align-items:center;gap:10px;justify-content:space-between;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <input type="color" value="${sideItemBorderCol}" data-token-color="sidebarItemBorderColor" />
                    <span class="ctrl-hint">Lijnkleur tussen items</span>
                  </div>
                  <button type="button" class="btn" data-match-canvas="sidebarItemBorderColor" style="padding:5px 8px;font-size:9px;">= Dashboard</button>
                </div>
              </div>
            </div>
          </div>
        `;
        return;
      }

      if (this._activeTab === 'typografie') {
        const eng = this._engine();
        const fonts = (eng && eng.fontOptions) || [
          { id: 'jetbrains', label: 'JetBrains Mono' },
          { id: 'ibm', label: 'IBM Plex Mono' },
          { id: 'space', label: 'Space Mono' },
          { id: 'jakarta', label: 'Plus Jakarta Sans' },
          { id: 'dm', label: 'DM Sans' },
          { id: 'system', label: 'Systeem Sans' }
        ];
        body.innerHTML = `
          <div>
            <div class="sec-title">Lettertype &amp; Schaal</div>
            <div class="grid-2">
              <div class="ctrl-card">
                <div class="ctrl-top">
                  <span class="ctrl-label">Hoofd Lettertype</span>
                  <span class="ctrl-val">${t.fontFamily}</span>
                </div>
                <select data-token-select="fontFamily">
                  ${fonts.map((f) => `<option value="${f.id}" ${t.fontFamily === f.id ? 'selected' : ''}>${f.label}</option>`).join('')}
                </select>
                <div class="ctrl-hint">Past direct het lettertype in sidebar, tabs en kaarten aan</div>
              </div>
              ${this._rangeCard('Lettergrootte Schaal', 'fontScale', 80, 125, 1, '%')}
              ${this._rangeCard('Koppen Dikte (Weight)', 'headingWeight', 500, 800, 100, '')}
              ${this._rangeCard('Tekst Dikte (Weight)', 'bodyWeight', 400, 700, 100, '')}
              ${this._rangeCard('Extra Letter-Spacing', 'letterSpacing', -0.03, 0.10, 0.01, 'em')}
            </div>
          </div>
          <div>
            <div class="sec-title">Hoofdletters (Case-Hiërarchie)</div>
            <div class="grid-2">
              ${this._toggleCard('Sectietitels, Sidebar &amp; Tabs', 'uppercaseHeaders', 'UPPERCASE', 'Normaal')}
              ${this._toggleCard('Entiteit &amp; Lamp-namen', 'uppercaseTitles', 'UPPERCASE', 'Normaal')}
            </div>
          </div>
        `;
        return;
      }

      if (this._activeTab === 'kleuren') {
        const pal = this._palette(t.baseHue, t.accentSaturation);
        const rules = Array.isArray(t.sectionRules) ? t.sectionRules : [];
        body.innerHTML = `
          <div>
            <div class="sec-title">Oppervlakken &amp; Kleurbasis</div>
            <div class="grid-2">
              <div class="ctrl-card">
                <div class="ctrl-top">
                  <span class="ctrl-label">Oppervlak-modus</span>
                  <span class="ctrl-val">${t.surfaceMode}</span>
                </div>
                <div class="seg-group">
                  <button type="button" class="seg-opt ${t.surfaceMode === 'grey' ? 'is-active' : ''}" data-token-choice="surfaceMode:grey">Grijs</button>
                  <button type="button" class="seg-opt ${t.surfaceMode === 'tinted' ? 'is-active' : ''}" data-token-choice="surfaceMode:tinted">Tonaal</button>
                  <button type="button" class="seg-opt ${t.surfaceMode === 'contrast' ? 'is-active' : ''}" data-token-choice="surfaceMode:contrast">Contrast</button>
                </div>
              </div>
              ${this._toggleCard('Sectie Kleurmodus', 'multiSectionColors', 'Multi-Kleur', 'Uniform')}
              ${this._rangeCard('Basis Theme Hue', 'baseHue', 0, 360, 1, '°')}
              ${this._rangeCard('Accent Verzadiging', 'accentSaturation', 40, 130, 5, '%')}
            </div>
            <div class="grid-2" style="margin-top:8px;">
              <div class="ctrl-card">
                <div class="ctrl-top"><span class="ctrl-label">Dashboard Achtergrond</span><span class="ctrl-val" data-color-val="canvasBg">${t.canvasBg}</span></div>
                <input type="color" value="${t.canvasBg}" data-token-color="canvasBg" />
              </div>
              <div class="ctrl-card">
                <div class="ctrl-top"><span class="ctrl-label">Kaart Oppervlak</span><span class="ctrl-val" data-color-val="cardBg">${t.cardBg}</span></div>
                <input type="color" value="${t.cardBg}" data-token-color="cardBg" />
              </div>
              <div class="ctrl-card">
                <div class="ctrl-top"><span class="ctrl-label">Sidebar Achtergrond</span><span class="ctrl-val" data-color-val="sidebarBg">${t.sidebarBg || t.canvasBg}</span></div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <input type="color" value="${t.sidebarBg || t.canvasBg}" data-token-color="sidebarBg" />
                  <button type="button" class="btn" data-match-canvas="sidebarBg" style="padding:5px 8px;font-size:9px;">= Dashboard</button>
                </div>
              </div>
              <div class="ctrl-card">
                <div class="ctrl-top"><span class="ctrl-label">Header Achtergrond</span><span class="ctrl-val" data-color-val="headerBg">${t.headerBg || t.canvasBg}</span></div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <input type="color" value="${t.headerBg || t.canvasBg}" data-token-color="headerBg" />
                  <button type="button" class="btn" data-match-canvas="headerBg" style="padding:5px 8px;font-size:9px;">= Dashboard</button>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <div class="sec-title" style="margin:0;">Per-Sectie Kleurregels (${rules.length})</div>
              <button type="button" class="btn" id="vj-add-rule">+ Regel</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${rules.map((r, idx) => {
                const rp = this._palette(r.hue, t.accentSaturation);
                return `
                  <div class="rule-item">
                    <div class="rule-head">
                      <div style="display:flex;align-items:center;gap:8px;flex:1;">
                        <span class="rule-swatch" id="vj-rsw-${idx}" style="background:${rp.a1};"></span>
                        <input type="text" value="${r.label}" data-rule-label="${idx}" style="flex:1;padding:5px 8px;" />
                      </div>
                      <span class="ctrl-val" id="vj-rdeg-${idx}">${r.hue}°</span>
                      <button type="button" class="btn is-danger" data-del-rule="${idx}" style="padding:5px 8px;">×</button>
                    </div>
                    ${this._sliderMarkup(`data-rule-hue="${idx}"`, r.hue, 0, 360, 1, rp.a4, rp.a1)}
                    <input type="text" value="${r.match}" data-rule-match="${idx}" placeholder="Regex filter op sectietitel (bijv. tuin|buiten)" />
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        return;
      }

      if (this._activeTab === 'sliders') {
        body.innerHTML = `
          <div>
            <div class="sec-title">Sliders, Knoppen &amp; Bediening</div>
            <div class="grid-2">
              <div class="ctrl-card">
                <div class="ctrl-top">
                  <span class="ctrl-label">Slider Stijl</span>
                  <span class="ctrl-val">${t.sliderStyle}</span>
                </div>
                <div class="seg-group">
                  <button type="button" class="seg-opt ${t.sliderStyle === 'bar' ? 'is-active' : ''}" data-token-choice="sliderStyle:bar">Balk</button>
                  <button type="button" class="seg-opt ${t.sliderStyle === 'line' ? 'is-active' : ''}" data-token-choice="sliderStyle:line">Lijn</button>
                  <button type="button" class="seg-opt ${t.sliderStyle === 'minimal' ? 'is-active' : ''}" data-token-choice="sliderStyle:minimal">Min</button>
                </div>
              </div>
              ${this._rangeCard('Slider Hoogte', 'sliderHeight', 6, 48, 1, 'px', 'Tot 48px zodat sliders exact even hoog kunnen als kaart-knoppen (ca. 36–42px)')}
              ${this._toggleCard('Accent Kleur op Lamp-Sliders', 'forceAccentSliders', 'Forceren', 'HA Kleur', 'Vervangt standaard oranje lamp-kleuren door jouw sectie-accent', true)}
              ${this._toggleCard('Button-Card Eigen Kleur', 'respectButtonColors', 'Eigen Kleur', 'Forceer Grijs', 'Behoudt eigen state-/achtergrondkleuren op button-cards; gebruikt grijs als standaard zonder kleur', true)}
              ${this._toggleCard('Instellingen &amp; Systeem Iconen', 'monochromeSettingsIcons', 'Monochroom', 'Origineel', 'Dempt felle regenboog-cirkels naar vlakke grijze vierkanten', true)}
            </div>
          </div>
          <div>
            <div class="sec-title">Sensoren &amp; Grafieken</div>
            <div class="grid-2">
              ${this._rangeCard('Grafiek Lijndikte', 'graphLineWidth', 1, 5, 0.5, 'px')}
              ${this._rangeCard('Grafiek Vulling Opacity', 'graphFillOpacity', 0, 0.5, 0.02, '')}
            </div>
          </div>
        `;
        return;
      }

      if (this._activeTab === 'presets') {
        const presets = (this._draft && this._draft.presets) || [];
        const active = this._activePreset();
        const mob = (this._draft && this._draft.mobileOverrides) || {};
        body.innerHTML = `
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <div class="sec-title" style="margin:0;">Opgeslagen Presets (${presets.length})</div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn" id="vj-dup-preset">Dupliceer Huidige</button>
                <button type="button" class="btn" id="vj-export-json">Export JSON</button>
                <button type="button" class="btn" id="vj-import-json">Import JSON</button>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${presets.map((p) => {
                const isAct = p.id === this._draft.activePresetId;
                return `
                  <div class="preset-row ${isAct ? 'is-active' : ''}">
                    <div style="display:flex;flex-direction:column;gap:3px;flex:1;">
                      <span style="font-size:12px;font-weight:700;color:#fff;">${p.name} ${p.builtIn ? '<span style="font-size:9px;color:#8a8680;">(STANDAARD)</span>' : ''}</span>
                      <span style="font-size:10px;color:#8a8680;">${p.tokens.borderRadius}px hoeken · ${p.tokens.cardGap}px gap · ${p.tokens.fontFamily}</span>
                    </div>
                    <div style="display:flex;gap:6px;">
                      <button type="button" class="btn ${isAct ? 'is-primary' : ''}" data-activate-preset="${p.id}">${isAct ? 'Actief' : 'Kies'}</button>
                      ${!p.builtIn ? `<button type="button" class="btn is-danger" data-del-preset="${p.id}">×</button>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            ${active && !active.builtIn ? `
              <div class="ctrl-card" style="margin-top:8px;">
                <div class="ctrl-top"><span class="ctrl-label">Hernoem Actieve Preset</span></div>
                <input type="text" id="vj-rename-preset" value="${active.name}" />
              </div>
            ` : ''}
          </div>

          <div>
            <div class="sec-title">Mobiel &amp; Wandtablet Overrides</div>
            <div class="grid-2">
              <div class="ctrl-card">
                <div class="ctrl-top">
                  <span class="ctrl-label">Aangepast voor Mobiel/Smalle Schermen</span>
                  <span class="ctrl-val">${mob.enabled ? 'Aan' : 'Uit'}</span>
                </div>
                <div class="seg-group">
                  <button type="button" class="seg-opt ${mob.enabled ? 'is-active' : ''}" data-mob-bool="1">Aan</button>
                  <button type="button" class="seg-opt ${!mob.enabled ? 'is-active' : ''}" data-mob-bool="0">Uit</button>
                </div>
              </div>
              <div class="ctrl-card">
                <div class="ctrl-top"><span class="ctrl-label">Breekpunt Breedte</span><span class="ctrl-val" data-mob-val="breakpointPx">${mob.breakpointPx || 640}px</span></div>
                ${this._sliderMarkup('data-mob-range="breakpointPx"', mob.breakpointPx || 640, 380, 1024, 10)}
              </div>
              <div class="ctrl-card">
                <div class="ctrl-top"><span class="ctrl-label">Mobiele Kaart Gap</span><span class="ctrl-val" data-mob-val="cardGap">${mob.cardGap ?? 8}px</span></div>
                ${this._sliderMarkup('data-mob-range="cardGap"', mob.cardGap ?? 8, 2, 24, 1)}
              </div>
              <div class="ctrl-card">
                <div class="ctrl-top"><span class="ctrl-label">Mobiele View Padding</span><span class="ctrl-val" data-mob-val="viewPadding">${mob.viewPadding ?? 12}px</span></div>
                ${this._sliderMarkup('data-mob-range="viewPadding"', mob.viewPadding ?? 12, 2, 32, 1)}
              </div>
            </div>
          </div>

          <div>
            <div class="sec-title">Extra Custom CSS (Shadow DOM)</div>
            <div class="ctrl-card">
              <textarea id="vj-custom-css" rows="5" placeholder="/* Bijv. extra styling voor specifieke elementen */" style="width:100%;resize:vertical;">${this._draft.customCss || ''}</textarea>
              <div class="ctrl-hint">Tip: Open de Live Dock op elk dashboard (Alt+Shift+V) en klik op INSPECTEER om elk element direct te herkennen.</div>
            </div>
          </div>
        `;
      }
    }

    _renderPreviewHead() {
      const head = this.shadowRoot.getElementById('vj-preview-head');
      if (!head) return;
      head.innerHTML = `
        <span style="font-size:10.5px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:#8a8680;">Live Preview</span>
        <div class="seg-group" style="max-width:300px;">
          <button type="button" class="seg-opt ${this._previewTab === 'dashboard' ? 'is-active' : ''}" data-prev-tab="dashboard">Dashboard</button>
          <button type="button" class="seg-opt ${this._previewTab === 'settings' ? 'is-active' : ''}" data-prev-tab="settings">Instellingen</button>
          <button type="button" class="seg-opt ${this._previewTab === 'sensor' ? 'is-active' : ''}" data-prev-tab="sensor">Grafiek</button>
        </div>
      `;
    }

    _renderPreview() {
      const stage = this.shadowRoot.getElementById('vj-preview-stage');
      if (!stage) return;
      const t = this._tokens();
      const pal = this._palette(t.baseHue, t.accentSaturation);
      const scale = Number(t.fontScale || 100) / 100;
      const font = this._fontStack(t.fontFamily);
      const border = Number(t.borderWidth) > 0 ? `${t.borderWidth}px solid ${t.borderColor}` : 'none';
      const headTransform = t.uppercaseHeaders ? 'uppercase' : 'none';
      const titleTransform = t.uppercaseTitles ? 'uppercase' : 'none';
      const pad = `${t.viewPadding}px`;
      const gap = `${t.cardGap}px`;
      const innerGap = `${t.cardInnerGap ?? 10}px`;
      const cPadX = `${t.cardPaddingX ?? t.cardPadding ?? 14}px`;
      const cPadY = `${t.cardPaddingY ?? t.cardPadding ?? 14}px`;
      const cPad = `${cPadY} ${cPadX}`;
      const rad = `${t.borderRadius}px`;
      const bRad = `${t.buttonRadius ?? t.borderRadius}px`;
      const badgeRad = `${t.badgeRadius ?? t.buttonRadius ?? 0}px`;
      const ctrlRad = `${t.controlRadius ?? t.buttonRadius ?? 0}px`;
      const slRad = Math.max(0, Number(t.sliderRadius ?? 0));
      const iRad = `${t.iconRadius ?? t.borderRadius}px`;
      const slH = Number(t.sliderHeight || 18);
      const isLine = t.sliderStyle === 'line';
      const isMin = t.sliderStyle === 'minimal';
      const keepBtnCol = t.respectButtonColors !== false;
      const overrideBtnPad = Boolean(t.overrideButtonPadding);
      const btnPad = overrideBtnPad ? cPad : '12px 10px';
      const btnMinH = overrideBtnPad ? 'auto' : '46px';
      const sidebarBg = t.sidebarBg || t.canvasBg;
      const headerBg = t.headerBg || t.canvasBg;
      const headLine = t.dividerVisible ? `1px solid ${t.headerBorderColor || '#242321'}` : 'none';
      const sideLine = t.dividerVisible ? `1px solid ${t.sidebarBorderColor || '#242321'}` : 'none';
      const sItemGap = Number(t.sidebarItemGap || 0);
      const sItemLine = sItemGap > 0 ? `${sItemGap}px solid ${t.sidebarItemBorderColor || t.canvasBg}` : 'none';

      const secRow = `${t.sectionRowGap ?? t.sectionGap}px`;
      const baseStyle = `background:${t.canvasBg};padding:${pad};font-family:${font};flex:1;display:flex;flex-direction:column;gap:${secRow};`;

      if (this._previewTab === 'settings') {
        const items = [
          { title: 'Home Assistant Cloud', sub: 'Spraakassistenten & externe toegang', color: '#4589f5' },
          { title: 'Apparaten en diensten', sub: 'Integraties, entiteiten en helpers', color: '#39b870' },
          { title: 'Automatiseringen en scènes', sub: 'Scripts, blauwdrukken en schema’s', color: '#e08438' },
          { title: 'Systeem', sub: 'Updates, back-ups, netwerk en opslag', color: '#9a78e8' }
        ];
        stage.innerHTML = `
          <div style="${baseStyle};min-height:100%;">
            <div style="font-size:${11 * scale}px;font-weight:${t.headingWeight};text-transform:${headTransform};letter-spacing:0.08em;color:#8a8680;">Instellingen</div>
            <div style="display:flex;flex-direction:column;gap:${t.listGap}px;">
              ${items.map((it) => `
                <div style="background:${t.cardBg};border:${border};border-radius:${rad};padding:${cPad};display:flex;align-items:center;gap:14px;">
                  <div style="width:34px;height:34px;border-radius:${iRad};background:${t.monochromeSettingsIcons ? '#2b2a28' : it.color};color:${t.monochromeSettingsIcons ? '#bab6b0' : '#ffffff'};display:grid;place-items:center;font-weight:800;font-size:13px;">■</div>
                  <div style="display:flex;flex-direction:column;gap:2px;">
                    <span style="font-size:${12.5 * scale}px;font-weight:${t.bodyWeight};color:#eae7e3;text-transform:${titleTransform};">${it.title}</span>
                    <span style="font-size:${10.5 * scale}px;color:#8a8680;">${it.sub}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
        return;
      }

      if (this._previewTab === 'sensor') {
        stage.innerHTML = `
          <div style="${baseStyle};min-height:100%;">
            <div style="background:${t.cardBg};border:${border};border-radius:${rad};overflow:hidden;">
              <div style="padding:${cPadY} ${cPadX} 4px ${cPadX};display:flex;justify-content:space-between;align-items:baseline;border-bottom:${t.dividerVisible ? '1px solid #1b1a18' : 'none'};">
                <span style="font-size:${10.5 * scale}px;font-weight:${t.headingWeight};text-transform:${headTransform};color:${pal.a1};letter-spacing:0.07em;">Kamer Temperatuur</span>
                <span style="font-size:${20 * scale}px;font-weight:${t.headingWeight};color:#fff;font-variant-numeric:tabular-nums;">20.4°C</span>
              </div>
              <svg viewBox="0 0 360 90" style="width:100%;height:110px;display:block;">
                <polygon points="0,72 60,64 120,66 180,48 240,34 300,26 360,22 360,90 0,90" fill="${pal.a1}" fill-opacity="${t.graphFillOpacity}" />
                <polyline points="0,72 60,64 120,66 180,48 240,34 300,26 360,22" fill="none" stroke="${pal.a1}" stroke-width="${t.graphLineWidth}" />
              </svg>
            </div>
          </div>
        `;
        return;
      }

      const trackBg = isLine ? 'transparent' : '#2b2a28';
      const fillH = isLine ? 2 : (isMin ? 6 : slH);
      const fillColor = t.forceAccentSliders ? (isLine ? pal.a1 : pal.a4) : '#d89b52';

      stage.innerHTML = `
        <div style="display:grid;grid-template-columns:124px 1fr;min-height:100%;background:${t.canvasBg};font-family:${font};">
          <div style="background:${sidebarBg};border-right:${sideLine};display:flex;flex-direction:column;justify-content:space-between;padding:0;margin:0;">
            <div>
              <div style="background:${sidebarBg};border-bottom:${sItemGap > 0 ? sItemLine : (t.dividerVisible ? sideLine : 'none')};padding:11px 12px;font-size:10px;font-weight:${t.headingWeight};text-transform:${headTransform};color:#eae7e3;letter-spacing:0.06em;">HOME</div>
              ${['Overview', 'Home', 'Map', 'Energy'].map((nav, idx) => `
                <div style="background:${sidebarBg};border-bottom:${sItemLine};border-left:2px solid ${idx === 1 ? pal.a1 : 'transparent'};padding:9px 12px;font-size:10px;font-weight:700;text-transform:${headTransform};color:${idx === 1 ? pal.a1 : '#9d9891'};">${nav}</div>
              `).join('')}
            </div>
            <div>
              <div style="background:${sidebarBg};border-top:${sItemLine};border-bottom:${sItemLine};padding:9px 12px;font-size:10px;font-weight:700;text-transform:${headTransform};color:#9d9891;">Settings</div>
              <div style="background:${sidebarBg};border-bottom:${sItemLine};padding:9px 12px;font-size:10px;font-weight:700;text-transform:${headTransform};color:#9d9891;">Notifications</div>
              <div style="background:${sidebarBg};border-bottom:${sItemLine};padding:9px 12px;display:flex;align-items:center;gap:7px;font-size:10px;font-weight:700;text-transform:${headTransform};color:#eae7e3;">
                <span style="width:16px;height:16px;background:${pal.a1};color:#191817;display:grid;place-items:center;font-size:9px;font-weight:800;">F</span>
                <span>Florian</span>
              </div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;min-width:0;">
            <div style="background:${headerBg};border-bottom:${headLine};padding:11px 16px;display:flex;gap:14px;align-items:center;">
              <span style="font-size:10px;font-weight:${t.headingWeight};color:${pal.a1};border-bottom:2px solid ${pal.a1};padding-bottom:2px;">HOME</span>
              <span style="font-size:10px;font-weight:700;color:#8a8680;">TUIN</span>
              <span style="font-size:10px;font-weight:700;color:#8a8680;">KLIMAAT</span>
            </div>
            <div style="${baseStyle}">
              <div style="display:flex;flex-wrap:wrap;gap:${gap};">
                <span style="background:${t.cardBg};border:${border};border-radius:${badgeRad};padding:5px 10px;font-size:${10 * scale}px;color:#eae7e3;">Florian · Home</span>
                <span style="background:${t.cardBg};border:${border};border-radius:${badgeRad};padding:5px 10px;font-size:${10 * scale}px;color:#eae7e3;">19.4 °C</span>
              </div>

              <div>
                <div style="font-size:${10.5 * scale}px;font-weight:${t.headingWeight};text-transform:${headTransform};letter-spacing:0.09em;color:${pal.a1};margin-bottom:8px;">Buttons</div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:${gap};">
                  <div style="background:${keepBtnCol ? pal.a8 : t.cardBg};color:${keepBtnCol ? pal.a1 : '#eae7e3'};border:${border};border-radius:${bRad};padding:${btnPad};min-height:${btnMinH};display:flex;align-items:center;justify-content:center;text-align:center;font-size:${10 * scale}px;font-weight:${t.headingWeight};text-transform:${headTransform};">25% GEEL</div>
                  <div style="background:${keepBtnCol ? '#4a3d14' : t.cardBg};color:#eae7e3;border:${border};border-radius:${bRad};padding:${btnPad};min-height:${btnMinH};display:flex;align-items:center;justify-content:center;text-align:center;font-size:${10 * scale}px;font-weight:${t.headingWeight};text-transform:${headTransform};">75% FEL</div>
                  <div style="background:${t.cardBg};color:#eae7e3;border:${border};border-radius:${bRad};padding:${btnPad};min-height:${btnMinH};display:flex;align-items:center;justify-content:center;text-align:center;font-size:${10 * scale}px;font-weight:${t.headingWeight};text-transform:${headTransform};">STANDAARD</div>
                </div>
              </div>

              <div>
                <div style="font-size:${10.5 * scale}px;font-weight:${t.headingWeight};text-transform:${headTransform};letter-spacing:0.09em;color:${pal.a1};margin-bottom:8px;">Midden (Mushroom &amp; Tile)</div>
                <div style="display:flex;flex-direction:column;gap:${gap};">
                  ${[
                    { name: 'Jetstrom Achter', pct: 68 },
                    { name: 'Nok Voor', pct: 42 }
                  ].map((lt) => `
                    <div style="background:${t.cardBg};border:${border};border-radius:${rad};padding:${cPad};display:flex;align-items:center;justify-content:space-between;gap:${innerGap};">
                      <div style="display:flex;align-items:center;gap:${innerGap};min-width:0;">
                        <div style="width:28px;height:28px;background:${pal.a8};color:${pal.a1};border-radius:${iRad};display:grid;place-items:center;font-size:12px;flex-shrink:0;">●</div>
                        <div>
                          <div style="font-size:${12.5 * scale}px;font-weight:${t.bodyWeight};color:#eae7e3;text-transform:${titleTransform};">${lt.name}</div>
                          <div style="font-size:${10 * scale}px;color:#8a8680;">${lt.pct}%</div>
                        </div>
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <div style="width:92px;height:${slH}px;background:${trackBg};border-radius:${slRad}px;position:relative;overflow:hidden;display:flex;align-items:center;">
                          ${isLine ? '<div style="position:absolute;left:0;right:0;height:2px;background:#494642;"></div>' : ''}
                          <div style="width:${lt.pct}%;height:${fillH}px;background:${fillColor};border-radius:${slRad}px;"></div>
                        </div>
                        <div style="width:36px;height:36px;background:#2b2a28;color:#eae7e3;border-radius:${ctrlRad};display:grid;place-items:center;font-size:11px;">☼</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    _bindRootEvents() {
      const root = this.shadowRoot;

      root.addEventListener('click', (e) => {
        const target = e.target;

        if (target.id === 'vj-ha-menu') {
          this.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true }));
          return;
        }
        if (target.id === 'vj-save-btn') { this._handleSave(); return; }
        if (target.id === 'vj-reset-btn') { this._handleReset(); return; }
        if (target.id === 'vj-toggle-dock') {
          const eng = this._engine();
          if (eng && typeof eng.toggleOverlayDock === 'function') eng.toggleOverlayDock();
          return;
        }

        const tabBtn = target.closest('[data-tab]');
        if (tabBtn) {
          this._activeTab = tabBtn.dataset.tab;
          this._renderTabbar();
          this._renderEditorBody();
          return;
        }

        const prevBtn = target.closest('[data-prev-tab]');
        if (prevBtn) {
          this._previewTab = prevBtn.dataset.prevTab;
          this._renderPreviewHead();
          this._renderPreview();
          return;
        }

        const boolBtn = target.closest('[data-token-bool]');
        if (boolBtn) {
          const [key, valStr] = boolBtn.dataset.tokenBool.split(':');
          this._tokens()[key] = valStr === '1';
          this._applyLivePreview();
          this._renderEditorBody();
          return;
        }

        const choiceBtn = target.closest('[data-token-choice]');
        if (choiceBtn) {
          const [key, val] = choiceBtn.dataset.tokenChoice.split(':');
          this._tokens()[key] = val;
          this._applyLivePreview();
          this._renderEditorBody();
          return;
        }

        const mobBool = target.closest('[data-mob-bool]');
        if (mobBool) {
          this._draft.mobileOverrides.enabled = mobBool.dataset.mobBool === '1';
          this._applyLivePreview();
          this._renderEditorBody();
          return;
        }

        const matchBtn = target.closest('[data-match-canvas]');
        if (matchBtn) {
          const key = matchBtn.dataset.matchCanvas;
          const t = this._tokens();
          t[key] = t.canvasBg || '#191817';
          this._applyLivePreview();
          this._renderEditorBody();
          this._showToast('Kleur gelijkgezet aan dashboard (' + t[key] + ')');
          return;
        }

        if (target.id === 'vj-add-rule') {
          const rules = this._tokens().sectionRules;
          rules.push({ id: 'rule_' + Date.now(), label: 'Nieuwe Sectie', match: 'tuin|buiten', hue: 190 });
          this._applyLivePreview();
          this._renderEditorBody();
          return;
        }

        const delRule = target.closest('[data-del-rule]');
        if (delRule) {
          const idx = Number(delRule.dataset.delRule);
          this._tokens().sectionRules.splice(idx, 1);
          this._applyLivePreview();
          this._renderEditorBody();
          return;
        }

        if (target.id === 'vj-new-preset' || target.id === 'vj-dup-preset') {
          const cur = this._activePreset();
          const newId = 'custom-' + Date.now().toString(36);
          const copyTokens = JSON.parse(JSON.stringify(cur.tokens));
          const name = target.id === 'vj-new-preset' ? 'Mijn Preset ' + (this._draft.presets.length) : cur.name + ' Kopie';
          this._draft.presets.push({ id: newId, name, description: 'Eigen preset', builtIn: false, tokens: copyTokens });
          this._draft.activePresetId = newId;
          this._applyLivePreview();
          this._renderAll();
          this._showToast('Preset aangemaakt: ' + name);
          return;
        }

        const actPreset = target.closest('[data-activate-preset]');
        if (actPreset) {
          this._draft.activePresetId = actPreset.dataset.activatePreset;
          this._applyLivePreview();
          this._renderAll();
          return;
        }

        const delPreset = target.closest('[data-del-preset]');
        if (delPreset) {
          const pid = delPreset.dataset.delPreset;
          this._draft.presets = this._draft.presets.filter((p) => p.id !== pid);
          if (this._draft.activePresetId === pid) this._draft.activePresetId = this._draft.presets[0].id;
          this._applyLivePreview();
          this._renderAll();
          return;
        }

        if (target.id === 'vj-export-json') {
          const text = JSON.stringify(this._draft, null, 2);
          if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
          const blob = new Blob([text], { type: 'application/json' });
          const u = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = u;
          a.download = 'vj-studio-presets.json';
          a.click();
          setTimeout(() => URL.revokeObjectURL(u), 1000);
          this._showToast('Presets JSON geëxporteerd & gekopieerd');
          return;
        }

        if (target.id === 'vj-import-json') {
          const inp = document.createElement('input');
          inp.type = 'file';
          inp.accept = 'application/json,.json';
          inp.onchange = () => {
            const f = inp.files && inp.files[0];
            if (!f) return;
            const r = new FileReader();
            r.onload = () => {
              try {
                const parsed = JSON.parse(String(r.result || '{}'));
                this._draft = parsed;
                this._applyLivePreview();
                this._renderAll();
                this._showToast('JSON geïmporteerd — klik op Opslaan');
              } catch {
                this._showToast('Ongeldig JSON-bestand');
              }
            };
            r.readAsText(f);
          };
          inp.click();
        }
      });

      root.addEventListener('change', (e) => {
        const target = e.target;
        if (target.id === 'vj-preset-select') {
          this._draft.activePresetId = target.value;
          this._applyLivePreview();
          this._renderAll();
          return;
        }
        if (target.dataset.tokenSelect) {
          this._tokens()[target.dataset.tokenSelect] = target.value;
          this._applyLivePreview();
        }
      });

      root.addEventListener('input', (e) => {
        const target = e.target;
        const t = this._tokens();

        if (target.dataset.tokenRange) {
          const key = target.dataset.tokenRange;
          const unit = target.dataset.unit || '';
          const val = Number(target.value);
          t[key] = val;
          if (key === 'sectionColumnGap') t.sectionGap = val;
          if (key === 'cardPaddingX') t.cardPadding = val;
          const lbl = root.querySelector(`[data-val-for="${key}"]`);
          if (lbl) lbl.textContent = val + unit;
          const slider = target.closest('.vj-slider');
          if (slider) {
            const span = Math.max(0.0001, Number(target.max) - Number(target.min));
            const pct = Math.max(0, Math.min(100, ((val - Number(target.min)) / span) * 100));
            const fill = slider.querySelector('.vj-slider-fill');
            const thumb = slider.querySelector('.vj-slider-thumb');
            if (fill) fill.style.width = pct + '%';
            if (thumb) thumb.style.left = pct + '%';
          }
          this._applyLivePreview();
          return;
        }

        if (target.dataset.tokenColor) {
          const key = target.dataset.tokenColor;
          t[key] = target.value;
          const cLbl = root.querySelector(`[data-color-val="${key}"]`);
          if (cLbl) cLbl.textContent = target.value;
          this._applyLivePreview();
          return;
        }

        if (target.dataset.ruleHue !== undefined) {
          const idx = Number(target.dataset.ruleHue);
          const rule = t.sectionRules[idx];
          if (rule) {
            rule.hue = Number(target.value);
            const rp = this._palette(rule.hue, t.accentSaturation);
            const degEl = root.getElementById('vj-rdeg-' + idx);
            const swEl = root.getElementById('vj-rsw-' + idx);
            if (degEl) degEl.textContent = rule.hue + '°';
            if (swEl) swEl.style.background = rp.a1;
            const slider = target.closest('.vj-slider');
            if (slider) {
              const pct = Math.max(0, Math.min(100, (rule.hue / 360) * 100));
              const fill = slider.querySelector('.vj-slider-fill');
              const thumb = slider.querySelector('.vj-slider-thumb');
              if (fill) { fill.style.width = pct + '%'; fill.style.background = rp.a4; }
              if (thumb) { thumb.style.left = pct + '%'; thumb.style.background = rp.a1; }
            }
            this._applyLivePreview();
          }
          return;
        }

        if (target.dataset.ruleLabel !== undefined) {
          const idx = Number(target.dataset.ruleLabel);
          if (t.sectionRules[idx]) {
            t.sectionRules[idx].label = target.value;
            this._applyLivePreview();
          }
          return;
        }

        if (target.dataset.ruleMatch !== undefined) {
          const idx = Number(target.dataset.ruleMatch);
          if (t.sectionRules[idx]) {
            t.sectionRules[idx].match = target.value;
            this._applyLivePreview();
          }
          return;
        }

        if (target.dataset.mobRange) {
          const key = target.dataset.mobRange;
          const val = Number(target.value);
          this._draft.mobileOverrides[key] = val;
          const lbl = root.querySelector(`[data-mob-val="${key}"]`);
          if (lbl) lbl.textContent = val + 'px';
          const slider = target.closest('.vj-slider');
          if (slider) {
            const span = Math.max(0.0001, Number(target.max) - Number(target.min));
            const pct = Math.max(0, Math.min(100, ((val - Number(target.min)) / span) * 100));
            const fill = slider.querySelector('.vj-slider-fill');
            const thumb = slider.querySelector('.vj-slider-thumb');
            if (fill) fill.style.width = pct + '%';
            if (thumb) thumb.style.left = pct + '%';
          }
          this._applyLivePreview();
          return;
        }

        if (target.id === 'vj-rename-preset') {
          const cur = this._activePreset();
          if (cur && !cur.builtIn) {
            cur.name = target.value;
            this._dirty = true;
            this._renderHeader();
          }
          return;
        }

        if (target.id === 'vj-custom-css') {
          this._draft.customCss = target.value;
          this._applyLivePreview();
        }
      });
    }
  }

  customElements.define('vj-studio-panel', VjStudioPanel);
})();
