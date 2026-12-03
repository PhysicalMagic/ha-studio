# VJ Studio — Home Assistant Theme, Sidebar Editor & Multi-Hue Plugin (v2.0.2)

Stijl jouw complete Home Assistant (desktop, wandtablet én iOS/Android Companion App) in het **VJ Studio — Flat & Aanpasbare Design Engine** (inclusief volledige **Mushroom Cards** ondersteuning).

## Wat zit er in dit pakket?

1. `themes/vj_studio.yaml`  
   Bevat het hoofdthema **`VJ Studio`** en 6 kleurvarianten (**Amber**, **Groen**, **Blauw**, **Rood**, **Teal**, **Gold**) met de rustige kleurladder (`#191817` – `#2b2a27`), standaard `0px` hoeken, geen schaduwen, `--mush-*` Mushroom tokens en `JetBrains Mono`.
2. `www/vj-studio-ha.js`  
   Zelfstandige Home Assistant frontend-module (géén userscript). Past live alle tokens (`borderRadius`, `buttonRadius`, `iconRadius`, `cardGap`, `sectionColumnGap`, `sectionRowGap`, `viewPadding`, `cardPadding`, `listGap`, `borderWidth`, `fontFamily`, sliders, grafieken, **Mushroom Cards (`lovelace-mushroom`)** & per-sectie kleuren) toe in de Shadow DOM en synchroniseert via Home Assistant backend storage. Bevat ook de zwevende **Overlay Dock (`Alt + Shift + V`)** en **Element Inspector**.
3. `www/vj-studio-panel.js`  
   Het **VJ Studio** sidebar-paneel (`<vj-studio-panel>`) voor Home Assistant waarmee je alle instellingen en presets rechtstreeks in Home Assistant kunt bewerken en opslaan.
