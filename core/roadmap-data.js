/**
 * HA VJ Studio — Volledige Home Assistant Styling Atlas, Orchestrator, Skills & Agent Ideeën
 * Bronbestand voor het centrale Control Dashboard (/).
 */

export const HA_STYLING_ITEMS = [
  // --- AL GESTYLED IN v2.0 ---
  {
    id: 'st-tile-cards',
    title: 'Tegels, Lamp-kaarten & Knoppen',
    category: 'Kaarten & Media',
    status: 'styled',
    tags: ['hui-tile-card', 'ha-tile-info', 'ha-tile-icon', 'button-card'],
    currentGap: 'Volledig vlak in v2.0 met instelbare radius, gap, padding en border.',
    proposal: 'Optioneel nog per-kaart custom CSS presets (bijv. extra grote wandtablet-knoppen of compacte 2-regelige statuskaarten).'
  },
  {
    id: 'st-sliders',
    title: 'Horizontale & Verticale Sliders',
    category: 'Kaarten & Media',
    status: 'styled',
    tags: ['ha-control-slider', 'hui-light-brightness-card-feature'],
    currentGap: 'Overflow-bug opgelost; balk-, lijn- en minimaal-stijl plus hoogte-instelling actief.',
    proposal: 'Toevoegen van live percentage-readout IN de balk zelf en fijnere step-ticks voor dimmers.'
  },
  {
    id: 'st-settings-lists',
    title: 'Instellingen & Systeem Lijsten',
    category: 'Systeem & Navigatie',
    status: 'styled',
    tags: ['ha-config-dashboard', 'ha-config-system', 'ha-navigation-list', 'ha-md-list-item'],
    currentGap: 'Losse #232220 strips met instelbare listGap en monochrome iconen actief.',
    proposal: 'Ook diepere subpagina’s zoals Back-ups, Netwerk, Opslag en Add-ons consistent omzetten naar vlakke strips.'
  },
  {
    id: 'st-sidebar-header',
    title: 'Sidebar, Topbar & View Tabs',
    category: 'Systeem & Navigatie',
    status: 'styled',
    tags: ['ha-sidebar', 'hui-root', 'ha-tab'],
    currentGap: 'JetBrains Mono + accent selectielijn + VJ Studio admin sidebar-paneel actief.',
    proposal: 'Instelbare sidebar-breedte, verbergbare menu-items per rol/tablet en compacte header-modus.'
  },
  {
    id: 'st-sensor-graphs',
    title: 'Sensorkaarten & Sparklines',
    category: 'Energie & Grafieken',
    status: 'styled',
    tags: ['hui-sensor-card', 'mini-graph-card', 'hui-graph-header-footer'],
    currentGap: 'Lijndikte, fill-opacity en sectie-accentkleur actief.',
    proposal: 'Rasterlijnen (gridlines), min/max drempelmarkeringen en monospace Y-as schaal toevoegen.'
  },
  {
    id: 'st-mushroom-cards',
    title: 'Mushroom Cards (Light, Chips, Slider & Shape Icon)',
    category: 'Community Cards',
    status: 'styled',
    tags: ['mushroom-light-card', 'mushroom-chips-card', 'mushroom-slider', 'mushroom-shape-icon', 'mushroom-title-card', 'mushroom-button'],
    currentGap: 'Volledig ondersteund in v2.0.2 via --mush-* tokens en Shadow DOM injectie (radius, padding, sliders, chips en iconen).',
    proposal: 'Optioneel nog per-kaart template-chip typografie presets en geavanceerde animatie-uitschakeling bij snel schakelen.'
  },

  // --- GEDEELTELIJK GESTYLED ---
  {
    id: 'st-more-info',
    title: 'More-Info Popups & Kleur/Temperatuur Kiezer',
    category: 'Dialogs & Popups',
    status: 'partial',
    tags: ['ha-more-info-dialog', 'ha-more-info-light', 'ha-state-control-light-color-temp', 'ha-attribute-display'],
    currentGap: 'Buitenrand van de dialog is vlak, maar de inhoud (grote ronde helderheidsring, kleurencirkel en tabellen) is nog standaard HA.',
    proposal: 'Vervang of style de inhoud van popups naar strakke vlakke blokken, scherpe favorieten-kleurstalen en monospace attribuut-rijen.'
  },
  {
    id: 'st-overview-areas',
    title: 'Overview & Gebiedskaarten (Areas)',
    category: 'Systeem & Navigatie',
    status: 'partial',
    tags: ['hui-home-view', 'hui-area-card', 'hui-entities-card'],
    currentGap: 'Basis achtergrond en padding zijn gestyled, maar foto-overlays en sensor-badges in Area-kaarten gebruiken nog HA-standaarden.',
    proposal: 'Strakke typografische Area-tegels met donkere scrim, monochrome gebiedsiconen en geïntegreerde snelschakelaars.'
  },
  {
    id: 'st-data-tables',
    title: 'Apparaten, Entiteiten & Helpers Tabellen',
    category: 'Systeem & Navigatie',
    status: 'partial',
    tags: ['ha-data-table', 'ha-config-entities', 'ha-config-devices-dashboard', 'ha-filter-chip'],
    currentGap: 'Tabelrijen hebben een basis donkere stijl, maar zoekbalken, filter-chips, bulk-selectie en paginering hebben nog Material-randen.',
    proposal: 'Volledig vlakke filterbalk zonder ronde chips, monospace kolomuitlijning en strakke status-labels.'
  },

  // --- NOG NIET GESTYLED (GROTE KANSEN) ---
  {
    id: 'st-thermostat-dial',
    title: 'Thermostaat, Luchtbevochtiger & Ronde Dials',
    category: 'Kaarten & Media',
    status: 'unstyle',
    tags: ['hui-thermostat-card', 'hui-humidifier-card', 'ha-control-circular-slider', 'ha-state-control-climate-temperature'],
    currentGap: 'Home Assistant tekent hier enorme SVG-cirkels met brede ronde uiteinden en felle oranje/blauwe bogen.',
    proposal: 'Strakke geometrische SVG-boog (hoekige linecaps of horizontale precisie-balk), grote tabular-nums temperatuur en vlakke modus-knoppen.'
  },
  {
    id: 'st-automation-editor',
    title: 'Automatiseringen, Scripts & Blueprint Editor',
    category: 'Editors & Logica',
    status: 'unstyle',
    tags: ['ha-automation-editor', 'ha-automation-trigger', 'ha-automation-condition', 'ha-automation-action', 'ha-selector'],
    currentGap: 'Trigger-, conditie- en actieblokken zitten in witte/grijze afgeronde boxen met dikke borders en Material ripple-effecten.',
    proposal: 'Losse modulaire blokken (#232220) met duidelijke monospace labels (ALS / EN / DAN), zonder borders en met strakke YAML-selectors.'
  },
  {
    id: 'st-trace-viewer',
    title: 'Automation Trace Diagram & Tijdlijn',
    category: 'Editors & Logica',
    status: 'unstyle',
    tags: ['ha-trace-flow', 'ha-trace-timeline', 'ha-trace-path-details'],
    currentGap: 'De flowchart-lijnen, cirkel-nodes en trace-tijdlijn gebruiken standaard blauwe/groene Google Material kleuren.',
    proposal: 'Haaks-geometrisch node-diagram in VJ Studio stijl met OKLCH padkleuren en heldere monospace stap-details.'
  },
  {
    id: 'st-energy-dashboard',
    title: 'Energie Dashboard, Sankey & Grafieken',
    category: 'Energie & Grafieken',
    status: 'unstyle',
    tags: ['hui-energy-view', 'ha-energy-usage-graph', 'ha-energy-solar-graph', 'ha-energy-distribution-card', 'ha-chart-base'],
    currentGap: 'Staafgrafieken en energiestroom-cirkels gebruiken standaard felle cyan/geel/paarse kleuren en ronde tooltips.',
    proposal: 'Geüniformeerd OKLCH energiethema (zon, net, teruglevering, gas) met scherpe grafiekbalken en vlakke legenda.'
  },
  {
    id: 'st-media-player',
    title: 'Media Player, Albumhoes & TV Kaarten',
    category: 'Kaarten & Media',
    status: 'unstyle',
    tags: ['hui-media-control-card', 'ha-player', 'hui-picture-entity-card'],
    currentGap: 'Veel transparante gradients over albumhoezen, ronde play-knoppen en felle dominante kleurextractie.',
    proposal: 'Architecturale split-layout (albumcover links, monospace track-info + vlakke transportknoppen rechts) met instelbare scrim.'
  },
  {
    id: 'st-calendar-todo',
    title: 'Kalender, To-Do Lijsten & Logboek',
    category: 'Editors & Logica',
    status: 'unstyle',
    tags: ['ha-full-calendar', 'hui-calendar-card', 'hui-todo-list-card', 'ha-logbook-renderer'],
    currentGap: 'FullCalendar gebruikt standaard witte/blauwe tabelranden, ronde pill-events en Material checkboxes.',
    proposal: 'Strak Swiss-grid maand/weekrooster zonder rommelige borders, vierkante checkboxes en rustige tijdstempel-kolommen.'
  },
  {
    id: 'st-history-timeline',
    title: 'Geschiedenis & Multi-Entiteit Tijdlijn',
    category: 'Energie & Grafieken',
    status: 'unstyle',
    tags: ['ha-panel-history', 'state-history-chart-timeline', 'state-history-chart-line'],
    currentGap: 'Tijdlijnbalken tonen willekeurige pastelkleuren en standaard Chart.js tooltips.',
    proposal: 'Kalme, contrastrijke staat-balken in het gekozen kleurenpalet + scherpe monospace hover-tooltips.'
  },
  {
    id: 'st-quickbar',
    title: 'Quick Bar (Snelzoekbalk c / e) & Command Palette',
    category: 'Systeem & Navigatie',
    status: 'unstyle',
    tags: ['ha-quick-bar', 'ha-command-palette'],
    currentGap: 'Het snelmenu (toets C of E) heeft nog de standaard zwevende Material-kaart, schaduw en standaard tekststijl.',
    proposal: 'Bliksemsnelle terminal-achtige command palette met monospace sneltoets-badges en vlakke selectierijen.'
  },
  {
    id: 'st-notifications-toasts',
    title: 'Notificatie Drawer & Onderste Toast Meldingen',
    category: 'Dialogs & Popups',
    status: 'unstyle',
    tags: ['notification-manager', 'hui-notification-item', 'ha-toast'],
    currentGap: 'Meldingen rechts/linksonder en het notificatie-zijpaneel hebben ronde hoeken en felle accentknoppen.',
    proposal: 'Strakke notificatiekaarten in #232220 met duidelijke actieknoppen en compacte tijdstempels.'
  },
  {
    id: 'st-login-splash',
    title: 'Inlogscherm, Laadscherm & Profielpagina',
    category: 'Identiteit & Iconen',
    status: 'unstyle',
    tags: ['ha-authorize', 'hass-loading-screen', 'ha-panel-profile'],
    currentGap: 'Tijdens het inloggen en opstarten toont HA het standaard lichtblauwe logo op een generieke achtergrond.',
    proposal: 'Volledig donker #191817 opstart- & inlogscherm met strakke VJ Studio branding en vlakke profielinstellingen.'
  },
  {
    id: 'st-hacs-addons',
    title: 'Marketplace / HACS, Add-ons & Updates',
    category: 'Systeem & Navigatie',
    status: 'unstyle',
    tags: ['hacs-frontend', 'hassio-panel', 'ha-config-updates'],
    currentGap: 'Marketplace-kaarten en Add-on pagina’s zijn losse community/supervisor webcomponenten met eigen Material-kaarten.',
    proposal: 'Specifieke Shadow DOM regels voor Marketplace en Add-on/Updates kaarten zodat de hele beheeromgeving één geheel vormt.'
  },
  {
    id: 'st-community-cards',
    title: 'Overige Community Cards (ApexCharts, Bubble, Mini Media)',
    category: 'Community Cards',
    status: 'unstyle',
    tags: ['apexcharts-card', 'bubble-card', 'mini-media-player'],
    currentGap: 'Mushroom Cards zijn vanaf v2.0.2 volledig gestyled; andere HACS-kaarten zoals ApexCharts, Bubble Card en Mini Media Player gebruiken nog deels eigen pillen of ronde grafiekstijlen.',
    proposal: 'Optionele adapters toevoegen voor ApexCharts, Bubble Card en Mini Media Player zodat ook die naadloos plat en borderless worden.'
  },
  {
    id: 'st-icon-replacer',
    title: 'Geometrische SVG Icoon-Vervanger (Icon Pack)',
    category: 'Identiteit & Iconen',
    status: 'unstyle',
    tags: ['ha-icon', 'ha-svg-icon', 'ha-state-icon'],
    currentGap: 'Je merkte terecht op dat veel standaard Material Design Icons (MDI) speels/dik zijn en minder strak dan het design.',
    proposal: 'Een slimme SVG-override mapping voor de top 50 meest gebruikte iconen (lamp, raam, deur, zon, temp, airco, instellingen) naar ultra-strakke 1.5px geometrische SVG’s.'
  },
  {
    id: 'st-map-weather',
    title: 'Kaart (Map), Weerkaart & Zon/Maan Widgets',
    category: 'Kaarten & Media',
    status: 'unstyle',
    tags: ['hui-map-card', 'hui-weather-forecast-card', 'ha-map'],
    currentGap: 'De weerkaart heeft kleurrijke standaard-icoontjes en op de Map staan felle gekleurde pins met witte randen.',
    proposal: 'Donkere minimalistische kaart-theming, strakke monochrome weer-grafiek en rustige zone/persoon-markers.'
  }
];

