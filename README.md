# VJ Studio — Home Assistant Theme, Sidebar Editor & Multi-Hue Engine (v2.0.5)

Minimalistisch, volledig aanpasbaar **Flat & No-Border Design System** voor Home Assistant — werkt automatisch op **desktop, wandtablet én de iOS/Android Companion App**.

## Nieuw in v2.0.5
- **Button-Card Eigen Padding & Hoogte Behouden**: `button-card` en `hui-button-card` behouden nu standaard hun eigen padding en ingestelde hoogte (bijv. `50px`) zonder onnodige ruimte onder de knoppenrij; met de nieuwe schakelaar *Button-Card Padding & Hoogte* (`Eigen Padding & Hoogte` / `Kaart Padding`) bepaal je zelf of `Kaart Padding` ze mag overriden. `Knop Radius` en `Kaart Gap` blijven altijd actief.
- **Sidebar Item Lijn over Volle Breedte tussen Alle Items**: `Sidebar Item Lijn / Gap` tekent de scheidingslijn nu 100% van links naar rechts tussen **alle** menu-items (inclusief Overview, Home, Map, Energy, Settings, Notifications en Profiel/Florian) zonder ingekorte randjes.

## Nieuw in v2.0.4
- **4 Aparte Hoek-Radii (`0–24px`)**: `Knop Radius (Button-Cards)`, `Badge & Chip Radius`, `Kaart-Control Radius` (thermometer/kleur-knoppen in lampkaarten) en `Slider Corner Radius` zijn volledig gesplitst én losgekoppeld van de kaart `Corner Radius`.
- **Slider Hoogte tot `48px`**: vergroot sliders tot exact dezelfde hoogte als de actieknoppen naast je sliders (`36–42px`), ook strak `0px` hoekig.
- **Button-Card Eigen Kleuren Behouden**: nieuwe instelling (`Eigen Kleur` / `Forceer Grijs`) waarmee `button-card`s met eigen `background-color` of state-kleur (zoals oplopende helderheidstinten) hun kleur behouden en ongestylede knoppen netjes grijs blijven.

## Nieuw in v2.0.3
- **Kaart Gap vs. Element Gap gesplitst**: `Kaart Gap` regelt nu **alleen** de ruimte *tussen* kaarten; met `Kaart Element Gap (Binnenin)` stel je de onderlinge ruimte *in* een kaart (icoon, tekst, slider) los in.
- **Kaart Padding gesplitst in Horizontaal & Verticaal**: `Kaart Padding Horizontaal` en `Kaart Padding Verticaal` werken nu écht zowel verticaal als horizontaal op Tegels, Mushroom Cards, Grafieken (`mini-graph-card` / `hui-sensor-card`) en Knoppen (zonder vaste 56px rij-klemming).
- **Sidebar & Header Kleuren + Lijnen**: eigen kleurpickers voor **Sidebar Achtergrond**, **Header Achtergrond**, **Header Lijn Kleur** en **Sidebar Buitenlijn Kleur**.
- **Sidebar Item Lijn / Gap (`0–4px`)**: maak een lichter grijze sidebar met een strakke `1px` lijn over de volledige breedte in exact dezelfde kleur als je dashboard-achtergrond (inclusief `= Dashboard` knop).

## Nieuw in v2.0.2
- **Volledige Mushroom Cards (`lovelace-mushroom`) ondersteuning**:
  - `mushroom-light-card`, `mushroom-entity-card`, `mushroom-climate-card`, `mushroom-template-card` e.a. luisteren nu naar `Kaart Corner Radius`, `Kaart Binnen-Padding`, `Border Dikte`, `Border Kleur` en `Kaart Gap`.
  - `mushroom-shape-icon` & `mushroom-shape-avatar` volgen nu **Icoon-vak Radius** (`0px` vierkant t/m `24px` rond).
  - `mushroom-slider` (o.a. helderheidsbalken in Mushroom Light Cards) volgt nu **Slider Stijl** (`Volledige Balk`, `Dunne Lijn`, `Minimaal`), **Slider Hoogte** en **Forceer Accent Sliders**.
  - `mushroom-chips-card` & `mushroom-*-chip` (zoals persoon-, temperatuur-, weer- en template-chips) volgen **Knop & Badge Radius**, oppervlakkleuren en border-instellingen.
  - `mushroom-title-card`, `mushroom-button` en `mushroom-*-control` matchen strak met de VJ Studio typografie en hoekige knoppen.

## Nieuw in v2.0.1
- **Strakke VJ Studio Sliders** in het Sidebar-paneel en de Live Dock (geen standaard browser-rondjes meer).
- **Knop & Badge Radius** werkt nu ook op `hui-button-card`, `button-card` en segmented controls (`ha-control-select`).
- **Icoon-vak Radius** werkt nu op `ha-tile-icon`, `state-badge` en Instellingen-iconen (`0px` echt vierkant t/m `24px` rond).
- **Sectie Gap gesplitst**: stel **Breedte (horizontaal)** en **Hoogte (verticaal)** los van elkaar in.
- **Fixes**: werkende `Kaart Binnen-Padding`, werkende `Instellingen Rij-Gap`, echte `0px`/`1px` `Header & Sidebar Lijn` zonder dubbele lijnen, geen onbedoelde borders op topbar-iconen en zichtbare `Kaart Buiten-Inset`.

## Nieuw in v2.0.0
- **VJ Studio Sidebar Menu-item**: Eigen admin-only instellingenpagina in de Home Assistant sidebar.
- **Volledige Live Visuele Editor**: Pas `corner radius`, `card gap`, `section gap`, `view padding`, `card padding`, `border dikte`, `lettertype`, `font schaal`, `slider hoogte` en `per-sectie OKLCH kleuren` direct live aan.
- **Opslaan op Home Assistant Server**: Instellingen en presets worden opgeslagen in Home Assistant (`/config/.storage/vj_studio_config`) zodat alle apparaten en apps automatisch gesynchroniseerd blijven.
- **Meerdere Presets + JSON Export/Import**: Inclusief 4 start-presets (*VJ Studio Flat Mono*, *Studio Luwte Ultra-Flat*, *Compact Wandtablet*, *Zacht Minimalistisch*) én eigen presets aanmaken.
- **Live Overlay Dock (`Alt + Shift + V`) & Element Inspector**: Pin een compact mini-paneel op elk dashboard en klik op elementen om Shadow DOM tagnamen direct te inspecteren.

---

## Installatie via Home Assistant Marketplace (HACS)

1. Open in Home Assistant de **Marketplace** (HACS).
2. Klik op het menu rechtsboven (`⋮`) → **Add from a GitHub link** (of *Custom repositories*).
3. Plak de URL van deze GitHub-repository en kies als categorie **Integration**.
4. Klik op **Download** en **herstart Home Assistant** één keer.
5. Ga naar **Instellingen → Apparaten en diensten → Integratie toevoegen → VJ Studio** en bevestig.
6. Kies in je **Profiel** bij **Thema** voor **`VJ Studio`**.
7. Open **VJ Studio** in de sidebar om het ontwerp naar wens af te stellen en op te slaan.
