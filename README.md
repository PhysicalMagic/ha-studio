# VJ Studio — Home Assistant Theme & Multi-Hue Engine

Minimalistisch, volledig vlak **No-Border Design System** voor Home Assistant — geïnspireerd op **VJ Studio** en **Swiss Grid** architectuur. Werkt automatisch op **desktop, wandtablet én de iOS/Android Companion App**.

## Kenmerken
- **Geen randen, geen schaduwen, `0px` hoeken**: kalme grijze vlakken (`#232220`) op een donkere canvasbasis (`#191817`).
- **Ruime, losse kaarten**: standaard `12px` ademruimte tussen kaarten en `20px+` tussen secties.
- **Per-sectie OKLCH accentkleuren**: geef verschillende secties op hetzelfde dashboard een eigen kleur (Amber, Gold Ochre, Edit Groen, Live Blauw, Map Rood, Teal, Violet).
- **Ingebouwde Theme View Studio**: druk in Home Assistant op `Alt + Shift + V` om kleuren per sectie live aan te passen.
- **Volautomatische installatie**: installeert automatisch `vj_studio.yaml` in `/config/themes/` en registreert de frontend-module op elk apparaat zonder handmatig `configuration.yaml` aan te passen.

---

## Installatie via Home Assistant Marketplace (HACS)

1. Open in Home Assistant de **Marketplace** (HACS).
2. Klik op het menu rechtsboven (`⋮`) → **Add from a GitHub link** (of *Custom repositories*).
3. Plak de URL van deze GitHub-repository en kies als categorie **Integration**.
4. Klik op **Download** en **herstart Home Assistant** één keer.
5. Ga naar **Instellingen → Apparaten en diensten → Integratie toevoegen → VJ Studio** en bevestig.
6. Ga linksonder naar je **Profiel** en kies bij **Thema** voor **`VJ Studio`** (of één van de losse varianten zoals *VJ Studio Groen* of *VJ Studio Blauw*).

> **Tip voor `configuration.yaml`:**  
> Controleer dat in jouw `/config/configuration.yaml` de map `themes` wordt ingeladen (bij de meeste installaties staat dit al standaard of voeg je toe):
> ```yaml
> frontend:
>   themes: !include_dir_merge_named themes
> ```
