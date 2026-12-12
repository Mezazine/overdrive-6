# OVERDRIVE-6 // To-Do-Liste

Offene Punkte für die Shadowrun-6-Kampagne (Hamburg 2080er) und das OVERDRIVE-6 Dashboard.  
Die Einträge sind außerdem im In-App **Run Log** (`#log` → **🎯 Offene Fäden / Ziele**) hinterlegt.

---

## Offene Aufgaben

- [x] **Karte von der Werkstatt / Basis erstellen (Option B: Interaktiver Cyberpunk-Blueprint umgesetzt)**
  - Implementiert in `src/ui/base_map.js` und direkt im Dashboard unter **🗺️ BASIS-KARTE** (`#base` / `#basis`) abrufbar (EG + OG, 1m-Raster, Sensor-/Kamera-Overlay, Fluchtvektoren, klickbare Raum-Dossiers, SVG-Export).
  - *Optional später (Option A):* Photorealistische Top-Down VTT-Battlemap für Roll20 / Foundry erstellen.

- [ ] **Ort der Basis festlegen (Hamburger Hafen / Altona)**
  - Bisheriger Platzhalter im Projekt: `Hamburg-Skrapland`.
  - Konkreten Standort im Bereich **Hamburger Hafen / Altona** festlegen (passend zu Kiez-Schieber *Kutter-Jan* in Hamburg-Altona / Hafen).
  - Nach Festlegung alle Referenzen synchronisieren:
    - `data/tim_struck_v10.json`
    - `data/tim-struck-charakterbogen-v10.md`
    - `src/ui/sr6_character_sheet.html` (inkl. Vorteil *Vertrautes Terrain*, Hintergrund & Kassensturz)
    - `src/ui/run_log.js` (`seed_place_werft`)

- [ ] **Zwei MCT-Nissan Roto-Drohnen (Odin 1 & Odin 2) ersetzen & Nuyen abziehen**
  - **Stückpreis (inkl. 250 Schuss Standard-Munition):** **10.250 ¥**
    - Chassis (MCT-Nissan Roto-Drohne): `5.000 ¥`
    - Standard-Waffenhalterung (250-Schuss-Gurt): `2.500 ¥`
    - AK-97 Sturmgewehr + internes Smartgunsystem: `1.500 ¥`
    - 250 Schuss Standard-Munition (`50 ¥ / 10 Schuss`): `1.250 ¥`
  - **Gesamtkosten (2×):** **`-20.500 ¥`**
  - **Kassenstand Tim „Buckshot“ Struck:** `23.825 ¥` − `20.500 ¥` = **`3.325 ¥`** Restguthaben
  - Bei Umsetzung verbuchen in:
    - `data/tim_struck_v10.json` (`creation.nuyen_budget`)
    - `data/tim-struck-charakterbogen-v10.md` (Abschnitt 9: Nuyen-Kassensturz)
    - `src/ui/party_manager.js` (`buck.nuyen`)
    - `src/ui/sr6_character_sheet.html` (Header-Guthaben & Kassensturz-Tabelle)
