/**
 * FLHAT (Florian Home Assistant Theme) — Flat Design System & Live Layout Engine
 * Version: 2.0.6
 *
 * Features:
 * - Full live design token control (separate card, button, badge, control, slider & icon radii, split section gaps, X/Y padding, margins, borders, fonts)
 * - Home Assistant + Mushroom Cards (lovelace-mushroom) full Shadow DOM styling + preserve button colors, paddings & custom heights
 * - Home Assistant Server Storage via WebSocket (flhat/get_config & save_config)
 * - Multiple presets + Mobile/Tablet breakpoint overrides
 * - Floating Overlay Dock (Alt+Shift+F) + Element Inspector (Click-to-Inspect)
 */
(() => {
  if (window.__FLHAT_HA_LOADED__) return;
  window.__FLHAT_HA_LOADED__ = true;

  const FONT_OPTIONS = [{"id":"jetbrains","label":"JetBrains Mono","stack":"'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace","googleQuery":"JetBrains+Mono:wght@400;500;600;700;800"},{"id":"ibm","label":"IBM Plex Mono","stack":"'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace","googleQuery":"IBM+Plex+Mono:wght@400;500;600;700"},{"id":"space","label":"Space Mono","stack":"'Space Mono', ui-monospace, SFMono-Regular, Menlo, monospace","googleQuery":"Space+Mono:wght@400;700"},{"id":"jakarta","label":"Plus Jakarta Sans","stack":"'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif","googleQuery":"Plus+Jakarta+Sans:wght@400;500;600;700;800"},{"id":"dm","label":"DM Sans","stack":"'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif","googleQuery":"DM+Sans:wght@400;500;600;700"},{"id":"system","label":"System Sans","stack":"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif","googleQuery":""}];
  const BUILTIN_PRESETS = [{"id":"flhat-flat-mono","name":"FLHAT Flat Mono","description":"0px corners, borderless flat surfaces, and 100% JetBrains Mono.","builtIn":true,"tokens":{"borderRadius":0,"buttonRadius":0,"badgeRadius":0,"controlRadius":0,"sliderRadius":0,"iconRadius":0,"cardGap":12,"cardInnerGap":10,"sectionGap":28,"sectionColumnGap":28,"sectionRowGap":28,"viewPadding":28,"cardPadding":14,"cardPaddingX":14,"cardPaddingY":14,"listGap":6,"cardMargin":0,"borderWidth":0,"borderColor":"#2b2a28","dividerVisible":false,"headerBorderColor":"#242321","sidebarBorderColor":"#242321","sidebarItemGap":0,"sidebarItemBorderColor":"#191817","surfaceMode":"grey","canvasBg":"#191817","cardBg":"#232220","cardHoverBg":"#2b2a27","sidebarBg":"#191817","headerBg":"#191817","fontFamily":"jetbrains","fontScale":100,"letterSpacing":0,"uppercaseHeaders":true,"uppercaseTitles":false,"headingWeight":800,"bodyWeight":600,"sliderStyle":"bar","sliderHeight":18,"forceAccentSliders":true,"respectButtonColors":true,"overrideButtonPadding":false,"monochromeSettingsIcons":true,"graphLineWidth":2,"graphFillOpacity":0.14,"baseHue":84,"accentSaturation":100,"multiSectionColors":true,"sectionRules":[{"id":"buttons","label":"Buttons & Scenes","match":"button|scene|quick|action|snel|actie","hue":84},{"id":"achter","label":"Back Area (Lights)","match":"back|rear|achter|living","hue":42},{"id":"midden","label":"Center Area (Lights)","match":"center|mid|midden(?!.*uplight)","hue":42},{"id":"uplight","label":"Ambient Uplight","match":"uplight|ambient","hue":84},{"id":"voor","label":"Front & Attic","match":"front|attic|loft|voor|zolder","hue":72},{"id":"kerst","label":"Seasonal & Switches","match":"plug|switch|outlet|seasonal|holiday|kerst","hue":25},{"id":"maan","label":"Moon & Astronomy","match":"moon|sun|astro|maan|zon","hue":265},{"id":"klimaat","label":"Climate & Sensors","match":"climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat","hue":148},{"id":"openingen","label":"Windows & Doors","match":"window|door|alarm|security|lock|raam|ramen|deur|deuren","hue":242},{"id":"hvac","label":"HVAC & Ventilation","match":"hvac|ac|airco|fan|vent|ventilator","hue":190}]}},{"id":"flhat-calm-contrast","name":"FLHAT Calm Ultra-Flat","description":"Generous margins, thin line sliders, and deep contrasting grey strips.","builtIn":true,"tokens":{"borderRadius":0,"buttonRadius":0,"badgeRadius":0,"controlRadius":0,"sliderRadius":0,"iconRadius":0,"cardGap":16,"cardInnerGap":10,"sectionGap":34,"sectionColumnGap":34,"sectionRowGap":34,"viewPadding":34,"cardPadding":14,"cardPaddingX":14,"cardPaddingY":14,"listGap":8,"cardMargin":0,"borderWidth":0,"borderColor":"#2b2a28","dividerVisible":false,"headerBorderColor":"#242321","sidebarBorderColor":"#242321","sidebarItemGap":0,"sidebarItemBorderColor":"#161514","surfaceMode":"contrast","canvasBg":"#161514","cardBg":"#21201e","cardHoverBg":"#2a2826","sidebarBg":"#161514","headerBg":"#161514","fontFamily":"jetbrains","fontScale":100,"letterSpacing":0,"uppercaseHeaders":true,"uppercaseTitles":false,"headingWeight":800,"bodyWeight":600,"sliderStyle":"line","sliderHeight":14,"forceAccentSliders":true,"respectButtonColors":true,"overrideButtonPadding":false,"monochromeSettingsIcons":true,"graphLineWidth":2,"graphFillOpacity":0.14,"baseHue":84,"accentSaturation":100,"multiSectionColors":true,"sectionRules":[{"id":"buttons","label":"Buttons & Scenes","match":"button|scene|quick|action|snel|actie","hue":84},{"id":"achter","label":"Back Area (Lights)","match":"back|rear|achter|living","hue":42},{"id":"midden","label":"Center Area (Lights)","match":"center|mid|midden(?!.*uplight)","hue":42},{"id":"uplight","label":"Ambient Uplight","match":"uplight|ambient","hue":84},{"id":"voor","label":"Front & Attic","match":"front|attic|loft|voor|zolder","hue":72},{"id":"kerst","label":"Seasonal & Switches","match":"plug|switch|outlet|seasonal|holiday|kerst","hue":25},{"id":"maan","label":"Moon & Astronomy","match":"moon|sun|astro|maan|zon","hue":265},{"id":"klimaat","label":"Climate & Sensors","match":"climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat","hue":148},{"id":"openingen","label":"Windows & Doors","match":"window|door|alarm|security|lock|raam|ramen|deur|deuren","hue":242},{"id":"hvac","label":"HVAC & Ventilation","match":"hvac|ac|airco|fan|vent|ventilator","hue":190}]}},{"id":"compact-tablet","name":"Compact Wall Tablet","description":"Tighter margins and taller sliders tuned for fast touch control.","builtIn":true,"tokens":{"borderRadius":0,"buttonRadius":0,"badgeRadius":0,"controlRadius":0,"sliderRadius":0,"iconRadius":0,"cardGap":8,"cardInnerGap":8,"sectionGap":18,"sectionColumnGap":18,"sectionRowGap":18,"viewPadding":14,"cardPadding":10,"cardPaddingX":10,"cardPaddingY":10,"listGap":4,"cardMargin":0,"borderWidth":0,"borderColor":"#2b2a28","dividerVisible":false,"headerBorderColor":"#242321","sidebarBorderColor":"#242321","sidebarItemGap":0,"sidebarItemBorderColor":"#191817","surfaceMode":"grey","canvasBg":"#191817","cardBg":"#232220","cardHoverBg":"#2b2a27","sidebarBg":"#191817","headerBg":"#191817","fontFamily":"jetbrains","fontScale":95,"letterSpacing":0,"uppercaseHeaders":true,"uppercaseTitles":false,"headingWeight":800,"bodyWeight":600,"sliderStyle":"bar","sliderHeight":22,"forceAccentSliders":true,"respectButtonColors":true,"overrideButtonPadding":false,"monochromeSettingsIcons":true,"graphLineWidth":2,"graphFillOpacity":0.14,"baseHue":84,"accentSaturation":100,"multiSectionColors":true,"sectionRules":[{"id":"buttons","label":"Buttons & Scenes","match":"button|scene|quick|action|snel|actie","hue":84},{"id":"achter","label":"Back Area (Lights)","match":"back|rear|achter|living","hue":42},{"id":"midden","label":"Center Area (Lights)","match":"center|mid|midden(?!.*uplight)","hue":42},{"id":"uplight","label":"Ambient Uplight","match":"uplight|ambient","hue":84},{"id":"voor","label":"Front & Attic","match":"front|attic|loft|voor|zolder","hue":72},{"id":"kerst","label":"Seasonal & Switches","match":"plug|switch|outlet|seasonal|holiday|kerst","hue":25},{"id":"maan","label":"Moon & Astronomy","match":"moon|sun|astro|maan|zon","hue":265},{"id":"klimaat","label":"Climate & Sensors","match":"climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat","hue":148},{"id":"openingen","label":"Windows & Doors","match":"window|door|alarm|security|lock|raam|ramen|deur|deuren","hue":242},{"id":"hvac","label":"HVAC & Ventilation","match":"hvac|ac|airco|fan|vent|ventilator","hue":190}]}},{"id":"soft-minimal","name":"Soft Minimalist","description":"Subtle rounded corners (10px), 1px hairlines, and Plus Jakarta Sans.","builtIn":true,"tokens":{"borderRadius":10,"buttonRadius":8,"badgeRadius":8,"controlRadius":8,"sliderRadius":8,"iconRadius":8,"cardGap":12,"cardInnerGap":10,"sectionGap":26,"sectionColumnGap":26,"sectionRowGap":26,"viewPadding":24,"cardPadding":14,"cardPaddingX":14,"cardPaddingY":14,"listGap":6,"cardMargin":0,"borderWidth":1,"borderColor":"#2f2d2a","dividerVisible":true,"headerBorderColor":"#2f2d2a","sidebarBorderColor":"#2f2d2a","sidebarItemGap":0,"sidebarItemBorderColor":"#191817","surfaceMode":"grey","canvasBg":"#191817","cardBg":"#232220","cardHoverBg":"#2b2a27","sidebarBg":"#191817","headerBg":"#191817","fontFamily":"jakarta","fontScale":100,"letterSpacing":0,"uppercaseHeaders":false,"uppercaseTitles":false,"headingWeight":800,"bodyWeight":600,"sliderStyle":"bar","sliderHeight":18,"forceAccentSliders":true,"respectButtonColors":true,"overrideButtonPadding":false,"monochromeSettingsIcons":false,"graphLineWidth":2,"graphFillOpacity":0.14,"baseHue":84,"accentSaturation":100,"multiSectionColors":true,"sectionRules":[{"id":"buttons","label":"Buttons & Scenes","match":"button|scene|quick|action|snel|actie","hue":84},{"id":"achter","label":"Back Area (Lights)","match":"back|rear|achter|living","hue":42},{"id":"midden","label":"Center Area (Lights)","match":"center|mid|midden(?!.*uplight)","hue":42},{"id":"uplight","label":"Ambient Uplight","match":"uplight|ambient","hue":84},{"id":"voor","label":"Front & Attic","match":"front|attic|loft|voor|zolder","hue":72},{"id":"kerst","label":"Seasonal & Switches","match":"plug|switch|outlet|seasonal|holiday|kerst","hue":25},{"id":"maan","label":"Moon & Astronomy","match":"moon|sun|astro|maan|zon","hue":265},{"id":"klimaat","label":"Climate & Sensors","match":"climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat","hue":148},{"id":"openingen","label":"Windows & Doors","match":"window|door|alarm|security|lock|raam|ramen|deur|deuren","hue":242},{"id":"hvac","label":"HVAC & Ventilation","match":"hvac|ac|airco|fan|vent|ventilator","hue":190}]}}];
  const DEFAULT_TOKENS = {"borderRadius":0,"buttonRadius":0,"badgeRadius":0,"controlRadius":0,"sliderRadius":0,"iconRadius":0,"cardGap":12,"cardInnerGap":10,"sectionGap":28,"sectionColumnGap":28,"sectionRowGap":28,"viewPadding":28,"cardPadding":14,"cardPaddingX":14,"cardPaddingY":14,"listGap":6,"cardMargin":0,"borderWidth":0,"borderColor":"#2b2a28","dividerVisible":false,"headerBorderColor":"#242321","sidebarBorderColor":"#242321","sidebarItemGap":0,"sidebarItemBorderColor":"#191817","surfaceMode":"grey","canvasBg":"#191817","cardBg":"#232220","cardHoverBg":"#2b2a27","sidebarBg":"#191817","headerBg":"#191817","fontFamily":"jetbrains","fontScale":100,"letterSpacing":0,"uppercaseHeaders":true,"uppercaseTitles":false,"headingWeight":800,"bodyWeight":600,"sliderStyle":"bar","sliderHeight":18,"forceAccentSliders":true,"respectButtonColors":true,"overrideButtonPadding":false,"monochromeSettingsIcons":true,"graphLineWidth":2,"graphFillOpacity":0.14,"baseHue":84,"accentSaturation":100,"multiSectionColors":true,"sectionRules":[{"id":"buttons","label":"Buttons & Scenes","match":"button|scene|quick|action|snel|actie","hue":84},{"id":"achter","label":"Back Area (Lights)","match":"back|rear|achter|living","hue":42},{"id":"midden","label":"Center Area (Lights)","match":"center|mid|midden(?!.*uplight)","hue":42},{"id":"uplight","label":"Ambient Uplight","match":"uplight|ambient","hue":84},{"id":"voor","label":"Front & Attic","match":"front|attic|loft|voor|zolder","hue":72},{"id":"kerst","label":"Seasonal & Switches","match":"plug|switch|outlet|seasonal|holiday|kerst","hue":25},{"id":"maan","label":"Moon & Astronomy","match":"moon|sun|astro|maan|zon","hue":265},{"id":"klimaat","label":"Climate & Sensors","match":"climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat","hue":148},{"id":"openingen","label":"Windows & Doors","match":"window|door|alarm|security|lock|raam|ramen|deur|deuren","hue":242},{"id":"hvac","label":"HVAC & Ventilation","match":"hvac|ac|airco|fan|vent|ventilator","hue":190}]};
  const DEFAULT_STUDIO_CONFIG = {
  "activePresetId": "flhat-flat-mono",
  "presets": [
    {
      "id": "flhat-flat-mono",
      "name": "FLHAT Flat Mono",
      "description": "0px corners, borderless flat surfaces, and 100% JetBrains Mono.",
      "builtIn": true,
      "tokens": {
        "borderRadius": 0,
        "buttonRadius": 0,
        "badgeRadius": 0,
        "controlRadius": 0,
        "sliderRadius": 0,
        "iconRadius": 0,
        "cardGap": 12,
        "cardInnerGap": 10,
        "sectionGap": 28,
        "sectionColumnGap": 28,
        "sectionRowGap": 28,
        "viewPadding": 28,
        "cardPadding": 14,
        "cardPaddingX": 14,
        "cardPaddingY": 14,
        "listGap": 6,
        "cardMargin": 0,
        "borderWidth": 0,
        "borderColor": "#2b2a28",
        "dividerVisible": false,
        "headerBorderColor": "#242321",
        "sidebarBorderColor": "#242321",
        "sidebarItemGap": 0,
        "sidebarItemBorderColor": "#191817",
        "surfaceMode": "grey",
        "canvasBg": "#191817",
        "cardBg": "#232220",
        "cardHoverBg": "#2b2a27",
        "sidebarBg": "#191817",
        "headerBg": "#191817",
        "fontFamily": "jetbrains",
        "fontScale": 100,
        "letterSpacing": 0,
        "uppercaseHeaders": true,
        "uppercaseTitles": false,
        "headingWeight": 800,
        "bodyWeight": 600,
        "sliderStyle": "bar",
        "sliderHeight": 18,
        "forceAccentSliders": true,
        "respectButtonColors": true,
        "overrideButtonPadding": false,
        "monochromeSettingsIcons": true,
        "graphLineWidth": 2,
        "graphFillOpacity": 0.14,
        "baseHue": 84,
        "accentSaturation": 100,
        "multiSectionColors": true,
        "sectionRules": [
          {
            "id": "buttons",
            "label": "Buttons & Scenes",
            "match": "button|scene|quick|action|snel|actie",
            "hue": 84
          },
          {
            "id": "achter",
            "label": "Back Area (Lights)",
            "match": "back|rear|achter|living",
            "hue": 42
          },
          {
            "id": "midden",
            "label": "Center Area (Lights)",
            "match": "center|mid|midden(?!.*uplight)",
            "hue": 42
          },
          {
            "id": "uplight",
            "label": "Ambient Uplight",
            "match": "uplight|ambient",
            "hue": 84
          },
          {
            "id": "voor",
            "label": "Front & Attic",
            "match": "front|attic|loft|voor|zolder",
            "hue": 72
          },
          {
            "id": "kerst",
            "label": "Seasonal & Switches",
            "match": "plug|switch|outlet|seasonal|holiday|kerst",
            "hue": 25
          },
          {
            "id": "maan",
            "label": "Moon & Astronomy",
            "match": "moon|sun|astro|maan|zon",
            "hue": 265
          },
          {
            "id": "klimaat",
            "label": "Climate & Sensors",
            "match": "climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat",
            "hue": 148
          },
          {
            "id": "openingen",
            "label": "Windows & Doors",
            "match": "window|door|alarm|security|lock|raam|ramen|deur|deuren",
            "hue": 242
          },
          {
            "id": "hvac",
            "label": "HVAC & Ventilation",
            "match": "hvac|ac|airco|fan|vent|ventilator",
            "hue": 190
          }
        ]
      }
    },
    {
      "id": "flhat-calm-contrast",
      "name": "FLHAT Calm Ultra-Flat",
      "description": "Generous margins, thin line sliders, and deep contrasting grey strips.",
      "builtIn": true,
      "tokens": {
        "borderRadius": 0,
        "buttonRadius": 0,
        "badgeRadius": 0,
        "controlRadius": 0,
        "sliderRadius": 0,
        "iconRadius": 0,
        "cardGap": 16,
        "cardInnerGap": 10,
        "sectionGap": 34,
        "sectionColumnGap": 34,
        "sectionRowGap": 34,
        "viewPadding": 34,
        "cardPadding": 14,
        "cardPaddingX": 14,
        "cardPaddingY": 14,
        "listGap": 8,
        "cardMargin": 0,
        "borderWidth": 0,
        "borderColor": "#2b2a28",
        "dividerVisible": false,
        "headerBorderColor": "#242321",
        "sidebarBorderColor": "#242321",
        "sidebarItemGap": 0,
        "sidebarItemBorderColor": "#161514",
        "surfaceMode": "contrast",
        "canvasBg": "#161514",
        "cardBg": "#21201e",
        "cardHoverBg": "#2a2826",
        "sidebarBg": "#161514",
        "headerBg": "#161514",
        "fontFamily": "jetbrains",
        "fontScale": 100,
        "letterSpacing": 0,
        "uppercaseHeaders": true,
        "uppercaseTitles": false,
        "headingWeight": 800,
        "bodyWeight": 600,
        "sliderStyle": "line",
        "sliderHeight": 14,
        "forceAccentSliders": true,
        "respectButtonColors": true,
        "overrideButtonPadding": false,
        "monochromeSettingsIcons": true,
        "graphLineWidth": 2,
        "graphFillOpacity": 0.14,
        "baseHue": 84,
        "accentSaturation": 100,
        "multiSectionColors": true,
        "sectionRules": [
          {
            "id": "buttons",
            "label": "Buttons & Scenes",
            "match": "button|scene|quick|action|snel|actie",
            "hue": 84
          },
          {
            "id": "achter",
            "label": "Back Area (Lights)",
            "match": "back|rear|achter|living",
            "hue": 42
          },
          {
            "id": "midden",
            "label": "Center Area (Lights)",
            "match": "center|mid|midden(?!.*uplight)",
            "hue": 42
          },
          {
            "id": "uplight",
            "label": "Ambient Uplight",
            "match": "uplight|ambient",
            "hue": 84
          },
          {
            "id": "voor",
            "label": "Front & Attic",
            "match": "front|attic|loft|voor|zolder",
            "hue": 72
          },
          {
            "id": "kerst",
            "label": "Seasonal & Switches",
            "match": "plug|switch|outlet|seasonal|holiday|kerst",
            "hue": 25
          },
          {
            "id": "maan",
            "label": "Moon & Astronomy",
            "match": "moon|sun|astro|maan|zon",
            "hue": 265
          },
          {
            "id": "klimaat",
            "label": "Climate & Sensors",
            "match": "climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat",
            "hue": 148
          },
          {
            "id": "openingen",
            "label": "Windows & Doors",
            "match": "window|door|alarm|security|lock|raam|ramen|deur|deuren",
            "hue": 242
          },
          {
            "id": "hvac",
            "label": "HVAC & Ventilation",
            "match": "hvac|ac|airco|fan|vent|ventilator",
            "hue": 190
          }
        ]
      }
    },
    {
      "id": "compact-tablet",
      "name": "Compact Wall Tablet",
      "description": "Tighter margins and taller sliders tuned for fast touch control.",
      "builtIn": true,
      "tokens": {
        "borderRadius": 0,
        "buttonRadius": 0,
        "badgeRadius": 0,
        "controlRadius": 0,
        "sliderRadius": 0,
        "iconRadius": 0,
        "cardGap": 8,
        "cardInnerGap": 8,
        "sectionGap": 18,
        "sectionColumnGap": 18,
        "sectionRowGap": 18,
        "viewPadding": 14,
        "cardPadding": 10,
        "cardPaddingX": 10,
        "cardPaddingY": 10,
        "listGap": 4,
        "cardMargin": 0,
        "borderWidth": 0,
        "borderColor": "#2b2a28",
        "dividerVisible": false,
        "headerBorderColor": "#242321",
        "sidebarBorderColor": "#242321",
        "sidebarItemGap": 0,
        "sidebarItemBorderColor": "#191817",
        "surfaceMode": "grey",
        "canvasBg": "#191817",
        "cardBg": "#232220",
        "cardHoverBg": "#2b2a27",
        "sidebarBg": "#191817",
        "headerBg": "#191817",
        "fontFamily": "jetbrains",
        "fontScale": 95,
        "letterSpacing": 0,
        "uppercaseHeaders": true,
        "uppercaseTitles": false,
        "headingWeight": 800,
        "bodyWeight": 600,
        "sliderStyle": "bar",
        "sliderHeight": 22,
        "forceAccentSliders": true,
        "respectButtonColors": true,
        "overrideButtonPadding": false,
        "monochromeSettingsIcons": true,
        "graphLineWidth": 2,
        "graphFillOpacity": 0.14,
        "baseHue": 84,
        "accentSaturation": 100,
        "multiSectionColors": true,
        "sectionRules": [
          {
            "id": "buttons",
            "label": "Buttons & Scenes",
            "match": "button|scene|quick|action|snel|actie",
            "hue": 84
          },
          {
            "id": "achter",
            "label": "Back Area (Lights)",
            "match": "back|rear|achter|living",
            "hue": 42
          },
          {
            "id": "midden",
            "label": "Center Area (Lights)",
            "match": "center|mid|midden(?!.*uplight)",
            "hue": 42
          },
          {
            "id": "uplight",
            "label": "Ambient Uplight",
            "match": "uplight|ambient",
            "hue": 84
          },
          {
            "id": "voor",
            "label": "Front & Attic",
            "match": "front|attic|loft|voor|zolder",
            "hue": 72
          },
          {
            "id": "kerst",
            "label": "Seasonal & Switches",
            "match": "plug|switch|outlet|seasonal|holiday|kerst",
            "hue": 25
          },
          {
            "id": "maan",
            "label": "Moon & Astronomy",
            "match": "moon|sun|astro|maan|zon",
            "hue": 265
          },
          {
            "id": "klimaat",
            "label": "Climate & Sensors",
            "match": "climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat",
            "hue": 148
          },
          {
            "id": "openingen",
            "label": "Windows & Doors",
            "match": "window|door|alarm|security|lock|raam|ramen|deur|deuren",
            "hue": 242
          },
          {
            "id": "hvac",
            "label": "HVAC & Ventilation",
            "match": "hvac|ac|airco|fan|vent|ventilator",
            "hue": 190
          }
        ]
      }
    },
    {
      "id": "soft-minimal",
      "name": "Soft Minimalist",
      "description": "Subtle rounded corners (10px), 1px hairlines, and Plus Jakarta Sans.",
      "builtIn": true,
      "tokens": {
        "borderRadius": 10,
        "buttonRadius": 8,
        "badgeRadius": 8,
        "controlRadius": 8,
        "sliderRadius": 8,
        "iconRadius": 8,
        "cardGap": 12,
        "cardInnerGap": 10,
        "sectionGap": 26,
        "sectionColumnGap": 26,
        "sectionRowGap": 26,
        "viewPadding": 24,
        "cardPadding": 14,
        "cardPaddingX": 14,
        "cardPaddingY": 14,
        "listGap": 6,
        "cardMargin": 0,
        "borderWidth": 1,
        "borderColor": "#2f2d2a",
        "dividerVisible": true,
        "headerBorderColor": "#2f2d2a",
        "sidebarBorderColor": "#2f2d2a",
        "sidebarItemGap": 0,
        "sidebarItemBorderColor": "#191817",
        "surfaceMode": "grey",
        "canvasBg": "#191817",
        "cardBg": "#232220",
        "cardHoverBg": "#2b2a27",
        "sidebarBg": "#191817",
        "headerBg": "#191817",
        "fontFamily": "jakarta",
        "fontScale": 100,
        "letterSpacing": 0,
        "uppercaseHeaders": false,
        "uppercaseTitles": false,
        "headingWeight": 800,
        "bodyWeight": 600,
        "sliderStyle": "bar",
        "sliderHeight": 18,
        "forceAccentSliders": true,
        "respectButtonColors": true,
        "overrideButtonPadding": false,
        "monochromeSettingsIcons": false,
        "graphLineWidth": 2,
        "graphFillOpacity": 0.14,
        "baseHue": 84,
        "accentSaturation": 100,
        "multiSectionColors": true,
        "sectionRules": [
          {
            "id": "buttons",
            "label": "Buttons & Scenes",
            "match": "button|scene|quick|action|snel|actie",
            "hue": 84
          },
          {
            "id": "achter",
            "label": "Back Area (Lights)",
            "match": "back|rear|achter|living",
            "hue": 42
          },
          {
            "id": "midden",
            "label": "Center Area (Lights)",
            "match": "center|mid|midden(?!.*uplight)",
            "hue": 42
          },
          {
            "id": "uplight",
            "label": "Ambient Uplight",
            "match": "uplight|ambient",
            "hue": 84
          },
          {
            "id": "voor",
            "label": "Front & Attic",
            "match": "front|attic|loft|voor|zolder",
            "hue": 72
          },
          {
            "id": "kerst",
            "label": "Seasonal & Switches",
            "match": "plug|switch|outlet|seasonal|holiday|kerst",
            "hue": 25
          },
          {
            "id": "maan",
            "label": "Moon & Astronomy",
            "match": "moon|sun|astro|maan|zon",
            "hue": 265
          },
          {
            "id": "klimaat",
            "label": "Climate & Sensors",
            "match": "climate|temp|temperature|humidity|energy|sensor|temperatuur|luchtvochtigheid|klimaat",
            "hue": 148
          },
          {
            "id": "openingen",
            "label": "Windows & Doors",
            "match": "window|door|alarm|security|lock|raam|ramen|deur|deuren",
            "hue": 242
          },
          {
            "id": "hvac",
            "label": "HVAC & Ventilation",
            "match": "hvac|ac|airco|fan|vent|ventilator",
            "hue": 190
          }
        ]
      }
    }
  ],
  "mobileOverrides": {
    "enabled": false,
    "breakpointPx": 640,
    "cardGap": 8,
    "sectionGap": 14,
    "viewPadding": 12,
    "cardPadding": 12,
    "fontScale": 95
  },
  "customCss": ""
};
  const STORAGE_KEY = 'flhat_ha_config_v1';
  const LEGACY_STORAGE_KEY = 'vj_studio_ha_config_v4';
  const PRESET_ID_ALIASES = {
    'vj-flat-mono': 'flhat-flat-mono',
    'studio-luwte': 'flhat-calm-contrast'
  };

  function cloneTokens(tokens) {
    const t = Object.assign({}, DEFAULT_TOKENS, tokens || {});
    if (tokens && tokens.badgeRadius === undefined && tokens.buttonRadius !== undefined) {
      t.badgeRadius = Number(tokens.buttonRadius);
    }
    if (tokens && tokens.controlRadius === undefined && tokens.buttonRadius !== undefined) {
      t.controlRadius = Number(tokens.buttonRadius);
    }
    if (tokens && tokens.sliderRadius === undefined) {
      t.sliderRadius = 0;
    }
    if (tokens && tokens.respectButtonColors === undefined) {
      t.respectButtonColors = true;
    }
    if (tokens && tokens.overrideButtonPadding === undefined) {
      t.overrideButtonPadding = false;
    }
    if (tokens && tokens.sectionColumnGap === undefined && tokens.sectionGap !== undefined) {
      t.sectionColumnGap = Number(tokens.sectionGap);
    }
    if (tokens && tokens.sectionRowGap === undefined && tokens.sectionGap !== undefined) {
      t.sectionRowGap = Number(tokens.sectionGap);
    }
    t.sectionGap = Number(t.sectionColumnGap ?? t.sectionGap);
    if (tokens && tokens.cardPaddingX === undefined && tokens.cardPadding !== undefined) {
      t.cardPaddingX = Number(tokens.cardPadding);
    }
    if (tokens && tokens.cardPaddingY === undefined && tokens.cardPadding !== undefined) {
      t.cardPaddingY = Number(tokens.cardPadding);
    }
    t.cardPadding = Number(t.cardPaddingX ?? t.cardPadding);
    if (tokens && tokens.sidebarBg === undefined && tokens.canvasBg !== undefined) {
      t.sidebarBg = tokens.canvasBg;
    }
    if (tokens && tokens.headerBg === undefined && tokens.canvasBg !== undefined) {
      t.headerBg = tokens.canvasBg;
    }
    if (tokens && tokens.sidebarItemBorderColor === undefined && tokens.canvasBg !== undefined) {
      t.sidebarItemBorderColor = tokens.canvasBg;
    }
    t.sectionRules = Array.isArray(tokens && tokens.sectionRules) && tokens.sectionRules.length
      ? tokens.sectionRules.map((r) => ({ id: r.id, label: r.label, match: r.match, hue: Number(r.hue) }))
      : DEFAULT_TOKENS.sectionRules.map((r) => Object.assign({}, r));
    return t;
  }

  function normalizeStudioConfig(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const presets = Array.isArray(src.presets) && src.presets.length
      ? src.presets.map((p) => {
          const mappedId = PRESET_ID_ALIASES[p.id] || String(p.id || ('preset-' + Math.random().toString(36).slice(2, 7)));
          const builtinMatch = BUILTIN_PRESETS.find((bp) => bp.id === mappedId);
          return {
            id: mappedId,
            name: builtinMatch ? builtinMatch.name : String(p.name || 'Untitled'),
            description: builtinMatch ? builtinMatch.description : String(p.description || ''),
            builtIn: Boolean(p.builtIn || builtinMatch),
            tokens: cloneTokens(p.tokens)
          };
        })
      : DEFAULT_STUDIO_CONFIG.presets.map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description,
          builtIn: Boolean(p.builtIn),
          tokens: cloneTokens(p.tokens)
        }));

    for (const bp of BUILTIN_PRESETS) {
      if (!presets.some((p) => p.id === bp.id)) {
        presets.push({
          id: bp.id,
          name: bp.name,
          description: bp.description,
          builtIn: true,
          tokens: cloneTokens(bp.tokens)
        });
      }
    }

    const mappedActiveId = PRESET_ID_ALIASES[src.activePresetId] || src.activePresetId;
    const activePresetId = presets.some((p) => p.id === mappedActiveId)
      ? mappedActiveId
      : presets[0].id;

    return {
      activePresetId,
      presets,
      mobileOverrides: Object.assign(
        {},
        DEFAULT_STUDIO_CONFIG.mobileOverrides,
        src.mobileOverrides || {}
      ),
      customCss: typeof src.customCss === 'string' ? src.customCss : ''
    };
  }

  function loadLocalCache() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return normalizeStudioConfig(DEFAULT_STUDIO_CONFIG);
      return normalizeStudioConfig(JSON.parse(raw));
    } catch {
      return normalizeStudioConfig(DEFAULT_STUDIO_CONFIG);
    }
  }

  let runtimeConfig = loadLocalCache();
  let serverSynced = false;
  let wsSubscribed = false;
  let inspectorActive = false;
  let inspectorCallback = null;
  const listeners = new Set();

  function notifyListeners() {
    const snapshot = getConfig();
    for (const fn of listeners) {
      try { fn(snapshot); } catch {}
    }
  }

  function getConfig() {
    return normalizeStudioConfig(runtimeConfig);
  }

  function getActivePreset(cfg) {
    const c = cfg || runtimeConfig;
    return c.presets.find((p) => p.id === c.activePresetId) || c.presets[0];
  }

  function getEffectiveTokens(cfg) {
    const c = cfg || runtimeConfig;
    const preset = getActivePreset(c);
    const t = cloneTokens(preset ? preset.tokens : DEFAULT_TOKENS);
    const mob = c.mobileOverrides;
    if (mob && mob.enabled && window.innerWidth <= Number(mob.breakpointPx || 640)) {
      t.cardGap = Number(mob.cardGap ?? t.cardGap);
      t.sectionGap = Number(mob.sectionGap ?? t.sectionGap);
      t.sectionColumnGap = Number(mob.sectionColumnGap ?? mob.sectionGap ?? t.sectionColumnGap);
      t.sectionRowGap = Number(mob.sectionRowGap ?? mob.sectionGap ?? t.sectionRowGap);
      t.viewPadding = Number(mob.viewPadding ?? t.viewPadding);
      t.cardPadding = Number(mob.cardPadding ?? t.cardPadding);
      t.cardPaddingX = Number(mob.cardPaddingX ?? mob.cardPadding ?? t.cardPaddingX);
      t.cardPaddingY = Number(mob.cardPaddingY ?? mob.cardPadding ?? t.cardPaddingY);
      t.fontScale = Number(mob.fontScale ?? t.fontScale);
    }
    return t;
  }

  function writeLocalCache(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch {}
  }

  function previewConfig(nextCfg) {
    runtimeConfig = normalizeStudioConfig(nextCfg);
    writeLocalCache(runtimeConfig);
    ensureFonts();
    applyGlobalTokens();
    refreshAllHosts();
    notifyListeners();
    refreshDockIfOpen();
  }

  function getHassInstance() {
    const ha = document.querySelector('home-assistant');
    return ha && ha.hass ? ha.hass : null;
  }

  async function saveToServer(nextCfg) {
    const normalized = normalizeStudioConfig(nextCfg || runtimeConfig);
    previewConfig(normalized);
    const hass = getHassInstance();
    if (!hass || typeof hass.callWS !== 'function') {
      return { ok: true, localOnly: true, config: normalized };
    }
    try {
      const res = await hass.callWS({
        type: 'flhat/save_config',
        config: normalized
      });
      serverSynced = true;
      return { ok: true, localOnly: false, config: normalizeStudioConfig((res && res.config) || normalized) };
    } catch (err) {
      return { ok: false, error: String(err && err.message ? err.message : err) };
    }
  }

  async function resetOnServer() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {}
    const fresh = normalizeStudioConfig(DEFAULT_STUDIO_CONFIG);
    const hass = getHassInstance();
    if (hass && typeof hass.callWS === 'function') {
      try {
        await hass.callWS({ type: 'flhat/reset_config' });
      } catch {}
    }
    previewConfig(fresh);
    return fresh;
  }

  async function syncFromServer() {
    const hass = getHassInstance();
    if (!hass || !hass.connection || typeof hass.callWS !== 'function') return false;

    if (!wsSubscribed) {
      wsSubscribed = true;
      try {
        hass.connection.subscribeEvents(() => {
          syncFromServer();
        }, 'flhat_config_updated');
      } catch {}
    }

    try {
      const res = await hass.callWS({ type: 'flhat/get_config' });
      serverSynced = true;
      if (res && res.config) {
        runtimeConfig = normalizeStudioConfig(res.config);
        writeLocalCache(runtimeConfig);
        ensureFonts();
        applyGlobalTokens();
        refreshAllHosts();
        notifyListeners();
        refreshDockIfOpen();
      }
      return true;
    } catch {
      return false;
    }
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

  function hexToRgbTriplet(hex) {
    const clean = String(hex || '#c8a21a').replace('#', '');
    if (clean.length !== 6) return '200, 162, 26';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return r + ', ' + g + ', ' + b;
  }

  function paletteForHue(hue, satPct) {
    const h = ((Number(hue) % 360) + 360) % 360;
    const k = Math.max(0.2, Math.min(1.4, Number(satPct ?? 100) / 100));
    const a1 = oklchToHex(0.730, 0.155 * k, h);
    return {
      hue: h,
      a1,
      a2: oklchToHex(0.620, 0.135 * k, h),
      a4: oklchToHex(0.470, 0.105 * k, h),
      a8: oklchToHex(0.240, 0.032 * k, h),
      rgb1: hexToRgbTriplet(a1)
    };
  }

  function isFlhatThemeActive() {
    const cs = getComputedStyle(document.documentElement);
    const val = cs.getPropertyValue('--flhat-theme').trim() || cs.getPropertyValue('--vj-studio-theme').trim();
    return val === '1' || val === '"1"';
  }

  function getFontMetaById(id) {
    return FONT_OPTIONS.find((f) => f.id === id) || FONT_OPTIONS[0];
  }

  function ensureFonts() {
    const t = getEffectiveTokens();
    const fm = getFontMetaById(t.fontFamily);

    if (fm.googleQuery) {
      let link = document.getElementById('flhat-ha-fonts');
      if (!link) {
        link = document.createElement('link');
        link.id = 'flhat-ha-fonts';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
      }
      const nextHref = 'https://fonts.googleapis.com/css2?family=' + fm.googleQuery + '&display=swap';
      if (link.getAttribute('href') !== nextHref) {
        link.setAttribute('href', nextHref);
      }
    }

    let st = document.getElementById('flhat-ha-global-style');
    if (!st) {
      st = document.createElement('style');
      st.id = 'flhat-ha-global-style';
      document.head.appendChild(st);
    }
    st.textContent = `
      html, body {
        background-color: ${t.canvasBg} !important;
        font-family: ${fm.stack} !important;
        -webkit-font-smoothing: antialiased;
      }
      .flhat-inspector-highlight {
        outline: 2px solid var(--flhat-accent-1, #c8a21a) !important;
        outline-offset: -2px !important;
      }
    `;
  }

  function applyGlobalTokens() {
    if (!isFlhatThemeActive()) return;
    const root = document.documentElement;
    const t = getEffectiveTokens();
    const pal = paletteForHue(t.baseHue, t.accentSaturation);
    const fontStack = getFontMetaById(t.fontFamily).stack;
    const gap = Number(t.cardGap) + 'px';
    const innerGap = Number(t.cardInnerGap ?? 10) + 'px';
    const secColGap = Number(t.sectionColumnGap ?? t.sectionGap) + 'px';
    const secRowGap = Number(t.sectionRowGap ?? t.sectionGap) + 'px';
    const radius = Number(t.borderRadius) + 'px';
    const btnRadius = Number(t.buttonRadius ?? t.borderRadius) + 'px';
    const badgeRadius = Number(t.badgeRadius ?? t.buttonRadius ?? 0) + 'px';
    const controlRadius = Number(t.controlRadius ?? t.buttonRadius ?? 0) + 'px';
    const iconRadius = Number(t.iconRadius ?? t.borderRadius) + 'px';
    const borderW = Number(t.borderWidth) + 'px';
    const borderCol = Number(t.borderWidth) > 0 ? t.borderColor : 'transparent';
    const sidebarBg = t.sidebarBg || t.canvasBg;
    const headerBg = t.headerBg || t.canvasBg;
    const headerBorderCol = t.headerBorderColor || '#242321';
    const sidebarBorderCol = t.sidebarBorderColor || '#242321';

    root.style.setProperty('--primary-font-family', fontStack);
    root.style.setProperty('--ha-font-family-body', fontStack);
    root.style.setProperty('--ha-font-family-heading', fontStack);
    root.style.setProperty('--ha-font-family-sans', fontStack);
    root.style.setProperty('--ha-font-family-code', fontStack);
    root.style.setProperty('--ha-font-family-longform', fontStack);
    root.style.setProperty('--wa-font-sans', fontStack);
    root.style.setProperty('--wa-font-mono', fontStack);
    root.style.setProperty('--primary-background-color', t.canvasBg);
    root.style.setProperty('--lovelace-background', t.canvasBg);
    root.style.setProperty('--card-background-color', t.cardBg);
    root.style.setProperty('--ha-card-background', t.cardBg);
    root.style.setProperty('--sidebar-background-color', sidebarBg);
    root.style.setProperty('--app-header-background-color', headerBg);
    root.style.setProperty('--app-header-border-bottom', t.dividerVisible ? ('1px solid ' + headerBorderCol) : 'none');
    root.style.setProperty('--mdc-drawer-border-color', t.dividerVisible ? sidebarBorderCol : 'transparent');
    root.style.setProperty('--divider-color', t.dividerVisible ? sidebarBorderCol : 'transparent');
    root.style.setProperty('--flhat-hue', String(pal.hue));
    root.style.setProperty('--flhat-card-gap', gap);
    root.style.setProperty('--flhat-accent-1', pal.a1);
    root.style.setProperty('--flhat-accent-2', pal.a2);
    root.style.setProperty('--flhat-accent-4', pal.a4);
    root.style.setProperty('--flhat-accent-8', pal.a8);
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
    root.style.setProperty('--masonry-view-card-margin', gap);
    root.style.setProperty('--vertical-stack-card-gap', gap);
    root.style.setProperty('--horizontal-stack-card-gap', gap);
    root.style.setProperty('--ha-view-sections-column-gap', secColGap);
    root.style.setProperty('--ha-view-sections-row-gap', secRowGap);
    root.style.setProperty('--ha-section-grid-row-gap', gap);
    root.style.setProperty('--ha-section-grid-column-gap', gap);
    root.style.setProperty('--ha-card-border-width', borderW);
    root.style.setProperty('--ha-card-border-color', borderCol);
    root.style.setProperty('--ha-card-border-radius', radius);
    root.style.setProperty('--ha-dialog-border-radius', radius);
    root.style.setProperty('--ha-border-radius-sm', radius);
    root.style.setProperty('--ha-border-radius-md', radius);
    root.style.setProperty('--ha-border-radius-lg', radius);
    root.style.setProperty('--ha-card-box-shadow', 'none');
    // Mushroom Cards global tokens
    root.style.setProperty('--mush-spacing', innerGap);
    root.style.setProperty('--mush-border-radius', radius);
    root.style.setProperty('--mush-card-border-radius', radius);
    root.style.setProperty('--mush-card-border-width', borderW);
    root.style.setProperty('--mush-card-border-color', borderCol);
    root.style.setProperty('--mush-card-box-shadow', 'none');
    root.style.setProperty('--mush-card-primary-font-size', pxScaled(12.5, t.fontScale));
    root.style.setProperty('--mush-card-secondary-font-size', pxScaled(10.5, t.fontScale));
    root.style.setProperty('--mush-card-primary-font-weight', String(t.bodyWeight || 600));
    root.style.setProperty('--mush-title-font-size', pxScaled(10.5, t.fontScale));
    root.style.setProperty('--mush-title-font-weight', String(t.headingWeight || 800));
    root.style.setProperty('--mush-icon-border-radius', iconRadius);
    root.style.setProperty('--mush-control-border-radius', controlRadius);
    root.style.setProperty('--mush-chip-border-radius', badgeRadius);
    root.style.setProperty('--mush-chip-background', t.cardBg);
    root.style.setProperty('--mush-chip-border-width', borderW);
    root.style.setProperty('--mush-chip-border-color', borderCol);
    root.style.setProperty('--mush-chip-box-shadow', 'none');
    root.style.setProperty('--mush-chip-spacing', gap);
    root.style.setProperty('--mush-chip-font-size', pxScaled(11, t.fontScale));
    root.style.setProperty('--mush-chip-font-weight', String(t.bodyWeight || 600));
    root.style.setProperty('--mush-rgb-accent', pal.rgb1);
  }

  function pxScaled(basePx, scalePct) {
    return (Math.round(basePx * (Number(scalePct || 100) / 100) * 10) / 10) + 'px';
  }

  function buildShadowCss(tagName, host) {
    const t = getEffectiveTokens();
    const scale = Number(t.fontScale || 100);
    const gap = Number(t.cardGap) + 'px';
    const innerGap = Number(t.cardInnerGap ?? 10) + 'px';
    const secColGap = Number(t.sectionColumnGap ?? t.sectionGap) + 'px';
    const secRowGap = Number(t.sectionRowGap ?? t.sectionGap) + 'px';
    const viewPad = Number(t.viewPadding) + 'px ' + (Number(t.viewPadding) + 6) + 'px';
    const cardPadX = Number(t.cardPaddingX ?? t.cardPadding ?? 14) + 'px';
    const cardPadY = Number(t.cardPaddingY ?? t.cardPadding ?? 14) + 'px';
    const cardPad = cardPadY + ' ' + cardPadX;
    const listGap = Number(t.listGap) + 'px';
    const cardMargin = Number(t.cardMargin || 0) + 'px';
    const radius = Number(t.borderRadius) + 'px';
    const btnRadius = Number(t.buttonRadius ?? t.borderRadius) + 'px';
    const badgeRadius = Number(t.badgeRadius ?? t.buttonRadius ?? 0) + 'px';
    const controlRadius = Number(t.controlRadius ?? t.buttonRadius ?? 0) + 'px';
    const slRadNum = Math.max(0, Number(t.sliderRadius ?? 0));
    const slRad = slRadNum + 'px';
    const slCursorRad = Math.min(slRadNum, 2) + 'px';
    const iconRadius = Number(t.iconRadius ?? t.borderRadius) + 'px';
    const respectBtnColors = t.respectButtonColors !== false;
    const overrideBtnPad = Boolean(t.overrideButtonPadding);
    const borderRule = Number(t.borderWidth) > 0
      ? Number(t.borderWidth) + 'px solid ' + t.borderColor
      : 'none';
    const canvasBg = t.canvasBg || '#191817';
    const sidebarBg = t.sidebarBg || canvasBg;
    const headerBg = t.headerBg || canvasBg;
    const headerBorderCol = t.headerBorderColor || '#242321';
    const sidebarBorderCol = t.sidebarBorderColor || '#242321';
    const headerDividerLine = t.dividerVisible ? ('1px solid ' + headerBorderCol) : 'none';
    const sidebarDividerLine = t.dividerVisible ? ('1px solid ' + sidebarBorderCol) : 'none';
    const dividerLine = headerDividerLine;
    const sideItemGap = Number(t.sidebarItemGap || 0);
    const sideItemBorderCol = t.sidebarItemBorderColor || canvasBg;
    const sideItemLine = sideItemGap > 0 ? (sideItemGap + 'px solid ' + sideItemBorderCol) : 'none';
    const sliderH = Number(t.sliderHeight || 18);
    const isLine = t.sliderStyle === 'line';
    const isMinimal = t.sliderStyle === 'minimal';
    const tinted = t.surfaceMode === 'tinted';
    const font = getFontMetaById(t.fontFamily).stack;
    const headTransform = t.uppercaseHeaders ? 'uppercase' : 'none';
    const titleTransform = t.uppercaseTitles ? 'uppercase' : 'none';
    const letterSp = (Number(t.letterSpacing || 0) + 0.06).toFixed(3) + 'em';
    const baseLetterSp = Number(t.letterSpacing || 0).toFixed(3) + 'em';
    const headWeight = Number(t.headingWeight || 800);
    const bodyWeight = Number(t.bodyWeight || 600);
    const cardBg = tinted ? 'var(--flhat-card-tint, ' + t.cardBg + ')' : t.cardBg;
    const hoverBg = t.cardHoverBg || '#2b2a27';

    let css = `
      *, *::before, *::after {
        box-shadow: none !important;
        scrollbar-width: thin;
        scrollbar-color: #3e3c39 ${canvasBg};
      }
      :host, div, span:not(.mdi):not([class*="icon"]), p, a, button, label, h1, h2, h3, h4, td, th, li, input, select, textarea, ::slotted(*) {
        font-family: ${font} !important;
      }
      *::-webkit-scrollbar { width: 6px; height: 6px; }
      *::-webkit-scrollbar-track { background: ${canvasBg}; }
      *::-webkit-scrollbar-thumb { background: #3e3c39; border: none; }
      *::-webkit-scrollbar-thumb:hover { background: var(--flhat-accent-4, #8a6f10); }
    `;

    if (tagName === 'HA-DRAWER' || tagName === 'HOME-ASSISTANT-MAIN') {
      css += `
        :host {
          --divider-color: ${t.dividerVisible ? sidebarBorderCol : 'transparent'} !important;
          --mdc-drawer-border-color: ${t.dividerVisible ? sidebarBorderCol : 'transparent'} !important;
          --sidebar-background-color: ${sidebarBg} !important;
        }
        .mdc-drawer, aside.mdc-drawer {
          background-color: ${sidebarBg} !important;
          border-right: ${sidebarDividerLine} !important;
          border-right-color: ${t.dividerVisible ? sidebarBorderCol : 'transparent'} !important;
        }
      `;
    }

    if (tagName === 'HA-SIDEBAR') {
      css += `
        :host {
          background-color: ${sidebarBg} !important;
          border-right: none !important;
          --sidebar-background-color: ${sidebarBg} !important;
          --divider-color: transparent !important;
          --ha-sidebar-selected-background-color: ${sidebarBg} !important;
          --sidebar-selected-background-color: ${sidebarBg} !important;
          --md-list-item-container-color: ${sidebarBg} !important;
          --ha-color-fill-primary-normal-resting: transparent !important;
          --ha-color-fill-primary-quiet-resting: transparent !important;
        }
        .menu {
          background-color: ${sidebarBg} !important;
          border-bottom: ${sideItemGap > 0 ? sideItemLine : (t.dividerVisible ? sidebarDividerLine : 'none')} !important;
          margin: 0 !important;
          width: 100% !important;
          box-sizing: border-box !important;
        }
        ha-md-list, md-list, paper-listbox, mwc-list, ha-list, .configuration {
          background-color: ${sidebarBg} !important;
          padding: ${sideItemGap > 0 ? '0' : '8px 0'} !important;
          margin: 0 !important;
          width: 100% !important;
          box-sizing: border-box !important;
        }
        ha-md-list > *:not(.divider):not(.spacer),
        md-list > *:not(.divider):not(.spacer),
        paper-listbox > *:not(.divider):not(.spacer),
        mwc-list > *:not(.divider):not(.spacer),
        ha-list > *:not(.divider):not(.spacer),
        .configuration > *:not(.divider):not(.spacer),
        a[role="option"] {
          display: block !important;
          width: 100% !important;
          box-sizing: border-box !important;
          background-color: ${sidebarBg} !important;
          background: ${sidebarBg} !important;
          border: none !important;
          border-bottom: ${sideItemLine} !important;
          border-radius: ${sideItemGap > 0 ? '0px' : btnRadius} !important;
          margin: ${sideItemGap > 0 ? '0' : '1px 0'} !important;
          padding: 0 !important;
          min-height: 36px !important;
          border-left: 2px solid transparent !important;
          --md-list-item-container-color: ${sidebarBg} !important;
          --md-list-item-container-shape: ${sideItemGap > 0 ? '0px' : btnRadius} !important;
          --md-list-item-leading-space: 14px !important;
          --md-list-item-trailing-space: 12px !important;
        }
        paper-icon-item, mwc-list-item, ha-list-item, ha-icon-item {
          width: 100% !important;
          box-sizing: border-box !important;
          background-color: ${sidebarBg} !important;
          margin: 0 !important;
          min-height: 36px !important;
          padding-inline: 14px 12px !important;
          border-radius: 0 !important;
        }
        a > paper-icon-item, a > ha-md-list-item, a > mwc-list-item, a > ha-list-item,
        .notifications > *, .profile > *, .menu > * {
          border-bottom: none !important;
          margin: 0 !important;
          width: 100% !important;
          box-sizing: border-box !important;
          border-radius: 0 !important;
        }
        ha-md-list > *:not(.divider):not(.spacer):hover,
        paper-listbox > *:not(.divider):not(.spacer):hover,
        .configuration > *:not(.divider):not(.spacer):hover,
        a[role="option"]:hover,
        paper-icon-item:hover {
          background-color: ${hoverBg} !important;
          --md-list-item-container-color: ${hoverBg} !important;
        }
        ha-md-list-item::before, ha-md-list-item::after,
        paper-icon-item::before, paper-icon-item::after,
        a::before, a::after,
        .selected::before, .iron-selected::before,
        md-ripple, md-focus-ring {
          opacity: 0 !important;
          background: transparent !important;
          display: none !important;
        }
        ha-md-list-item .item-text, paper-icon-item .item-text, a .item-text, a[role="option"] span, .item-text {
          font-family: ${font} !important;
          font-size: ${pxScaled(11, scale)} !important;
          font-weight: ${Math.max(600, headWeight - 100)} !important;
          letter-spacing: ${letterSp} !important;
          text-transform: ${headTransform} !important;
        }
        ha-md-list-item.selected, ha-md-list-item[selected],
        md-list-item.selected, paper-icon-item.iron-selected,
        a.selected, a.iron-selected, .selected, .iron-selected, [aria-current="page"] {
          background-color: ${sidebarBg} !important;
          background: ${sidebarBg} !important;
          color: var(--flhat-accent-1, #c8a21a) !important;
          border-left: 2px solid var(--flhat-accent-1, #c8a21a) !important;
          border-bottom: ${sideItemLine} !important;
          --mdc-theme-text-primary-on-background: var(--flhat-accent-1, #c8a21a);
        }
        .divider {
          display: ${sideItemGap > 0 ? 'block' : 'none'} !important;
          height: ${sideItemGap}px !important;
          width: 100% !important;
          background-color: ${sideItemBorderCol} !important;
          border: none !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        .divider::before, .divider::after {
          display: none !important;
        }
        .spacer + .configuration, .spacer + ha-md-list, .spacer + paper-listbox {
          border-top: ${sideItemLine} !important;
        }
        .notifications {
          display: block !important;
          width: 100% !important;
          box-sizing: border-box !important;
          margin: 0 !important;
          padding: 0 !important;
          border-radius: 0 !important;
          background: ${sidebarBg} !important;
          background-color: ${sidebarBg} !important;
          border-bottom: ${sideItemLine} !important;
        }
        .notifications a {
          display: block !important;
          width: 100% !important;
          box-sizing: border-box !important;
          margin: 0 !important;
          background: ${sidebarBg} !important;
          background-color: ${sidebarBg} !important;
        }
        .profile {
          display: flex !important;
          align-items: center !important;
          width: 100% !important;
          box-sizing: border-box !important;
          margin: 0 !important;
          border-radius: 0 !important;
          background: ${sidebarBg} !important;
          background-color: ${sidebarBg} !important;
          border-bottom: ${sideItemLine} !important;
        }
        .profile:has(ha-md-list-item), .profile:has(paper-icon-item) {
          display: block !important;
          padding: 0 !important;
        }
        .notification-badge, .badge, span.badge {
          background: #262523 !important;
          background-color: #262523 !important;
          color: #bab6b0 !important;
          border: none !important;
          border-radius: ${badgeRadius} !important;
          font-family: ${font} !important;
          font-size: ${pxScaled(10, scale)} !important;
          font-weight: ${headWeight} !important;
          padding: 2px 6px !important;
        }
        .title {
          font-family: ${font} !important;
          font-size: ${pxScaled(12, scale)} !important;
          font-weight: ${headWeight} !important;
          letter-spacing: ${baseLetterSp} !important;
          text-transform: ${headTransform} !important;
        }
      `;
    }

    if (tagName === 'HUI-ROOT') {
      css += `
        :host {
          --app-header-background-color: ${headerBg} !important;
          --app-header-border-bottom: ${headerDividerLine} !important;
          --divider-color: ${t.dividerVisible ? headerBorderCol : 'transparent'} !important;
        }
        .header, app-header, .toolbar {
          background-color: ${headerBg} !important;
          border-bottom: ${headerDividerLine} !important;
          min-height: 44px !important;
        }
        #view {
          background-color: ${canvasBg} !important;
        }
        ha-tab, paper-tab, sl-tab, wa-tab {
          font-family: ${font} !important;
          font-size: ${pxScaled(10.5, scale)} !important;
          font-weight: ${headWeight} !important;
          letter-spacing: ${letterSp} !important;
          text-transform: ${headTransform} !important;
        }
      `;
    }

    if (tagName === 'HA-TOP-APP-BAR-FIXED' || tagName === 'APP-HEADER') {
      css += `
        header, .mdc-top-app-bar, .toolbar, .header {
          background-color: ${headerBg} !important;
          border-bottom: ${headerDividerLine} !important;
        }
      `;
    }

    if (tagName === 'HUI-SECTIONS-VIEW' || tagName === 'HUI-MASONRY-VIEW') {
      css += `
        :host {
          background-color: ${canvasBg} !important;
          --ha-view-sections-column-gap: ${secColGap} !important;
          --ha-view-sections-row-gap: ${secRowGap} !important;
          --column-gap: ${secColGap} !important;
          --row-gap: ${secRowGap} !important;
        }
        .container, .wrapper {
          column-gap: ${secColGap} !important;
          row-gap: ${secRowGap} !important;
          background-color: ${canvasBg} !important;
          padding: ${viewPad} !important;
        }
        .column, .section-column {
          display: flex !important;
          flex-direction: column !important;
          row-gap: ${secRowGap} !important;
          gap: ${secRowGap} !important;
        }
      `;
    }

    if (tagName === 'HUI-SECTION' || tagName === 'HUI-GRID-SECTION') {
      css += `
        :host {
          background-color: transparent !important;
          padding: 0 !important;
          --ha-section-grid-row-gap: ${gap} !important;
          --ha-section-grid-column-gap: ${gap} !important;
        }
        .section-header, .header {
          background-color: transparent !important;
          color: var(--flhat-accent-1, #8a8680) !important;
          font-family: ${font} !important;
          font-size: ${pxScaled(10.5, scale)} !important;
          font-weight: ${headWeight} !important;
          letter-spacing: ${letterSp} !important;
          text-transform: ${headTransform} !important;
          padding: 8px 0 !important;
          margin: 0 !important;
          border: none !important;
        }
        .grid, .cards, .container, ha-sortable > div {
          gap: ${gap} !important;
          row-gap: ${gap} !important;
          column-gap: ${gap} !important;
          grid-auto-rows: minmax(36px, auto) !important;
          background-color: transparent !important;
        }
        .container > *:has(hui-heading-card):not(:first-child) {
          margin-top: 16px !important;
        }
      `;
    }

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
          font-family: ${font} !important;
          font-size: ${pxScaled(10.5, scale)} !important;
          font-weight: ${headWeight} !important;
          letter-spacing: ${letterSp} !important;
          text-transform: ${headTransform} !important;
          color: var(--flhat-accent-1, #eae7e3) !important;
          margin: 0 !important;
        }
        ha-icon, ha-state-icon {
          color: var(--flhat-accent-1, #eae7e3) !important;
          --mdc-icon-size: 14px !important;
        }
        .badges {
          gap: 8px !important;
        }
      `;
    }

    if (tagName === 'HUI-CARD') {
      const directBtn = host && host.querySelector && Boolean(host.querySelector('hui-button-card, button-card'));
      const firstChildSr = host && host.firstElementChild && host.firstElementChild.shadowRoot;
      const stackHasBtn = Boolean(firstChildSr && firstChildSr.querySelector && firstChildSr.querySelector('hui-button-card, button-card'));
      const hasBtn = directBtn || stackHasBtn;
      const hasBadge = host && host.querySelector && Boolean(host.querySelector('mushroom-chips-card, hui-entity-badge, hui-badge, ha-badge'));
      const cardRad = hasBadge ? badgeRadius : (hasBtn ? btnRadius : radius);
      const keepBtnDims = hasBtn && !overrideBtnPad;
      css += `
        :host {
          display: block !important;
          box-sizing: border-box !important;
          ${keepBtnDims ? 'height: auto; min-height: 0;' : 'height: auto !important; min-height: 100% !important;'}
          border: none !important;
          outline: none !important;
          padding: ${cardMargin} !important;
          --ha-card-border-width: ${Number(t.borderWidth)}px !important;
          --ha-card-border-color: ${Number(t.borderWidth) > 0 ? t.borderColor : 'transparent'} !important;
          --ha-card-border-radius: ${cardRad} !important;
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
      const pTag = parentHost ? parentHost.tagName : '';
      const insideHeading = pTag === 'HUI-HEADING-CARD' || pTag === 'MUSHROOM-TITLE-CARD';
      const insideConfigList = [
        'HA-CONFIG-DASHBOARD',
        'HA-CONFIG-SYSTEM',
        'HA-CONFIG-SECTIONS',
        'HA-CONFIG-NAVIGATION',
        'HA-NAVIGATION-LIST',
        'HA-CONFIG-INTEGRATIONS',
        'HA-CONFIG-INFO',
        'HA-CONFIG-CLOUD',
        'HA-CONFIG-GENERAL',
        'HA-CONFIG-AREAS-DASHBOARD',
        'HA-CONFIG-USERS',
        'HA-CONFIG-BACKUP'
      ].includes(pTag);
      const insideButtonCard = pTag === 'BUTTON-CARD' || pTag === 'HUI-BUTTON-CARD';
      const insideBadge = pTag === 'HUI-ENTITY-BADGE' || pTag === 'HUI-BADGE' || pTag === 'HA-BADGE' || (pTag.startsWith('MUSHROOM-') && pTag.endsWith('-CHIP'));
      const selfPaddedCard = [
        'HUI-TILE-CARD',
        'HUI-ENTITY-CARD',
        'HUI-ENTITIES-CARD',
        'HUI-SENSOR-CARD',
        'MINI-GRAPH-CARD',
        'HUI-GRAPH-HEADER-FOOTER',
        'HUI-AREA-CARD',
        'BUTTON-CARD',
        'HUI-BUTTON-CARD',
        'MUSHROOM-CHIPS-CARD'
      ].includes(pTag) || pTag.startsWith('MUSHROOM-');

      if (insideHeading || insideConfigList) {
        css += `
          :host, :host(:hover) {
            background: transparent !important;
            background-color: transparent !important;
            border: none !important;
            outline: none !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
        `;
      } else if (insideButtonCard) {
        css += `
          :host {
            ${respectBtnColors ? 'background-color: var(--ha-card-background, ' + cardBg + ');' : 'background-color: ' + cardBg + ' !important;'}
            border: ${borderRule} !important;
            outline: none !important;
            border-radius: ${btnRadius} !important;
            ${overrideBtnPad ? 'padding: ' + cardPad + ' !important;' : ''}
            overflow: hidden !important;
            box-shadow: none !important;
            color: #eae7e3;
            transition: background-color 90ms linear, filter 90ms linear;
          }
          ${respectBtnColors ? `
            :host(:not([style*="background"]):hover) {
              background-color: ${hoverBg};
            }
            :host([style*="background"]:hover) {
              filter: brightness(1.12);
            }
          ` : `
            :host(:hover) {
              background-color: ${hoverBg} !important;
            }
          `}
        `;
      } else if (insideBadge) {
        css += `
          :host {
            background-color: ${cardBg} !important;
            border: ${borderRule} !important;
            border-radius: ${badgeRadius} !important;
            outline: none !important;
            box-shadow: none !important;
          }
        `;
      } else {
        css += `
          :host {
            background-color: ${cardBg} !important;
            border: ${borderRule} !important;
            outline: none !important;
            border-radius: ${radius} !important;
            height: auto !important;
            min-height: 100% !important;
            box-shadow: none !important;
            color: #eae7e3 !important;
            --ha-card-padding: ${cardPad} !important;
            ${selfPaddedCard ? '' : 'padding: ' + cardPad + ' !important;'}
            transition: background-color 90ms linear;
          }
          :host(:hover) {
            background-color: ${hoverBg} !important;
          }
          .card-header {
            font-family: ${font} !important;
            font-size: ${pxScaled(10.5, scale)} !important;
            font-weight: ${headWeight} !important;
            letter-spacing: ${letterSp} !important;
            text-transform: ${headTransform} !important;
            color: var(--flhat-accent-1, #bab6b0) !important;
            padding: ${selfPaddedCard ? cardPad : '0 0 ' + cardPadY + ' 0'} !important;
          }
          .card-content {
            padding: ${selfPaddedCard ? cardPad : '0'} !important;
          }
        `;
      }
    }

    if (tagName === 'BUTTON-CARD') {
      css += `
        :host {
          --ha-card-border-radius: ${btnRadius} !important;
          --ha-card-border-width: ${Number(t.borderWidth)}px !important;
          ${respectBtnColors ? '--ha-card-background: ' + cardBg + ';' : ''}
        }
        ha-card, #card {
          ${respectBtnColors ? 'background-color: var(--ha-card-background, ' + cardBg + ');' : 'background-color: ' + cardBg + ' !important;'}
          border: ${borderRule} !important;
          outline: none !important;
          border-radius: ${btnRadius} !important;
          ${overrideBtnPad ? 'padding: ' + cardPad + ' !important; height: auto !important; min-height: 100% !important;' : ''}
          overflow: hidden !important;
          box-shadow: none !important;
          transition: background-color 90ms linear, filter 90ms linear;
        }
        ${respectBtnColors ? `
          ha-card:not([style*="background"]):hover, #card:not([style*="background"]):hover {
            background-color: ${hoverBg};
          }
          ha-card[style*="background"]:hover, #card[style*="background"]:hover {
            filter: brightness(1.12);
          }
        ` : `
          ha-card:hover, #card:hover {
            background-color: ${hoverBg} !important;
          }
        `}
        #name {
          font-family: ${font} !important;
          font-weight: ${bodyWeight} !important;
          text-transform: ${titleTransform} !important;
        }
        #state, #label {
          font-family: ${font} !important;
          font-variant-numeric: tabular-nums !important;
        }
      `;
    }

    if (tagName === 'HUI-BUTTON-CARD') {
      css += `
        :host {
          --ha-card-border-radius: ${btnRadius} !important;
          --ha-card-border-width: ${Number(t.borderWidth)}px !important;
          --ha-card-border-color: ${Number(t.borderWidth) > 0 ? t.borderColor : 'transparent'} !important;
          ${respectBtnColors ? '--ha-card-background: ' + cardBg + ';' : ''}
        }
        ha-card, #card {
          ${respectBtnColors ? 'background-color: var(--ha-card-background, ' + cardBg + ');' : 'background-color: ' + cardBg + ' !important;'}
          border: ${borderRule} !important;
          border-radius: ${btnRadius} !important;
          ${overrideBtnPad ? 'padding: ' + cardPad + ' !important; height: auto !important; min-height: 100% !important;' : ''}
          outline: none !important;
          overflow: hidden !important;
          color: #eae7e3;
          transition: background-color 90ms linear, filter 90ms linear;
        }
        button, ha-ripple {
          ${respectBtnColors ? '' : 'background-color: ' + cardBg + ' !important;'}
          border: none !important;
          border-radius: ${btnRadius} !important;
          outline: none !important;
          overflow: hidden !important;
        }
        ${respectBtnColors ? `
          ha-card:not([style*="background"]):hover, #card:not([style*="background"]):hover {
            background-color: ${hoverBg};
          }
          ha-card[style*="background"]:hover, #card[style*="background"]:hover {
            filter: brightness(1.12);
          }
        ` : `
          ha-card:hover, #card:hover {
            background-color: ${hoverBg} !important;
          }
        `}
        .name, span {
          font-family: ${font} !important;
          font-weight: ${bodyWeight} !important;
          text-transform: ${titleTransform} !important;
          color: #eae7e3;
        }
      `;
    }

    if (tagName === 'HUI-TILE-CARD' || tagName === 'HUI-ENTITY-CARD' || tagName === 'HUI-ENTITIES-CARD') {
      css += `
        :host {
          --ha-card-border-radius: ${radius} !important;
          --tile-icon-border-radius: ${iconRadius} !important;
          --ha-tile-icon-border-radius: ${iconRadius} !important;
        }
        ha-card, #card {
          background-color: ${cardBg} !important;
          border: ${borderRule} !important;
          border-radius: ${radius} !important;
          padding: 0 !important;
          height: auto !important;
          min-height: 100% !important;
          justify-content: center !important;
          outline: none !important;
          color: #eae7e3;
        }
        .container, ha-card > .tile, #states {
          padding: ${cardPad} !important;
          height: auto !important;
          min-height: 0 !important;
          gap: ${innerGap} !important;
        }
        .container > .content, .tile, .content {
          padding-top: 0 !important;
          padding-bottom: 0 !important;
          padding-left: 0 !important;
          padding-right: 0 !important;
          height: auto !important;
          min-height: 0 !important;
          gap: ${innerGap} !important;
        }
        .card-header {
          padding: ${cardPadY} ${cardPadX} 0 ${cardPadX} !important;
        }
        hui-card-features {
          padding: 0 !important;
          gap: ${innerGap} !important;
        }
        .info .primary, .name, .header .name {
          font-family: ${font} !important;
          font-weight: ${bodyWeight} !important;
          text-transform: ${titleTransform} !important;
          color: #eae7e3;
        }
        .info .secondary, .value, .measurement, .state {
          font-family: ${font} !important;
          font-variant-numeric: tabular-nums !important;
        }
        ha-tile-icon, ha-tile-image, state-badge, .icon-container, .icon {
          border-radius: ${iconRadius} !important;
          --tile-icon-border-radius: ${iconRadius} !important;
        }
      `;
    }

    if (tagName === 'HA-TILE-INFO') {
      css += `
        .primary {
          font-family: ${font} !important;
          font-size: ${pxScaled(12.5, scale)} !important;
          font-weight: ${bodyWeight} !important;
          color: #eae7e3 !important;
          letter-spacing: ${baseLetterSp} !important;
          text-transform: ${titleTransform} !important;
        }
        .secondary {
          font-family: ${font} !important;
          font-size: ${pxScaled(10, scale)} !important;
          font-weight: ${bodyWeight} !important;
          font-variant-numeric: tabular-nums !important;
          color: #8a8680 !important;
        }
      `;
    }

    if (tagName === 'HA-TILE-ICON') {
      css += `
        :host {
          --tile-icon-border-radius: ${iconRadius} !important;
          --ha-tile-icon-border-radius: ${iconRadius} !important;
          --state-badge-border-radius: ${iconRadius} !important;
          border-radius: ${iconRadius} !important;
        }
        .container, .container::before, .shape, .shape::before, .background, state-badge, ha-state-icon, .icon {
          border-radius: ${iconRadius} !important;
        }
        .badge {
          border-radius: ${iconRadius} !important;
          background: #2b2020 !important;
          color: #f08a82 !important;
          width: 14px !important;
          height: 14px !important;
        }
      `;
    }

    if (tagName === 'STATE-BADGE') {
      css += `
        :host {
          --state-badge-border-radius: ${iconRadius} !important;
          border-radius: ${iconRadius} !important;
        }
        .icon, img {
          border-radius: ${iconRadius} !important;
        }
      `;
    }

    if (tagName === 'HUI-LIGHT-BRIGHTNESS-CARD-FEATURE' && t.forceAccentSliders) {
      css += `
        :host {
          --feature-color: var(--flhat-accent-1, #c8a21a) !important;
          --control-slider-color: var(--flhat-accent-4, #8a6f10) !important;
        }
      `;
    }

    if (tagName === 'HUI-LIGHT-COLOR-FAVORITES-CARD-FEATURE') {
      css += `
        .container {
          gap: 6px !important;
        }
        .color {
          border-radius: ${controlRadius} !important;
        }
      `;
    }

    if (tagName === 'HUI-SENSOR-CARD' || tagName === 'HUI-GRAPH-HEADER-FOOTER' || tagName === 'MINI-GRAPH-CARD') {
      const lineW = Number(t.graphLineWidth || 2) + 'px';
      const fillOp = Number(t.graphFillOpacity ?? 0.14);
      css += `
        ha-card {
          background-color: ${cardBg} !important;
          border: ${borderRule} !important;
          border-radius: ${radius} !important;
          padding: 0 !important;
          height: auto !important;
          min-height: 100% !important;
          overflow: hidden !important;
        }
        .header {
          border-bottom: ${dividerLine} !important;
          padding: ${cardPadY} ${cardPadX} 4px ${cardPadX} !important;
        }
        .info, .states {
          padding: ${cardPadY} ${cardPadX} ${cardPadY} ${cardPadX} !important;
        }
        .header + .info, .header + .states {
          padding-top: 4px !important;
        }
        .header .name, .name {
          font-family: ${font} !important;
          font-size: ${pxScaled(10.5, scale)} !important;
          font-weight: ${headWeight} !important;
          letter-spacing: ${letterSp} !important;
          text-transform: ${headTransform} !important;
          color: var(--flhat-accent-1, #48c774) !important;
        }
        .info .value, .value {
          font-family: ${font} !important;
          font-variant-numeric: tabular-nums !important;
          font-weight: ${headWeight} !important;
          color: #ffffff !important;
        }
        .info .measurement, .measurement {
          font-family: ${font} !important;
          font-weight: 700 !important;
          color: var(--flhat-accent-1, #48c774) !important;
        }
        svg path {
          stroke: var(--flhat-accent-1, #48c774) !important;
          stroke-width: ${lineW} !important;
        }
        svg path.fill, .fill {
          fill: var(--flhat-accent-1, #48c774) !important;
          fill-opacity: ${fillOp} !important;
        }
        .line {
          stroke: var(--flhat-accent-1, #48c774) !important;
        }
        .min, .max {
          font-family: ${font} !important;
          font-size: ${pxScaled(9.5, scale)} !important;
          background: #1b1a18 !important;
          color: #8a8680 !important;
          padding: 2px 5px !important;
          border-radius: ${badgeRadius} !important;
        }
      `;
    }

    if (tagName === 'HA-CONTROL-SLIDER') {
      const isVertical = host && host.hasAttribute && host.hasAttribute('vertical');
      const forcedColor = t.forceAccentSliders
        ? (isLine ? 'var(--flhat-accent-1, #c8a21a)' : 'var(--flhat-accent-4, #8a6f10)')
        : 'var(--control-slider-color, var(--flhat-accent-4))';
      if (isVertical) {
        css += `
          :host {
            --control-slider-border-radius: ${slRad} !important;
            --control-slider-background: #2e2c29 !important;
            --control-slider-color: var(--flhat-accent-1, #c8a21a) !important;
          }
          .container, .slider, .slider-track-background, .slider-track-bar, .slider-track-cursor {
            border-radius: ${slRad} !important;
            border: none !important;
          }
        `;
      } else {
        const trackTop = isLine ? Math.max(0, Math.floor((sliderH - 2) / 2)) + 'px' : (isMinimal ? Math.max(0, Math.floor((sliderH - 6) / 2)) + 'px' : '0');
        const trackH = isLine ? '2px' : (isMinimal ? '6px' : '100%');
        css += `
          :host {
            --control-slider-border-radius: ${slRad} !important;
            --control-slider-thickness: ${sliderH}px !important;
            --control-slider-background: ${isLine ? 'transparent' : '#2b2a28'} !important;
            ${t.forceAccentSliders ? '--control-slider-color: ' + forcedColor + ' !important;' : ''}
            height: ${sliderH}px !important;
            align-self: center !important;
          }
          .container {
            position: relative !important;
            height: ${sliderH}px !important;
            background: ${isLine ? 'transparent' : '#2b2a28'} !important;
            border-radius: ${slRad} !important;
            border: none !important;
            overflow: hidden !important;
          }
          .slider {
            height: ${sliderH}px !important;
            border-radius: ${slRad} !important;
            overflow: hidden !important;
          }
          .slider-track-background {
            height: ${trackH} !important;
            top: ${trackTop} !important;
            background: ${isLine ? '#494642' : '#2b2a28'} !important;
            border-radius: ${slRad} !important;
          }
          .slider-track-bar {
            height: ${trackH} !important;
            top: ${trackTop} !important;
            ${t.forceAccentSliders ? 'background: ' + forcedColor + ' !important; background-color: ' + forcedColor + ' !important;' : ''}
            border-radius: ${slRad} !important;
          }
          .slider-track-cursor::after {
            width: ${isLine ? '6px' : '4px'} !important;
            height: ${isLine ? '10px' : sliderH + 'px'} !important;
            top: ${isLine ? Math.max(0, Math.floor((sliderH - 10) / 2)) + 'px' : '0'} !important;
            border-radius: ${slCursorRad} !important;
            background: ${isLine ? '#eae7e3' : 'var(--flhat-accent-1, #c8a21a)'} !important;
          }
        `;
      }
    }

    if (tagName === 'HA-CONTROL-SELECT' || tagName === 'HA-CONTROL-SELECT-MENU') {
      css += `
        :host {
          --control-select-border-radius: ${controlRadius} !important;
          border-radius: ${controlRadius} !important;
        }
        .container, .option, button {
          border-radius: ${controlRadius} !important;
          font-family: ${font} !important;
        }
      `;
    }

    if (tagName === 'HA-CONTROL-BUTTON') {
      css += `
        :host {
          --control-button-border-radius: ${controlRadius} !important;
          --control-button-background-color: #2b2a28 !important;
          color: #bab6b0 !important;
        }
        .button, button, .container {
          border-radius: ${controlRadius} !important;
          border: none !important;
          outline: none !important;
          font-family: ${font} !important;
          font-variant-numeric: tabular-nums !important;
        }
        .button:hover, button:hover {
          color: #ffffff !important;
        }
      `;
    }

    if (tagName === 'HA-BUTTON' || tagName === 'WA-BUTTON' || tagName === 'MD-OUTLINED-BUTTON' || tagName === 'HA-CHIP' || tagName === 'HA-ASSIST-CHIP') {
      const parentHost = host && host.getRootNode && host.getRootNode().host;
      const pTag = parentHost ? parentHost.tagName : '';
      const insideHeaderNav = ['HUI-ROOT', 'HA-SIDEBAR', 'HA-ICON-BUTTON', 'HA-MENU-BUTTON', 'HA-TOP-APP-BAR-FIXED'].includes(pTag);
      const isPlain = insideHeaderNav || (host && host.getAttribute && (host.getAttribute('variant') === 'plain' || host.getAttribute('appearance') === 'plain'));
      const isChip = tagName === 'HA-CHIP' || tagName === 'HA-ASSIST-CHIP';
      const targetRad = isChip ? badgeRadius : btnRadius;
      css += `
        :host {
          --ha-button-border-radius: ${targetRad} !important;
          --wa-border-radius-m: ${targetRad} !important;
          color: #bab6b0 !important;
        }
        .button, button, .container {
          border-radius: ${targetRad} !important;
          border: ${isPlain ? 'none' : borderRule} !important;
          outline: none !important;
          font-family: ${font} !important;
          font-variant-numeric: tabular-nums !important;
        }
        .button:hover, button:hover {
          color: #ffffff !important;
        }
      `;
    }

    if (tagName === 'HA-ICON-BUTTON') {
      css += `
        :host {
          border: none !important;
          outline: none !important;
        }
        button, mwc-icon-button, ha-icon-button-prev, .mdc-icon-button {
          border: none !important;
          outline: none !important;
        }
      `;
    }

    if (tagName === 'HUI-ENTITY-BADGE' || tagName === 'HUI-BADGE' || tagName === 'HA-BADGE') {
      css += `
        :host {
          --ha-card-border-radius: ${badgeRadius} !important;
          --ha-card-border-width: ${Number(t.borderWidth)}px !important;
          border: none !important;
        }
        .badge, a, div.badge {
          border-radius: ${badgeRadius} !important;
          background: ${t.cardBg} !important;
          border: ${borderRule} !important;
          outline: none !important;
          box-shadow: none !important;
          padding: 6px 12px !important;
        }
        .badge, a, div.badge, span, p, .info {
          font-family: ${font} !important;
          font-variant-numeric: tabular-nums !important;
          font-size: ${pxScaled(10.5, scale)} !important;
        }
      `;
    }

    if (tagName === 'HA-SWITCH' || tagName === 'MD-SWITCH' || tagName === 'WA-SWITCH') {
      css += `
        :host {
          --switch-checked-button-color: var(--flhat-accent-1, #c8a21a) !important;
          --switch-checked-track-color: var(--flhat-accent-4, #8a6f10) !important;
          --mdc-theme-secondary: var(--flhat-accent-1, #c8a21a) !important;
          --md-switch-selected-track-color: var(--flhat-accent-4, #8a6f10) !important;
          --md-switch-selected-handle-color: var(--flhat-accent-1, #c8a21a) !important;
          --md-switch-selected-hover-track-color: var(--flhat-accent-2, #b59216) !important;
          --md-switch-selected-focus-track-color: var(--flhat-accent-4, #8a6f10) !important;
          --wa-color-brand-fill-loud: var(--flhat-accent-1, #c8a21a) !important;
        }
      `;
    }

    if (tagName === 'HA-FAB' || tagName === 'MD-FAB') {
      css += `
        :host {
          --mdc-theme-secondary: var(--flhat-accent-1, #c8a21a) !important;
          --mdc-theme-on-secondary: #191817 !important;
          --md-fab-container-color: var(--flhat-accent-1, #c8a21a) !important;
          --md-sys-color-primary-container: var(--flhat-accent-1, #c8a21a) !important;
          --md-sys-color-on-primary-container: #191817 !important;
        }
        button, .mdc-fab {
          background-color: var(--flhat-accent-1, #c8a21a) !important;
          color: #191817 !important;
          font-family: ${font} !important;
          font-weight: ${headWeight} !important;
          border-radius: ${btnRadius} !important;
        }
      `;
    }

    if (tagName === 'HA-DATA-TABLE') {
      css += `
        .mdc-data-table, .mdc-data-table__table-container {
          background-color: ${canvasBg} !important;
          border: none !important;
        }
        .mdc-data-table__header-row {
          background-color: #1f1e1d !important;
        }
        .mdc-data-table__header-cell {
          font-family: ${font} !important;
          font-size: ${pxScaled(10.5, scale)} !important;
          text-transform: ${headTransform} !important;
          letter-spacing: ${letterSp} !important;
          color: #8a8680 !important;
        }
        .mdc-data-table__row {
          background-color: ${canvasBg} !important;
          border-bottom: 1px solid #242321 !important;
        }
        .mdc-data-table__row:hover {
          background-color: ${t.cardBg} !important;
        }
      `;
    }

    if (tagName === 'HA-TEXTFIELD' || tagName === 'MD-OUTLINED-TEXT-FIELD' || tagName === 'HA-SEARCH-INPUT' || tagName === 'HA-INPUT-SEARCH' || tagName === 'HA-SELECT') {
      css += `
        :host {
          --mdc-text-field-fill-color: ${t.cardBg} !important;
          --mdc-text-field-idle-line-color: transparent !important;
          --mdc-text-field-hover-line-color: transparent !important;
          --mdc-select-fill-color: ${t.cardBg} !important;
          --mdc-select-idle-line-color: transparent !important;
          --md-outlined-field-outline-color: #2b2a28 !important;
          --md-outlined-field-hover-outline-color: #3a3835 !important;
          --md-outlined-field-focus-outline-color: var(--flhat-accent-1, #c8a21a) !important;
          --ha-border-radius-md: ${btnRadius} !important;
        }
        .mdc-text-field, .mdc-select__anchor, input {
          background-color: ${t.cardBg} !important;
          border-radius: ${btnRadius} !important;
          font-family: ${font} !important;
        }
      `;
    }

    if (tagName === 'HA-DIALOG' || tagName === 'HA-MORE-INFO-DIALOG') {
      css += `
        .mdc-dialog__surface, ha-adaptive-dialog {
          background-color: #1f1e1d !important;
          border: 1px solid #2b2a28 !important;
          border-radius: ${radius} !important;
          box-shadow: none !important;
          font-family: ${font} !important;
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
      tagName === 'HA-CONFIG-CLOUD' ||
      tagName === 'HA-CONFIG-GENERAL' ||
      tagName === 'HA-CONFIG-AREAS-DASHBOARD' ||
      tagName === 'HA-CONFIG-USERS' ||
      tagName === 'HA-CONFIG-BACKUP'
    ) {
      css += `
        :host {
          --ha-card-background: transparent !important;
          --card-background-color: transparent !important;
          --md-list-container-color: transparent !important;
          --md-list-item-container-color: ${t.cardBg} !important;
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
        ha-md-list, md-list, .list {
          display: block !important;
          background: transparent !important;
          background-color: transparent !important;
          padding: 0 !important;
        }
        ha-md-list-item, ha-clickable-list-item, a[role="listitem"] {
          display: block !important;
          background: ${t.cardBg} !important;
          background-color: ${t.cardBg} !important;
          border: ${borderRule} !important;
          border-radius: ${radius} !important;
          margin-top: 0 !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
          margin-bottom: ${listGap} !important;
          min-height: 54px !important;
          transition: background-color 90ms linear;
        }
        ha-md-list-item:last-child, ha-clickable-list-item:last-child, a[role="listitem"]:last-child {
          margin-bottom: 0 !important;
        }
        ha-md-list-item:hover, ha-clickable-list-item:hover, a[role="listitem"]:hover {
          background: ${hoverBg} !important;
          background-color: ${hoverBg} !important;
        }
        ${t.monochromeSettingsIcons ? `
          ha-md-list-item:hover .icon-background ha-svg-icon,
          ha-md-list-item:hover .icon-background ha-icon {
            color: var(--flhat-accent-1, #c8a21a) !important;
          }
          .icon-background {
            background: #2b2a28 !important;
            background-color: #2b2a28 !important;
            color: #bab6b0 !important;
            border-radius: ${iconRadius} !important;
            width: 34px !important;
            height: 34px !important;
          }
          .icon-background ha-svg-icon, .icon-background ha-icon {
            color: #bab6b0 !important;
            --mdc-icon-size: 18px !important;
          }
        ` : `
          .icon-background {
            border-radius: ${iconRadius} !important;
          }
        `}
        md-ripple, md-focus-ring {
          opacity: 0 !important;
          display: none !important;
        }
      `;
    }

    if (tagName === 'HA-MD-LIST' || tagName === 'MD-LIST') {
      const parentRootHost = host && host.getRootNode && host.getRootNode().host;
      const insideSidebar = parentRootHost && parentRootHost.tagName === 'HA-SIDEBAR';
      if (insideSidebar) {
        css += `
          :host {
            display: block !important;
            gap: 0 !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            background-color: ${sidebarBg} !important;
          }
          .list, ul {
            display: block !important;
            gap: 0 !important;
            padding: ${sideItemGap > 0 ? '0' : '4px 0'} !important;
            margin: 0 !important;
            background-color: ${sidebarBg} !important;
          }
        `;
      } else {
        css += `
          :host {
            display: block !important;
            gap: 0 !important;
            background: transparent !important;
            background-color: transparent !important;
          }
          .list {
            display: block !important;
            gap: 0 !important;
          }
        `;
      }
    }

    if (tagName === 'HA-MD-LIST-ITEM' || tagName === 'HA-CLICKABLE-LIST-ITEM' || tagName === 'PAPER-ICON-ITEM') {
      const parentRootHost = host && host.getRootNode && host.getRootNode().host;
      const insideSidebar = parentRootHost && parentRootHost.tagName === 'HA-SIDEBAR';
      if (insideSidebar) {
        css += `
          :host {
            display: block !important;
            width: 100% !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            padding: 0 !important;
            border-radius: 0 !important;
            --md-list-item-container-color: ${sidebarBg} !important;
            --md-list-item-container-shape: 0px !important;
            --md-list-item-hover-state-layer-opacity: 0 !important;
            --md-list-item-pressed-state-layer-opacity: 0 !important;
            --md-list-item-leading-space: 14px !important;
            --md-list-item-trailing-space: 12px !important;
            background-color: ${sidebarBg} !important;
          }
          .list-item, md-item, a, li, .content-wrapper {
            background-color: ${sidebarBg} !important;
            border-radius: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            box-sizing: border-box !important;
            padding-inline: 14px 12px !important;
          }
          :host(:hover) .list-item, :host(:hover) md-item {
            background-color: ${hoverBg} !important;
          }
        `;
      } else {
        css += `
          :host {
            --md-list-item-container-shape: ${radius} !important;
            --md-list-item-leading-icon-color: #bab6b0 !important;
            --md-list-item-label-text-font: ${font} !important;
            --md-list-item-supporting-text-font: ${font} !important;
            border-radius: ${radius} !important;
          }
          .list-item {
            padding-top: ${Math.max(4, Math.floor(Number(t.cardPaddingY ?? t.cardPadding ?? 14) * 0.55))}px !important;
            padding-bottom: ${Math.max(4, Math.floor(Number(t.cardPaddingY ?? t.cardPadding ?? 14) * 0.55))}px !important;
            border-radius: ${radius} !important;
          }
          .headline, [slot="headline"], ::slotted([slot="headline"]) {
            font-family: ${font} !important;
            font-size: ${pxScaled(12.5, scale)} !important;
            font-weight: ${bodyWeight} !important;
            color: #eae7e3 !important;
            letter-spacing: ${baseLetterSp} !important;
            text-transform: ${titleTransform} !important;
          }
          .supporting-text, [slot="supporting-text"], ::slotted([slot="supporting-text"]) {
            font-family: ${font} !important;
            font-size: ${pxScaled(10.5, scale)} !important;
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
          background-color: ${canvasBg} !important;
        }
        .container, .content {
          padding: ${viewPad} !important;
          column-gap: ${secColGap} !important;
          row-gap: ${secRowGap} !important;
        }
        .areas, .grid {
          gap: ${gap} !important;
          row-gap: ${gap} !important;
          column-gap: ${gap} !important;
        }
        .header, h1, h2 {
          font-family: ${font} !important;
          font-size: ${pxScaled(11, scale)} !important;
          font-weight: ${headWeight} !important;
          letter-spacing: ${letterSp} !important;
          text-transform: ${headTransform} !important;
          color: #8a8680 !important;
        }
      `;
    }

    if (tagName === 'HUI-AREA-CARD') {
      css += `
        ha-card {
          background-color: ${cardBg} !important;
          border: ${borderRule} !important;
          border-radius: ${radius} !important;
          padding: 0 !important;
        }
        .container, .navigate {
          padding: ${cardPad} !important;
        }
        ha-card:hover {
          background-color: ${hoverBg} !important;
        }
        .name {
          font-family: ${font} !important;
          font-size: ${pxScaled(12.5, scale)} !important;
          font-weight: ${bodyWeight} !important;
          color: #eae7e3 !important;
          text-transform: ${titleTransform} !important;
        }
        .secondary, .sensors, .state {
          font-family: ${font} !important;
          font-size: ${pxScaled(10, scale)} !important;
          color: #8a8680 !important;
          font-variant-numeric: tabular-nums !important;
        }
        .icon-container, ha-icon, ha-svg-icon {
          color: #bab6b0 !important;
          background: transparent !important;
          border-radius: ${iconRadius} !important;
        }
      `;
    }

    if (tagName === 'MUSHROOM-SHAPE-ICON' || tagName === 'MUSHROOM-SHAPE-AVATAR') {
      css += `
        :host {
          --icon-border-radius: ${iconRadius} !important;
          --mush-icon-border-radius: ${iconRadius} !important;
          border-radius: ${iconRadius} !important;
        }
        .shape, img {
          border-radius: ${iconRadius} !important;
        }
      `;
    }

    if (tagName === 'MUSHROOM-STATE-INFO') {
      css += `
        .primary {
          font-family: ${font} !important;
          font-size: ${pxScaled(12.5, scale)} !important;
          font-weight: ${bodyWeight} !important;
          letter-spacing: ${baseLetterSp} !important;
          text-transform: ${titleTransform} !important;
          color: #eae7e3 !important;
        }
        .secondary {
          font-family: ${font} !important;
          font-size: ${pxScaled(10.5, scale)} !important;
          font-weight: 400 !important;
          font-variant-numeric: tabular-nums !important;
          color: #8a8680 !important;
        }
      `;
    }

    if (tagName === 'MUSHROOM-SLIDER') {
      const forcedMushBg = isLine
        ? 'var(--flhat-accent-1, #c8a21a)'
        : 'var(--flhat-accent-4, #8a6f10)';
      const trackH = isLine ? '2px' : (isMinimal ? '6px' : '100%');
      const trackTop = isLine
        ? Math.max(0, Math.floor((sliderH - 2) / 2)) + 'px'
        : (isMinimal ? Math.max(0, Math.floor((sliderH - 6) / 2)) + 'px' : '0');
      css += `
        :host {
          --mush-control-height: ${sliderH}px !important;
          --mush-control-border-radius: ${slRad} !important;
          height: ${sliderH}px !important;
          display: block !important;
          align-self: center !important;
        }
        .container {
          height: ${sliderH}px !important;
          border-radius: ${slRad} !important;
          overflow: hidden !important;
          background: transparent !important;
        }
        .slider {
          height: ${sliderH}px !important;
          border-radius: ${slRad} !important;
          overflow: hidden !important;
        }
        .slider-track-background {
          height: ${trackH} !important;
          top: ${trackTop} !important;
          background: ${isLine ? '#494642' : '#2b2a28'} !important;
          opacity: 1 !important;
          border-radius: ${slRad} !important;
        }
        .slider-track-active {
          height: ${trackH} !important;
          top: ${trackTop} !important;
          ${t.forceAccentSliders ? 'background: ' + forcedMushBg + ' !important; background-color: ' + forcedMushBg + ' !important;' : ''}
          border-radius: ${slRad} !important;
        }
        .slider-track-indicator::after {
          width: ${isLine ? '6px' : '4px'} !important;
          height: ${isLine ? '10px' : sliderH + 'px'} !important;
          top: ${isLine ? Math.max(0, Math.floor((sliderH - 10) / 2)) + 'px' : '0'} !important;
          border-radius: ${slCursorRad} !important;
          background: ${isLine ? '#eae7e3' : 'var(--flhat-accent-1, #c8a21a)'} !important;
        }
      `;
    }

    if (tagName === 'MUSHROOM-CHIPS-CARD') {
      css += `
        :host {
          --mush-chip-spacing: ${gap} !important;
          --mush-chip-border-radius: ${badgeRadius} !important;
          --mush-chip-background: ${cardBg} !important;
          --mush-chip-border-width: ${Number(t.borderWidth)}px !important;
          --mush-chip-border-color: ${Number(t.borderWidth) > 0 ? t.borderColor : 'transparent'} !important;
          --mush-chip-box-shadow: none !important;
        }
        ha-card, .chip-container {
          background: transparent !important;
          background-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
          gap: ${gap} !important;
        }
      `;
    }

    if (tagName === 'MUSHROOM-TITLE-CARD') {
      css += `
        :host {
          --mush-title-font-size: ${pxScaled(10.5, scale)} !important;
          --mush-title-font-weight: ${headWeight} !important;
          --mush-title-letter-spacing: ${letterSp} !important;
        }
        ha-card, .header {
          background: transparent !important;
          background-color: transparent !important;
          border: none !important;
          padding: 8px 0 4px 0 !important;
        }
        .title {
          font-family: ${font} !important;
          font-size: ${pxScaled(10.5, scale)} !important;
          font-weight: ${headWeight} !important;
          letter-spacing: ${letterSp} !important;
          text-transform: ${headTransform} !important;
          color: var(--flhat-accent-1, #eae7e3) !important;
        }
        .subtitle {
          font-family: ${font} !important;
          font-size: ${pxScaled(10.5, scale)} !important;
          color: #8a8680 !important;
        }
      `;
    }

    if (tagName.startsWith('MUSHROOM-') && tagName.endsWith('-CHIP')) {
      css += `
        :host {
          --mush-chip-border-radius: ${badgeRadius} !important;
          --mush-chip-background: ${cardBg} !important;
          --mush-chip-border-width: ${Number(t.borderWidth)}px !important;
          --mush-chip-border-color: ${Number(t.borderWidth) > 0 ? t.borderColor : 'transparent'} !important;
          --mush-chip-box-shadow: none !important;
        }
        ha-card, .chip, a {
          background: ${cardBg} !important;
          background-color: ${cardBg} !important;
          border: ${borderRule} !important;
          border-radius: ${badgeRadius} !important;
          box-shadow: none !important;
          font-family: ${font} !important;
          font-variant-numeric: tabular-nums !important;
        }
        ha-card:hover, .chip:hover {
          background: ${hoverBg} !important;
          background-color: ${hoverBg} !important;
        }
        .content, span {
          font-family: ${font} !important;
          font-variant-numeric: tabular-nums !important;
          font-size: ${pxScaled(11, scale)} !important;
        }
      `;
    }

    if (tagName === 'MUSHROOM-BUTTON' || (tagName.startsWith('MUSHROOM-') && tagName.endsWith('-CONTROL'))) {
      css += `
        :host {
          --mush-control-border-radius: ${controlRadius} !important;
        }
        .button, button {
          border-radius: ${controlRadius} !important;
          border: none !important;
          background-color: #2b2a28 !important;
          font-family: ${font} !important;
        }
        .button:hover, button:hover {
          background-color: #363431 !important;
        }
      `;
    }

    if (
      tagName.startsWith('MUSHROOM-') &&
      tagName !== 'MUSHROOM-CHIPS-CARD' &&
      tagName !== 'MUSHROOM-TITLE-CARD' &&
      tagName !== 'MUSHROOM-SLIDER' &&
      tagName !== 'MUSHROOM-SHAPE-ICON' &&
      tagName !== 'MUSHROOM-SHAPE-AVATAR' &&
      tagName !== 'MUSHROOM-STATE-INFO' &&
      tagName !== 'MUSHROOM-BUTTON' &&
      !tagName.endsWith('-CHIP') &&
      !tagName.endsWith('-CONTROL')
    ) {
      css += `
        :host {
          --mush-spacing: ${innerGap} !important;
          --mush-card-border-radius: ${radius} !important;
          --mush-icon-border-radius: ${iconRadius} !important;
          --mush-control-border-radius: ${controlRadius} !important;
          --mush-card-primary-font-size: ${pxScaled(12.5, scale)} !important;
          --mush-card-secondary-font-size: ${pxScaled(10.5, scale)} !important;
          --mush-card-primary-font-weight: ${bodyWeight} !important;
        }
        ha-card {
          background-color: ${cardBg} !important;
          border: ${borderRule} !important;
          border-radius: ${radius} !important;
          padding: ${cardPad} !important;
          height: auto !important;
          min-height: 100% !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: center !important;
          box-shadow: none !important;
        }
        ha-card:hover {
          background-color: ${hoverBg} !important;
        }
        .container {
          padding: 0 !important;
          min-height: 0 !important;
          gap: ${innerGap} !important;
        }
        .actions {
          gap: ${innerGap} !important;
        }
      `;
    }

    if (runtimeConfig.customCss && runtimeConfig.customCss.trim()) {
      css += '\n' + runtimeConfig.customCss;
    }

    return css;
  }

  function extractSectionTitle(sectionEl) {
    const cfg = sectionEl._config || sectionEl.config;
    if (cfg && cfg.title) return String(cfg.title);

    if (sectionEl.shadowRoot) {
      const h = sectionEl.shadowRoot.querySelector('.section-header, h2, .header');
      if (h && h.textContent && h.textContent.trim()) return h.textContent.trim();

      const headingCards = sectionEl.shadowRoot.querySelectorAll('hui-heading-card');
      for (const hc of headingCards) {
        const hcCfg = hc._config || hc.config;
        if (hcCfg && hcCfg.heading) return String(hcCfg.heading);
        if (hc.shadowRoot) {
          const t = hc.shadowRoot.querySelector('.title, h1, h2, p');
          if (t && t.textContent && t.textContent.trim()) return t.textContent.trim();
        }
      }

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
    const t = getEffectiveTokens();
    if (!t.multiSectionColors) {
      return t.baseHue;
    }

    const cfg = sectionEl._config || sectionEl.config;
    const rawHue = cfg && (cfg.flhat_hue !== undefined ? cfg.flhat_hue : cfg.vj_hue);
    if (rawHue !== undefined && rawHue !== null) {
      return Number(rawHue);
    }

    const clean = extractSectionTitle(sectionEl).trim().toLowerCase();
    if (clean) {
      for (const rule of t.sectionRules) {
        try {
          if (rule.match && new RegExp(rule.match, 'i').test(clean)) {
            return Number(rule.hue);
          }
        } catch {}
      }
    }

    return t.baseHue;
  }

  function writePaletteVars(el, pal) {
    el.style.setProperty('--flhat-hue', String(pal.hue));
    el.style.setProperty('--flhat-accent-1', pal.a1);
    el.style.setProperty('--flhat-accent-2', pal.a2);
    el.style.setProperty('--flhat-accent-4', pal.a4);
    el.style.setProperty('--flhat-accent-8', pal.a8);
    el.style.setProperty('--flhat-card-tint', pal.a8);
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
    if (pal.rgb1) {
      el.style.setProperty('--mush-rgb-accent', pal.rgb1);
    }
  }

  function applySectionPalette(sectionEl) {
    const t = getEffectiveTokens();
    const hue = resolveSectionHue(sectionEl);
    const pal = paletteForHue(hue, t.accentSaturation);
    writePaletteVars(sectionEl, pal);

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
            const tx = innerHeading.shadowRoot.querySelector('.title, h1, h2, p');
            if (tx) hText = tx.textContent || '';
          }
          if (t.multiSectionColors && hText.trim()) {
            const clean = hText.trim().toLowerCase();
            let matched = false;
            for (const rule of t.sectionRules) {
              try {
                if (rule.match && new RegExp(rule.match, 'i').test(clean)) {
                  currentPal = paletteForHue(rule.hue, t.accentSaturation);
                  matched = true;
                  break;
                }
              } catch {}
            }
            if (!matched) currentPal = paletteForHue(t.baseHue, t.accentSaturation);
          }
        }
        writePaletteVars(child, currentPal);
      }
    }
  }

  function applyCardOverridePalette(cardEl) {
    const cfg = cardEl._config || cardEl.config;
    const rawHue = cfg && (cfg.flhat_hue !== undefined ? cfg.flhat_hue : cfg.vj_hue);
    if (rawHue === undefined || rawHue === null) return;
    const t = getEffectiveTokens();
    writePaletteVars(cardEl, paletteForHue(Number(rawHue), t.accentSaturation));
  }

  const styledRoots = new WeakSet();
  const observedHosts = new Set();

  function injectStyleIntoRoot(host) {
    if (!isFlhatThemeActive() || !host || !host.shadowRoot) return;
    if (host.tagName === 'FLHAT-PANEL') return;
    const root = host.shadowRoot;
    observedHosts.add(host);

    let styleEl = root.querySelector('style[data-flhat]');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.setAttribute('data-flhat', '1');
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
    if (!node || !isFlhatThemeActive()) return;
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
        if (isFlhatThemeActive()) injectStyleIntoRoot(this);
      });
    }
    return root;
  };

  // --- Floating Overlay Dock (live tweaking on any dashboard) ---
  function refreshDockIfOpen() {
    const dock = document.getElementById('flhat-overlay-dock');
    if (dock) {
      dock.remove();
      openOverlayDock();
    }
  }

  function openOverlayDock() {
    if (document.getElementById('flhat-overlay-dock')) return;
    const cfg = getConfig();
    const active = getActivePreset(cfg);
    const t = cloneTokens(active.tokens);

    const dock = document.createElement('div');
    dock.id = 'flhat-overlay-dock';
    dock.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:99998;width:320px;background:#1f1e1d;color:#eae7e3;border:1px solid #2f2d2a;font-family:"JetBrains Mono",monospace;display:flex;flex-direction:column;';

    const head = document.createElement('div');
    head.style.cssText = 'background:#191817;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #2b2a28;font-size:10px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;';
    head.innerHTML = '<span>FLHAT · Live Dock</span>';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '×';
    closeBtn.style.cssText = 'background:#2b2a28;color:#eae7e3;border:none;width:22px;height:22px;cursor:pointer;font-weight:800;';
    closeBtn.onclick = () => dock.remove();
    head.appendChild(closeBtn);
    dock.appendChild(head);

    const body = document.createElement('div');
    body.style.cssText = 'padding:12px;display:flex;flex-direction:column;gap:10px;font-size:11px;';

    const presetRow = document.createElement('select');
    presetRow.style.cssText = 'background:#232220;color:#eae7e3;border:none;padding:8px;font-family:"JetBrains Mono",monospace;font-size:11px;font-weight:700;';
    cfg.presets.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      if (p.id === cfg.activePresetId) opt.selected = true;
      presetRow.appendChild(opt);
    });
    presetRow.onchange = () => {
      const next = getConfig();
      next.activePresetId = presetRow.value;
      previewConfig(next);
    };
    body.appendChild(presetRow);

    function addRange(label, key, min, max, unit) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'background:#232220;padding:8px 10px;display:flex;flex-direction:column;gap:6px;';
      const top = document.createElement('div');
      top.style.cssText = 'display:flex;justify-content:space-between;font-size:10px;color:#bab6b0;';
      const vSpan = document.createElement('span');
      vSpan.style.color = 'var(--flhat-accent-1,#c8a21a)';
      vSpan.textContent = t[key] + unit;
      top.innerHTML = '<span>' + label + '</span>';
      top.appendChild(vSpan);

      const bar = document.createElement('div');
      bar.style.cssText = 'position:relative;height:18px;background:#191817;overflow:hidden;';
      const fill = document.createElement('div');
      const pct0 = ((Number(t[key]) - min) / (max - min)) * 100;
      fill.style.cssText = 'position:absolute;left:0;top:0;bottom:0;width:' + pct0 + '%;background:var(--flhat-accent-4,#8a6f10);pointer-events:none;';
      const thumb = document.createElement('div');
      thumb.style.cssText = 'position:absolute;top:0;bottom:0;width:5px;left:' + pct0 + '%;transform:translateX(-50%);background:var(--flhat-accent-1,#c8a21a);pointer-events:none;';

      const inp = document.createElement('input');
      inp.type = 'range';
      inp.min = String(min);
      inp.max = String(max);
      inp.value = String(t[key]);
      inp.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:ew-resize;';
      inp.oninput = () => {
        const val = Number(inp.value);
        const pct = ((val - min) / (max - min)) * 100;
        vSpan.textContent = val + unit;
        fill.style.width = pct + '%';
        thumb.style.left = pct + '%';
        const next = getConfig();
        const ap = next.presets.find((p) => p.id === next.activePresetId);
        if (ap) {
          ap.tokens[key] = val;
          previewConfig(next);
        }
      };
      bar.appendChild(fill);
      bar.appendChild(thumb);
      bar.appendChild(inp);
      wrap.appendChild(top);
      wrap.appendChild(bar);
      body.appendChild(wrap);
    }

    addRange('Card Corner Radius', 'borderRadius', 0, 24, 'px');
    addRange('Card Gap', 'cardGap', 2, 28, 'px');
    addRange('View Padding', 'viewPadding', 4, 48, 'px');
    addRange('Font Scale', 'fontScale', 80, 125, '%');
    addRange('Border Width', 'borderWidth', 0, 3, 'px');

    const actions = document.createElement('div');
    actions.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:2px;';

    const inspBtn = document.createElement('button');
    inspBtn.textContent = 'INSPECT';
    inspBtn.style.cssText = 'background:#2b2a28;color:#eae7e3;border:none;padding:9px;font-family:"JetBrains Mono",monospace;font-size:10px;font-weight:800;cursor:pointer;';
    inspBtn.onclick = () => {
      startElementInspector((tagName) => {
        const tip = document.getElementById('flhat-dock-insp-tag');
        if (tip) tip.textContent = 'Selected: <' + tagName.toLowerCase() + '>';
      });
    };

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'SAVE TO HA';
    saveBtn.style.cssText = 'background:var(--flhat-accent-1,#c8a21a);color:#191817;border:none;padding:9px;font-family:"JetBrains Mono",monospace;font-size:10px;font-weight:800;cursor:pointer;';
    saveBtn.onclick = async () => {
      saveBtn.textContent = 'SAVING...';
      const r = await saveToServer(getConfig());
      saveBtn.textContent = r.ok ? 'SAVED ✓' : 'ERROR';
      setTimeout(() => { saveBtn.textContent = 'SAVE TO HA'; }, 1600);
    };

    actions.appendChild(inspBtn);
    actions.appendChild(saveBtn);
    body.appendChild(actions);

    const inspTag = document.createElement('div');
    inspTag.id = 'flhat-dock-insp-tag';
    inspTag.style.cssText = 'font-size:10px;color:#8a8680;text-align:center;';
    inspTag.textContent = 'Open FLHAT in the sidebar for full token control';
    body.appendChild(inspTag);

    dock.appendChild(body);
    document.body.appendChild(dock);
  }

  function toggleOverlayDock() {
    const existing = document.getElementById('flhat-overlay-dock');
    if (existing) existing.remove();
    else openOverlayDock();
  }

  // --- Click-to-Inspect Element Picker ---
  function startElementInspector(onPick) {
    if (inspectorActive) return;
    inspectorActive = true;
    inspectorCallback = typeof onPick === 'function' ? onPick : null;
    let lastEl = null;

    const banner = document.createElement('div');
    banner.id = 'flhat-inspector-banner';
    banner.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:100000;background:#191817;color:#eae7e3;border:1px solid var(--flhat-accent-1,#c8a21a);padding:8px 14px;font-family:"JetBrains Mono",monospace;font-size:11px;font-weight:700;';
    banner.textContent = 'Click any Home Assistant element to inspect its Shadow DOM tag (ESC = cancel)';
    document.body.appendChild(banner);

    function findDeepElement(x, y) {
      let docOrRoot = document;
      let el = docOrRoot.elementFromPoint(x, y);
      while (el && el.shadowRoot) {
        const inner = el.shadowRoot.elementFromPoint(x, y);
        if (!inner || inner === el) break;
        el = inner;
      }
      return el;
    }

    function cleanup() {
      inspectorActive = false;
      if (lastEl) lastEl.classList.remove('flhat-inspector-highlight');
      banner.remove();
      window.removeEventListener('mousemove', onMove, true);
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('keydown', onKey, true);
    }

    function onMove(e) {
      const el = findDeepElement(e.clientX, e.clientY);
      if (!el || el.closest && el.closest('#flhat-overlay-dock')) return;
      if (lastEl && lastEl !== el) lastEl.classList.remove('flhat-inspector-highlight');
      el.classList.add('flhat-inspector-highlight');
      lastEl = el;
      const rootHost = el.getRootNode && el.getRootNode().host;
      const hostName = rootHost ? rootHost.tagName : el.tagName;
      banner.textContent = '<' + hostName.toLowerCase() + '> → ' + el.tagName.toLowerCase() + ' (click to copy)';
    }

    function onClick(e) {
      if (e.target && e.target.closest && e.target.closest('#flhat-overlay-dock')) return;
      e.preventDefault();
      e.stopPropagation();
      const el = lastEl || findDeepElement(e.clientX, e.clientY);
      const rootHost = el && el.getRootNode && el.getRootNode().host;
      const hostTag = rootHost ? rootHost.tagName : (el ? el.tagName : 'HA-CARD');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('/* ' + hostTag + ' */').catch(() => {});
      }
      cleanup();
      if (inspectorCallback) inspectorCallback(hostTag, el ? el.tagName : hostTag);
    }

    function onKey(e) {
      if (e.key === 'Escape') cleanup();
    }

    window.addEventListener('mousemove', onMove, true);
    window.addEventListener('click', onClick, true);
    window.addEventListener('keydown', onKey, true);
  }

  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (e.altKey && e.shiftKey && (key === 'f' || key === 'v')) {
      toggleOverlayDock();
    }
  });

  window.addEventListener('resize', () => {
    if (runtimeConfig.mobileOverrides && runtimeConfig.mobileOverrides.enabled) {
      applyGlobalTokens();
      refreshAllHosts();
    }
  });

  window.FLHAT = {
    version: '2.0.6',
    fontOptions: FONT_OPTIONS,
    builtInPresets: BUILTIN_PRESETS,
    defaultTokens: DEFAULT_TOKENS,
    getConfig,
    getEffectiveTokens,
    previewConfig,
    saveToServer,
    resetOnServer,
    syncFromServer,
    paletteForHue,
    toggleOverlayDock,
    openThemeStudio: toggleOverlayDock,
    startElementInspector,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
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

    let syncAttempts = 0;
    const syncTimer = setInterval(async () => {
      syncAttempts++;
      const ok = await syncFromServer();
      if (ok || syncAttempts > 30) clearInterval(syncTimer);
    }, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