export const ORCHESTRATOR_AND_FEATURES = [
  {
    id: 'arch-dom-crawler',
    group: 'Agents & Collectors',
    title: 'Shadow DOM Crawler Agent (DOM Snapshot Export)',
    badge: 'DIAGNOSTIEK',
    summary: 'Een ingebouwde knop in je HA Sidebar-paneel die een anoniem JSON-rapport maakt van alle ongestylde <ha-*> / <hui-*> tags en CSS-variabelen op een pagina.',
    details: 'Lost het "ik heb geen browser"-probleem definitief op: open bijv. Automatiseringen of Energie in HA, klik op Scan Pagina in de Live Dock, plak het compacte JSON-rapport hier en we stylen elk ontbrekend component in één keer pixel-perfect.',
    impact: '10x snellere iteratie zonder handmatig DevTools klikken'
  },
  {
    id: 'arch-token-orchestrator',
    group: 'Orchestrator & Compiler',
    title: 'Single-Source Token Orchestrator (YAML + JS + Panel)',
    badge: 'ARCHITECTUUR',
    summary: 'Centrale compiler die één uniforme token-definitie (JSON Schema) automatisch doorvertaalt naar vj_studio.yaml, vj-studio-ha.js én het Sidebar Editor UI.',
    details: 'Voorkomt dat instellingen uit de pas lopen tussen het HA thema-bestand, de runtime Shadow DOM injector en de web-simulator. Elke nieuwe token krijgt direct een slider, reset-waarde en YAML-mapping.',
    impact: 'Geen dubbele configuraties of vergeten tokens meer'
  },
  {
    id: 'arch-style-skills',
    group: 'Skills & Style Packs',
    title: 'Modulaire HA Style Skills (Aan/Uit per Domein)',
    badge: 'SKILLS',
    summary: 'Splits de CSS-engine op in onafhankelijke "Style Skills" (More-Info Skill, Automations Skill, Energy Skill, Terminal QuickBar Skill, Icon Replacer Skill).',
    details: 'In de VJ Studio Sidebar schakel je per Skill in of uit wat je wilt aanpassen. Handig als je bijv. wél een custom dashboard & dialogs wilt, maar de standaard automation editor wilt behouden (of omgekeerd).',
    impact: 'Maximale controle zonder alles-of-niets updates'
  },
  {
    id: 'arch-device-agent',
    group: 'Orchestrator & Compiler',
    title: 'Apparaat & Wandtablet Orchestrator (Kiosk / Mobiel / Desktop)',
    badge: 'MULTI-DEVICE',
    summary: 'Automatische detectie of je op een Desktop 1440px, iPhone Companion App of vaste Wandtablet zit, inclusief aparte sidebar-verbergregels en schaal.',
    details: 'Laat op een wandtablet automatisch de HA topbar of sidebar inklappen, maak tegels en sliders groter voor touch, terwijl je op desktop het ruime overzicht behoudt.',
    impact: 'Eén integratie die op elk scherm anders optimaal voelt'
  },
  {
    id: 'arch-svg-icon-engine',
    group: 'Features',
    title: 'Custom Geometrische SVG Icon Engine',
    badge: 'VISUEEL',
    summary: 'Vervang standaard MDI-icoontjes door strakke, uniforme Swiss/Bauhaus vector-iconen die exact matchen met jouw simulator-design.',
    details: 'Onderschept ha-svg-icon rendering voor gekozen icon-namen (lampen, deuren, ramen, klimaat, navigatie) en tekent haarscherpe 1.5px/2px geometrische paden.',
    impact: 'Maakt het verschil tussen "aangepast thema" en "eigen OS"'
  },
  {
    id: 'arch-per-view-rules',
    group: 'Features',
    title: 'Per-View & Per-Kaart Stijlregels (Layout Studio)',
    badge: 'LAYOUT',
    summary: 'Stel per dashboard-tabblad (Home, Tuin, TV, Sens) eigen kolommen, padding, kaartkleur of verbergbare headers in.',
    details: 'Bijv. het TV-tabblad ultra-compact met extra grote afstandsbediening-knoppen, terwijl Tuin extra ruime gaps en groene grafiek-accenten krijgt.',
    impact: 'Maatwerk per kamer of functie'
  },
  {
    id: 'arch-hacs-guard',
    group: 'Agents & Collectors',
    title: 'GitHub & HACS Release Guard Script',
    badge: 'AUTOMATISERING',
    summary: 'Automatisch build- en controle-script dat versie-nummers (manifest.json, const.py), gegenereerde bestanden en Python/JS syntax in één commando checkt voor release.',
    details: 'Genereert direct een kant-en-klare release-checklist en changelog voor GitHub / Marketplace zodat een push altijd foutloos binnenkomt in HA.',
    impact: 'Nooit meer cache- of versieverschillen tussen repo en HA'
  },
  {
    id: 'arch-theme-scheduler',
    group: 'Features',
    title: 'Automatische Dag/Nacht & Entiteit-Preset Schakelaar',
    badge: 'AUTOMATION',
    summary: 'Koppel presets aan zonnestand, avondmodus of een input_select helper in Home Assistant.',
    details: 'Overdag helder contrastrijk neutraal grijs, ’s avonds automatisch een warmere amber-tint en lagere helderheid op wandtablets.',
    impact: 'Thema beweegt automatisch mee met het moment van de dag'
  },
  {
    id: 'arch-layout-editor',
    group: 'Skills & Style Packs',
    title: 'Visuele Grid & Margin Override Skill per Kaarttype',
    badge: 'SKILLS',
    summary: 'Apart instelbare afmetingen voor Tegels vs. Grafieken vs. Knoppen vs. Sectiekoppen (hoogtes, min-heights, icoon-groottes).',
    details: 'In plaats van één cardPadding voor alles kun je bijv. knop-rijen compacter maken (38px hoog) terwijl sensorgrafieken juist meer ruimte krijgen.',
    impact: 'Fijne ritme-balans op drukke dashboards'
  },
  {
    id: 'arch-ai-css-helper',
    group: 'Agents & Collectors',
    title: 'Prompt-Ready Spec Generator (Vanuit Dit Dashboard)',
    badge: 'WORKFLOW',
    summary: 'Selecteer op dit dashboard welke componenten & skills je wilt toevoegen, zet ze in volgorde en exporteer direct een complete bouw-opdracht.',
    details: 'Bundelt jouw keuzes, prioriteiten en eventuele geplakte HA-elementnamen tot een heldere roadmap die we stap voor stap kunnen uitvoeren.',
    impact: 'Gestructureerd bouwen zonder iets te vergeten'
  }
];
