// ============================================================================
// OVERDRIVE-6 // INTERACTIVE BASE BLUEPRINT MODULE (TIM'S RIG SERVICES)
// ============================================================================
(function () {
  'use strict';

  const STATE_KEY = 'overdrive6_base_map_state_v1';

  const ROOMS = {
    eg: {
      eg_office: {
        code: 'EG-01',
        name: 'Tarn-Empfang & Kundenbüro',
        area: '5,5 × 4,0 m',
        accent: '#22d3ee',
        badge: 'Tarn-Fassade',
        security: 'Magschloss St. 3 · Überwachungskamera (Eingang)',
        assets: [
          'Gewerbeschein "Tim\'s Rig Services" (SIN St. 4)',
          'Kundentresen, Kaffeemaschine, Diagnose-Terminal',
          'Panik-Knopf unter dem Tresen (Alarm an Rigger-Kokon)'
        ],
        tactics: 'Offizielle Front zur Großen Elbstraße. HanSec-Streifen und normale Kunden sehen nur eine ehrliche, ölverschmierte Kfz- & Bootswerkstatt. Verstärkte Brandschutztür trennt das Büro von der Halle.'
      },
      eg_garage: {
        code: 'EG-02',
        name: 'Haupt-Werkstatthalle & Bulldog-Bay',
        area: '10,5 × 5,5 m',
        accent: '#f59e0b',
        badge: 'Fahrzeug-Bay',
        security: '4m Panzer-Rolltor (Barriere 10) · Induktionsschleife',
        assets: [
          'GMC Bulldog Step-Van (einsatzbereit Richtung Tor)',
          'Hydraulik-Hebebühne (3,5 t) & Montagegrube',
          'Deckenlaufkran (quer über Halle bis ins Nassdock)'
        ],
        tactics: 'Zentrale Halle mit reichlich schwerer Deckung (Motorblöcke, Werkzeugschränke, Bulldog-Chassis). Freie Sichtlinie vom Rigger-Kokon (OG) auf das gesamte Erdgeschoss.'
      },
      eg_stairs: {
        code: 'EG-03',
        name: 'Treppenhaus & Seiteneingang (Gasse)',
        area: '2,5 × 4,5 m',
        accent: '#a855f7',
        badge: 'Fluchtweg West',
        security: 'Stahltür (Barriere 8) · Magschloss St. 4 · Bewegungsmelder',
        assets: [
          'Stahltreppe zur Galerie / OG',
          'Not-Aus-Schalter für Hallenstrom & Rauchwand-Auslöser',
          'Zugang zur schmalen Hafengasse (Westseite)'
        ],
        tactics: 'Diskreter Crew-Eingang abseits der Hauptstraße und schneller Fluchtweg zu Fuß oder mit der Suzuki Mirage Richtung Altonaer Hinterhöfe.'
      },
      eg_depot: {
        code: 'EG-04',
        name: 'Verstecktes Waffen- & Munitionsdepot',
        area: '3,0 × 4,5 m',
        accent: '#f43f5e',
        badge: 'Geheimraum',
        security: 'Verdeckt hinter Schwerlastregal (Wahrnehmung SW 4) · Magschloss St. 5',
        assets: [
          '1.000× Std- & 500× APDS-Sturmgewehrmuni, 400× Schrot-Muni',
          '10× Narcoject-Dosen (gekühlter Safe), Ersatz-AK-97-Teile',
          'Klappbare Trauma-Liege & Medkit St. 4 (für Hausbesuche von Dr. Oker)'
        ],
        tactics: 'Schallgedämmte, mit Baustahl ausgekleidete Kammer. Öffnung nur über Tims DNI/Kommlink oder manuelle Notentriegelung von innen. Ideal als sicherer Rückzugsort oder Not-OP.'
      },
      eg_fastbay: {
        code: 'EG-05',
        name: 'Schnellstart-Bay (Mirage & Fenris 1–2)',
        area: '6,5 × 3,0 m',
        accent: '#38bdf8',
        badge: 'Alarm-Bereitschaft',
        security: 'Interne Kamera · Laser-Lichtschranke zur Halle',
        assets: [
          'Suzuki Mirage (Startrichtung Seitentor/Rolltor)',
          'GM-Nissan Dobermann "Fenris 1" & "Fenris 2" auf Ladestation',
          'Schnelllade-Dock & Ersatz-Munitionsgurte (250 Schuss)'
        ],
        tactics: 'Fenris 1 & 2 decken bei einem Einbruch sofort die Einfahrt und das Treppenhaus mit Kreuzfeuer (AK-97 Smart). Die Mirage ist in 1 Runde startklar.'
      },
      eg_dronebay: {
        code: 'EG-06',
        name: 'Drohnen-Werkbank & Elektronik-Lab',
        area: '4,0 × 3,0 m',
        accent: '#10b981',
        badge: 'Rigger-Werkbank',
        security: 'Faraday-Schrank für Ersatz-Chips & Commlinks',
        assets: [
          'Ladeschrank: 2× MCT Hornet (Wasp), 2× Flying Eye, 2× Kanmushi',
          '9.000 ¥ Ersatzteil-, Komposit- & Sensor-Lager',
          'Kalibrierungsstand & Autosoft-Diagnosebank'
        ],
        tactics: 'Hier greift Tims Vorteil "Meistermechaniker" (+1 Edge auf Reparaturproben) mit voll ausgestatteter Werkstatt ohne Abzüge für improvisiertes Werkzeug.'
      },
      eg_wetdock: {
        code: 'EG-07',
        name: 'Überdachtes Nassdock (Samuvani Otter)',
        area: '9,5 × 5,0 m',
        accent: '#06b6d4',
        badge: 'Wasserzugang',
        security: 'Motorisiertes Wassertor (Barriere 9) · Passiv-Sonar im Becken',
        assets: [
          'Samuvani-Criscraft Otter (5m Motorboot, Tarnplanen & Schmuggelfach)',
          'Verstärkte Spundwand, Holz-Steg & elektrische Bootswinde',
          'Treibstoff- & Bilgenpumpe'
        ],
        tactics: 'Direkter, blickgeschützter Zugang zur Elbe und den Hamburger Fleeten. Perfekt zum unauffälligen Verladen heißer Fracht oder als schneller Fluchtweg aufs Wasser.'
      },
      eg_moonpool: {
        code: 'EG-08',
        name: 'Moonpool / U-Boot-Schacht (Proteus Lamprey)',
        area: '6,5 × 5,0 m',
        accent: '#14b8a6',
        badge: 'Unterwasser-Flucht',
        security: 'Versenkbare Stahl-Bodenklappe · Unterwasser-Gittertor (DNI)',
        assets: [
          'Proteus Lamprey (4-Sitzer Mini-U-Boot, Elektroantrieb, 100m Tiefe)',
          'Deckenkran-Anschlagpunkt für Wartung im Trockenen',
          'Tauchausrüstung & Druckluft-Füllstation'
        ],
        tactics: 'Das Ass im Ärmel: Bei einer Belagerung durch HanSec oder Konzerntrupps kann die Crew komplett unter Wasser durch den getauchten Spundwand-Kanal in die trübe Elbe entkommen.'
      }
    },
    og: {
      og_living: {
        code: 'OG-01',
        name: 'Wohnbereich & Koje',
        area: '6,0 × 4,5 m',
        accent: '#22d3ee',
        badge: 'Mittelschicht',
        security: 'Verstärkte Tür · Geräuschdämmung',
        assets: [
          'Koje / Schlafbereich (nur 3h Schlaf nötig dank Schlafregulator)',
          'Kompakte Pantry-Küche, Kaffeemaschine, Dusche/WC',
          'Spind mit Panzerkleidung, Panzerjacke & Wikingeraxt'
        ],
        tactics: 'Solider Mittelschicht-Standard (5.000 ¥/Monat) mit eigenem Rückzugsraum über dem Kundenbüro. Blickfenster Richtung Große Elbstraße (verspiegelt).'
      },
      og_lounge: {
        code: 'OG-02',
        name: 'Crew-Lounge & Briefing-Raum',
        area: '7,0 × 4,5 m',
        accent: '#f59e0b',
        badge: 'Team-Zentrale',
        security: 'Weißrausch-Generator (St. 4) · Abhörgeschützte Fenster',
        assets: [
          'Großer Taktik- & Holotisch für Run-Planung (Buckshot & Grip)',
          'Sitzgruppe für Treffen mit Kutter-Jan oder Snow WT',
          'Kühlschrank, Kaffee & Waffenablage'
        ],
        tactics: 'Sicherer Besprechungsraum für die Crew. Der Weißrausch-Generator blockt Richtmikrofone von der Straße oder gegenüberliegenden Hafengebäuden.'
      },
      og_rigger: {
        code: 'OG-03',
        name: 'Rigger-Kokon & Kommando-Brücke',
        area: '6,5 × 4,0 m',
        accent: '#a855f7',
        badge: 'Kommando-Stand',
        security: 'Panzerglas zur Halle (Barriere 8) · Direkte Glasfaser-Anbindung',
        assets: [
          'Ergonomischer Rigger-Sessel (Sim-Kokon) für Vulcan Liegelord',
          '3× Status-Monitore: Straßen-CCTV, Hallen-Grid & Elb-Sonar',
          'Notfall-Steuerung für alle Tore, Lichter, Rauchwand & Dachluke'
        ],
        tactics: 'Von hier aus überblickt Tim physisch die gesamte Werkstatthalle und das Nassdock – und springt per DNI verzögerungsfrei in Kameras, Drohnen oder den Bulldog.'
      },
      og_hatch: {
        code: 'OG-04',
        name: 'Dachluke & Roto-Drohnen-Plattform',
        area: '4,0 × 4,0 m',
        accent: '#10b981',
        badge: 'Luft-Start (Odin)',
        security: 'Motorisierte Doppel-Dachluke · Induktive Schnelllade-Pads',
        assets: [
          'Start- & Ladeplattform für Odin 1 & Odin 2 (MCT-Nissan Roto-Drohnen)',
          'Stahlleiter direkt auf das Flachdach / Wartungssteg',
          'Wettergeschützte Antennen- & Richtfunk-Mastanlage'
        ],
        tactics: 'Auf Knopfdruck öffnet sich die Dachluke – Odin 1 & Odin 2 sind binnen 1 Kampfrunde in der Luft, um Straße, Dach oder Hafenbecken abzusichern.'
      },
      og_void: {
        code: 'LUFTRAUM',
        name: 'Offene Hallen-Galerie & Laufkran',
        area: '16,0 × 5,5 m (Luftraum)',
        accent: '#64748b',
        badge: 'Sichtlinie EG',
        security: 'Stahlgeländer (leichte Deckung) · Deckenlaufkran',
        assets: [
          'Wartungssteg entlang der Ost- und Südseite',
          'Elektrischer Laufkran (verfahrbar zwischen Hebebühne & Moonpool)',
          'Direkte Schuss- & Sichtposition auf Rolltor, Halle & Nassdock'
        ],
        tactics: 'Vertikaler Vorteil bei einem Angriff auf die Werkstatt: Verteidiger auf der Galerie erhalten erhöhte Position und Deckung gegen Eindringlinge im EG.'
      }
    }
  };

  let state = {
    floor: 'eg',
    selectedRoom: 'eg_garage',
    showGrid: true,
    showSecurity: true,
    showEscape: true
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state = { ...state, ...parsed };
        }
      }
    } catch (e) {}
    if (!ROOMS[state.floor] || !ROOMS[state.floor][state.selectedRoom]) {
      state.floor = 'eg';
      state.selectedRoom = 'eg_garage';
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function roomAttrs(roomId, baseFill, strokeColor) {
    const isSel = state.selectedRoom === roomId;
    const fillOpacity = isSel ? '0.28' : '0.11';
    const strokeW = isSel ? '2.8' : '1.4';
    const filter = isSel ? 'url(#bp-glow)' : '';
    return `
      data-room="${roomId}"
      onclick="window.baseMapSelectRoom('${roomId}')"
      class="cursor-pointer transition-all duration-150"
      fill="${baseFill}"
      fill-opacity="${fillOpacity}"
      stroke="${strokeColor}"
      stroke-width="${strokeW}"
      ${filter ? `filter="${filter}"` : ''}
    `;
  }

  function buildEgSvg() {
    // Coordinate system:
    // Building interior: x = 90..810 (width 720 = 18m -> 40px/m), y = 90..650 (height 560 = 14m -> 40px/m)
    // Street at top: y = 20..82
    // Alley at left: x = 18..82
    // Elbe / Harbor at bottom: y = 658..740
    const gridHtml = state.showGrid ? `
      <g opacity="0.55" pointer-events="none">
        <rect x="90" y="90" width="720" height="560" fill="url(#bp-grid-40)" />
        <!-- Meter Ruler Top (0m - 18m) -->
        ${Array.from({ length: 19 }, (_, i) => {
          const x = 90 + i * 40;
          return `
            <line x1="${x}" y1="84" x2="${x}" y2="90" stroke="#38bdf8" stroke-width="${i % 2 === 0 ? 1.3 : 0.7}" />
            ${i % 2 === 0 ? `<text x="${x}" y="78" text-anchor="middle" fill="#64748b" font-size="8.5" font-family="monospace">${i}m</text>` : ''}
          `;
        }).join('')}
        <!-- Meter Ruler Right (0m - 14m) -->
        ${Array.from({ length: 15 }, (_, i) => {
          const y = 90 + i * 40;
          return `
            <line x1="810" y1="${y}" x2="816" y2="${y}" stroke="#38bdf8" stroke-width="${i % 2 === 0 ? 1.3 : 0.7}" />
            ${i % 2 === 0 ? `<text x="822" y="${y + 3}" fill="#64748b" font-size="9" font-family="monospace">${i}m</text>` : ''}
          `;
        }).join('')}
      </g>
    ` : '';

    const securityHtml = state.showSecurity ? `
      <g pointer-events="none">
        <!-- Camera 1: Street Entrance -->
        <path d="M 102 96 L 165 40 L 245 65 Z" fill="#f43f5e" fill-opacity="0.16" stroke="#fb7185" stroke-width="0.9" stroke-dasharray="3 3" />
        <circle cx="102" cy="96" r="5" fill="#f43f5e" stroke="#fff" stroke-width="1" />
        <text x="112" y="100" fill="#fda4af" font-size="8.5" font-family="monospace" font-weight="bold">CAM-01</text>

        <!-- Camera 2: Roll-Up Gate -->
        <path d="M 796 98 L 710 40 L 580 40 Z" fill="#f43f5e" fill-opacity="0.14" stroke="#fb7185" stroke-width="0.9" stroke-dasharray="3 3" />
        <circle cx="796" cy="98" r="5" fill="#f43f5e" stroke="#fff" stroke-width="1" />
        <text x="746" y="102" fill="#fda4af" font-size="8.5" font-family="monospace" font-weight="bold">CAM-02</text>

        <!-- Camera 3: Alley Side Door -->
        <path d="M 88 372 L 25 325 L 25 425 Z" fill="#f43f5e" fill-opacity="0.16" stroke="#fb7185" stroke-width="0.9" stroke-dasharray="3 3" />
        <circle cx="88" cy="372" r="5" fill="#f43f5e" stroke="#fff" stroke-width="1" />

        <!-- Maglocks -->
        <rect x="304" y="302" width="14" height="14" rx="2" fill="#be123c" stroke="#fda4af" stroke-width="1" />
        <text x="311" y="312" text-anchor="middle" fill="#fff" font-size="8" font-family="monospace" font-weight="bold">M5</text>

        <rect x="83" y="384" width="14" height="14" rx="2" fill="#be123c" stroke="#fda4af" stroke-width="1" />
        <text x="90" y="394" text-anchor="middle" fill="#fff" font-size="8" font-family="monospace" font-weight="bold">M4</text>

        <!-- Harbor Passive Sonar Cone -->
        <path d="M 480 652 L 385 730 L 575 730 Z" fill="#14b8a6" fill-opacity="0.14" stroke="#2dd4bf" stroke-width="1" stroke-dasharray="4 3" />
        <circle cx="480" cy="652" r="5" fill="#14b8a6" stroke="#fff" stroke-width="1" />
        <text x="480" y="720" text-anchor="middle" fill="#5eead4" font-size="8.5" font-family="monospace" font-weight="bold">SONAR (ELBE)</text>
      </g>
    ` : '';

    const escapeHtml = state.showEscape ? `
      <g pointer-events="none">
        <!-- Escape 1: Street (Bulldog) -->
        <path d="M 480 125 L 480 58" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="7 4" marker-end="url(#arrow-amber)" />
        <rect x="415" y="38" width="130" height="16" rx="3" fill="#451a03" stroke="#f59e0b" stroke-width="1" />
        <text x="480" y="49" text-anchor="middle" fill="#fcd34d" font-size="8.5" font-family="monospace" font-weight="bold">FLUCHT 1: STRASSE</text>

        <!-- Escape 2: Alley (Foot / Mirage via South Corridor below Secret Depot) -->
        <path d="M 345 362 L 325 362 L 325 404 L 38 404" fill="none" stroke="#c084fc" stroke-width="2.4" stroke-dasharray="7 4" marker-end="url(#arrow-purple)" />
        <rect x="16" y="418" width="68" height="24" rx="3" fill="#3b0764" stroke="#c084fc" stroke-width="1" />
        <text x="50" y="428" text-anchor="middle" fill="#e9d5ff" font-size="8" font-family="monospace" font-weight="bold">FLUCHT 2</text>
        <text x="50" y="438" text-anchor="middle" fill="#e9d5ff" font-size="7.5" font-family="monospace">GASSE</text>

        <!-- Escape 3: Water (Otter) -->
        <path d="M 300 622 L 300 722" stroke="#22d3ee" stroke-width="2.4" stroke-dasharray="7 4" marker-end="url(#arrow-cyan)" />
        <rect x="225" y="692" width="150" height="16" rx="3" fill="#083344" stroke="#22d3ee" stroke-width="1" />
        <text x="300" y="703" text-anchor="middle" fill="#67e8f9" font-size="8.5" font-family="monospace" font-weight="bold">FLUCHT 3: ELBE (OTTER)</text>

        <!-- Escape 4: Underwater (Lamprey) -->
        <path d="M 675 612 L 675 726" stroke="#10b981" stroke-width="2.6" stroke-dasharray="4 4" marker-end="url(#arrow-emerald)" />
        <rect x="595" y="692" width="160" height="16" rx="3" fill="#022c22" stroke="#10b981" stroke-width="1" />
        <text x="675" y="703" text-anchor="middle" fill="#6ee7b7" font-size="8.5" font-family="monospace" font-weight="bold">FLUCHT 4: UNTERWASSER</text>
      </g>
    ` : '';

    return `
      <svg id="base-blueprint-svg" viewBox="0 0 920 760" class="w-full h-auto rounded-xl border border-cyan-500/40 bg-[#050a14] shadow-[0_0_25px_rgba(0,240,255,0.12)] select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="bp-grid-10" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#0f253f" stroke-width="0.5" />
          </pattern>
          <pattern id="bp-grid-40" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="url(#bp-grid-10)" />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#163c61" stroke-width="1" />
          </pattern>
          <pattern id="bp-water" width="24" height="12" patternUnits="userSpaceOnUse">
            <path d="M 0 6 Q 6 2 12 6 T 24 6" fill="none" stroke="#0891b2" stroke-width="0.9" opacity="0.45" />
          </pattern>
          <pattern id="bp-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#f43f5e" stroke-width="1.2" opacity="0.35" />
          </pattern>
          <filter id="bp-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker id="arrow-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
          <marker id="arrow-purple" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#c084fc" />
          </marker>
          <marker id="arrow-cyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee" />
          </marker>
          <marker id="arrow-emerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
        </defs>

        <!-- Background Context -->
        <rect x="0" y="0" width="920" height="760" fill="#050a14" />

        <!-- Street (North) -->
        <rect x="0" y="10" width="920" height="62" fill="#0d1526" />
        <line x1="0" y1="41" x2="920" y2="41" stroke="#334155" stroke-width="1.5" stroke-dasharray="18 14" />
        <text x="150" y="30" fill="#64748b" font-size="11" font-family="monospace" font-weight="bold" letter-spacing="2">GROSSE ELBSTRASSE // ALTONA-HOLZHAFEN</text>

        <!-- Side Alley (West) -->
        <rect x="12" y="72" width="70" height="585" fill="#09101f" />
        <text x="46" y="210" fill="#475569" font-size="10" font-family="monospace" font-weight="bold" transform="rotate(-90 46 210)" letter-spacing="2">HAFENGASSE (WEST)</text>

        <!-- Elbe / Harbor Basin (South) -->
        <rect x="0" y="655" width="920" height="105" fill="#061f33" />
        <rect x="0" y="655" width="920" height="105" fill="url(#bp-water)" />
        <line x1="0" y1="655" x2="920" y2="655" stroke="#0ea5e9" stroke-width="2" />
        <text x="115" y="748" fill="#38bdf8" font-size="10.5" font-family="monospace" font-weight="bold" letter-spacing="2" opacity="0.85">ELBE / ALTONAER HAFENBECKEN (FLUTBEREICH)</text>

        <!-- Building Outer Footprint Shadow -->
        <rect x="90" y="90" width="720" height="560" fill="#081326" />
        ${gridHtml}

        <!-- ===================== CLICKABLE ZONES (EG) ===================== -->

        <!-- EG-01: Tarn-Empfang & Kundenbüro (x: 90..310, y: 90..250) -->
        <rect x="90" y="90" width="220" height="160" ${roomAttrs('eg_office', '#06b6d4', '#22d3ee')} />
        <!-- Counter schematic -->
        <path d="M 115 170 L 235 170 L 235 215" fill="none" stroke="#22d3ee" stroke-width="1.6" opacity="0.7" pointer-events="none" />
        <rect x="120" y="112" width="60" height="22" fill="none" stroke="#22d3ee" stroke-width="1" opacity="0.5" pointer-events="none" />
        <text x="200" y="138" text-anchor="middle" fill="#67e8f9" font-size="11" font-family="monospace" font-weight="bold" pointer-events="none">EG-01 · TARN-EMPFANG</text>
        <text x="200" y="153" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace" pointer-events="none">Kundenbüro &amp; Tresen</text>

        <!-- EG-02: Haupt-Werkstatthalle & GMC Bulldog (x: 310..810, y: 90..310) -->
        <rect x="310" y="90" width="500" height="220" ${roomAttrs('eg_garage', '#f59e0b', '#f59e0b')} />
        <!-- GMC Bulldog Step-Van silhouette -->
        <g pointer-events="none" opacity="0.9">
          <rect x="425" y="125" width="110" height="158" rx="10" fill="#1e293b" stroke="#fbbf24" stroke-width="2" />
          <rect x="435" y="135" width="90" height="28" rx="4" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2" />
          <line x1="435" y1="255" x2="525" y2="255" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 3" />
          <text x="480" y="198" text-anchor="middle" fill="#fde68a" font-size="10.5" font-family="monospace" font-weight="bold">GMC BULLDOG</text>
          <text x="480" y="212" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-family="monospace">STEP-VAN (PANZ 12)</text>
        </g>
        <!-- Hydraulic Lift / Repair Bay -->
        <g pointer-events="none" opacity="0.85">
          <rect x="610" y="135" width="135" height="145" rx="4" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="6 4" />
          <line x1="635" y1="150" x2="635" y2="265" stroke="#f59e0b" stroke-width="3" opacity="0.6" />
          <line x1="720" y1="150" x2="720" y2="265" stroke="#f59e0b" stroke-width="3" opacity="0.6" />
          <text x="678" y="202" text-anchor="middle" fill="#fcd34d" font-size="10" font-family="monospace" font-weight="bold">HEBEBÜHNE</text>
          <text x="678" y="216" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-family="monospace">&amp; KFZ-WERKSTATT</text>
        </g>
        <text x="560" y="110" text-anchor="middle" fill="#fde68a" font-size="11" font-family="monospace" font-weight="bold" pointer-events="none">EG-02 · HAUPT-WERKSTATTHALLE</text>

        <!-- EG-03: Treppenhaus & Seiteneingang + Fluchtgang (x: 90..190, y: 250..430 + passage x: 190..310, y: 382..430) -->
        <path d="M 90 250 L 190 250 L 190 382 L 310 382 L 310 430 L 90 430 Z" ${roomAttrs('eg_stairs', '#a855f7', '#c084fc')} />
        <!-- Stair steps -->
        <g pointer-events="none" opacity="0.75">
          ${Array.from({ length: 7 }, (_, i) => `<line x1="104" y1="${265 + i * 11}" x2="176" y2="${265 + i * 11}" stroke="#c084fc" stroke-width="1.2" />`).join('')}
          <text x="140" y="362" text-anchor="middle" fill="#e9d5ff" font-size="9.5" font-family="monospace" font-weight="bold">EG-03</text>
          <text x="140" y="375" text-anchor="middle" fill="#c084fc" font-size="8" font-family="monospace">TREPPE</text>
          <text x="242" y="422" text-anchor="middle" fill="#d8b4fe" font-size="8" font-family="monospace">DURCHGANG / SEITENTÜR</text>
        </g>

        <!-- EG-04: Verstecktes Waffen- & Munitionsdepot (x: 190..310, y: 250..382) -->
        <rect x="190" y="250" width="120" height="132" fill="url(#bp-hatch)" pointer-events="none" />
        <rect x="190" y="250" width="120" height="132" ${roomAttrs('eg_depot', '#f43f5e', '#fb7185')} />
        <g pointer-events="none">
          <rect x="204" y="262" width="92" height="26" rx="2" fill="none" stroke="#fb7185" stroke-width="1.1" stroke-dasharray="3 2" />
          <text x="250" y="278" text-anchor="middle" fill="#fda4af" font-size="8" font-family="monospace">TRAUMA-LIEGE</text>
          <text x="250" y="314" text-anchor="middle" fill="#fda4af" font-size="10.5" font-family="monospace" font-weight="bold">EG-04</text>
          <text x="250" y="328" text-anchor="middle" fill="#fecdd3" font-size="9.5" font-family="monospace" font-weight="bold">GEHEIM-DEPOT</text>
          <text x="250" y="344" text-anchor="middle" fill="#94a3b8" font-size="8.2" font-family="monospace">Waffen · Muni</text>
          <text x="250" y="356" text-anchor="middle" fill="#94a3b8" font-size="8.2" font-family="monospace">Narcoject · Med</text>
        </g>

        <!-- EG-05: Schnellstart-Bay Mirage & Fenris (x: 310..630, y: 310..430) -->
        <rect x="310" y="310" width="320" height="120" ${roomAttrs('eg_fastbay', '#38bdf8', '#38bdf8')} />
        <g pointer-events="none">
          <!-- Suzuki Mirage -->
          <rect x="345" y="346" width="86" height="30" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8" />
          <text x="388" y="365" text-anchor="middle" fill="#bae6fd" font-size="9" font-family="monospace" font-weight="bold">MIRAGE</text>
          <!-- Fenris 1 & 2 -->
          <rect x="470" y="344" width="60" height="34" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
          <text x="500" y="364" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">FENRIS 1</text>
          <rect x="545" y="344" width="60" height="34" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
          <text x="575" y="364" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">FENRIS 2</text>
          <text x="470" y="328" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-family="monospace" font-weight="bold">EG-05 · SCHNELLSTART-BAY &amp; FENRIS-DOCK</text>
        </g>

        <!-- EG-06: Drohnen-Werkbank & Elektronik-Lab (x: 630..810, y: 310..430) -->
        <rect x="630" y="310" width="180" height="120" ${roomAttrs('eg_dronebay', '#10b981', '#34d399')} />
        <g pointer-events="none">
          <rect x="752" y="326" width="44" height="88" fill="none" stroke="#34d399" stroke-width="1.2" />
          <text x="774" y="373" text-anchor="middle" fill="#6ee7b7" font-size="7.5" font-family="monospace" transform="rotate(-90 774 373)">WERKBANK</text>
          <text x="692" y="352" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-family="monospace" font-weight="bold">EG-06</text>
          <text x="692" y="368" text-anchor="middle" fill="#a7f3d0" font-size="9.5" font-family="monospace" font-weight="bold">DROHNEN-BAY</text>
          <text x="692" y="384" text-anchor="middle" fill="#94a3b8" font-size="8" font-family="monospace">Hornet · Eye</text>
          <text x="692" y="396" text-anchor="middle" fill="#94a3b8" font-size="8" font-family="monospace">Kanmushi · Teile</text>
        </g>

        <!-- Quay Wall / Spundwand Divider (y = 430..450) -->
        <rect x="90" y="430" width="720" height="20" fill="#1e293b" stroke="#475569" stroke-width="1.2" pointer-events="none" />
        <text x="450" y="443" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace" font-weight="bold" letter-spacing="2" pointer-events="none">KAIMAUER / SPUNDWAND &amp; DECKENLAUFKRAN-SCHIENE</text>

        <!-- EG-07: Überdachtes Nassdock (x: 90..520, y: 450..650) -->
        <rect x="90" y="450" width="430" height="200" fill="#062238" pointer-events="none" />
        <rect x="90" y="450" width="430" height="200" fill="url(#bp-water)" pointer-events="none" />
        <rect x="90" y="450" width="430" height="200" ${roomAttrs('eg_wetdock', '#06b6d4', '#22d3ee')} />
        <!-- Wooden Catwalk -->
        <rect x="96" y="456" width="46" height="184" fill="#1e293b" stroke="#38bdf8" stroke-width="1" opacity="0.85" pointer-events="none" />
        <text x="119" y="550" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-family="monospace" transform="rotate(-90 119 550)" pointer-events="none">BOOTSSTEG</text>
        <!-- Samuvani-Criscraft Otter Boat Silhouette -->
        <g pointer-events="none">
          <path d="M 245 495 L 355 495 L 365 560 L 300 622 L 235 560 Z" fill="#0f172a" stroke="#22d3ee" stroke-width="2" />
          <rect x="266" y="514" width="68" height="38" rx="4" fill="#083344" stroke="#67e8f9" stroke-width="1.1" />
          <text x="300" y="536" text-anchor="middle" fill="#cffafe" font-size="9.5" font-family="monospace" font-weight="bold">OTTER</text>
          <text x="300" y="575" text-anchor="middle" fill="#67e8f9" font-size="8.5" font-family="monospace">5m MOTORBOOT</text>
          <text x="315" y="472" text-anchor="middle" fill="#67e8f9" font-size="11" font-family="monospace" font-weight="bold">EG-07 · ÜBERDACHTES NASSDOCK</text>
        </g>

        <!-- EG-08: Moonpool / U-Boot-Schacht (x: 520..810, y: 450..650) -->
        <rect x="520" y="450" width="290" height="200" fill="#04262b" pointer-events="none" />
        <rect x="520" y="450" width="290" height="200" fill="url(#bp-water)" pointer-events="none" />
        <rect x="520" y="450" width="290" height="200" ${roomAttrs('eg_moonpool', '#14b8a6', '#2dd4bf')} />
        <!-- Moonpool recessed shaft + Proteus Lamprey -->
        <g pointer-events="none">
          <rect x="560" y="485" width="215" height="142" rx="12" fill="#02171c" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="6 4" />
          <ellipse cx="675" cy="556" rx="44" ry="56" fill="#0f172a" stroke="#5eead4" stroke-width="2" />
          <circle cx="675" cy="532" r="14" fill="#042f2e" stroke="#5eead4" stroke-width="1.2" />
          <text x="675" y="566" text-anchor="middle" fill="#99f6e4" font-size="9.5" font-family="monospace" font-weight="bold">LAMPREY</text>
          <text x="675" y="579" text-anchor="middle" fill="#2dd4bf" font-size="8" font-family="monospace">MINI-U-BOOT</text>
          <text x="665" y="472" text-anchor="middle" fill="#5eead4" font-size="10.5" font-family="monospace" font-weight="bold">EG-08 · MOONPOOL-SCHACHT</text>
        </g>

        <!-- Outer Structural Walls & Gates -->
        <rect x="90" y="90" width="720" height="560" fill="none" stroke="#e2e8f0" stroke-width="3" pointer-events="none" />
        <!-- Street Office Door -->
        <line x1="175" y1="90" x2="215" y2="90" stroke="#22d3ee" stroke-width="5" pointer-events="none" />
        <!-- Main 4m Roll-Up Gate -->
        <line x1="400" y1="90" x2="560" y2="90" stroke="#f59e0b" stroke-width="6" pointer-events="none" />
        <rect x="438" y="81" width="84" height="14" rx="2" fill="#081326" pointer-events="none" />
        <text x="480" y="91" text-anchor="middle" fill="#fcd34d" font-size="8.5" font-family="monospace" font-weight="bold" pointer-events="none">ROLLTOR (4m)</text>
        <!-- Alley Door -->
        <line x1="90" y1="382" x2="90" y2="424" stroke="#c084fc" stroke-width="5" pointer-events="none" />
        <!-- Sea Gate (Otter) -->
        <line x1="210" y1="650" x2="390" y2="650" stroke="#22d3ee" stroke-width="6" pointer-events="none" />
        <text x="300" y="667" text-anchor="middle" fill="#67e8f9" font-size="9" font-family="monospace" font-weight="bold" pointer-events="none">WASSERTOR (ELBE)</text>
        <!-- Underwater Grate (Lamprey) -->
        <line x1="600" y1="650" x2="750" y2="650" stroke="#10b981" stroke-width="6" stroke-dasharray="10 4" pointer-events="none" />
        <text x="675" y="667" text-anchor="middle" fill="#6ee7b7" font-size="9" font-family="monospace" font-weight="bold" pointer-events="none">UNTERWASSER-GITTERTOR</text>

        <!-- Overhead Gantry Crane Beam (dashed) -->
        <line x1="330" y1="100" x2="330" y2="640" stroke="#64748b" stroke-width="1" stroke-dasharray="4 6" pointer-events="none" />
        <line x1="785" y1="100" x2="785" y2="640" stroke="#64748b" stroke-width="1" stroke-dasharray="4 6" pointer-events="none" />

        ${securityHtml}
        ${escapeHtml}

        <!-- Compass Rose & Scale Bar -->
        <g transform="translate(868, 128)" pointer-events="none">
          <circle cx="0" cy="0" r="22" fill="#0b1222" stroke="#38bdf8" stroke-width="1.2" />
          <path d="M 0 -17 L 5 0 L 0 -4 L -5 0 Z" fill="#22d3ee" />
          <path d="M 0 17 L 5 0 L 0 4 L -5 0 Z" fill="#475569" />
          <text x="0" y="-26" text-anchor="middle" fill="#67e8f9" font-size="10" font-family="monospace" font-weight="bold">N</text>
        </g>
        <g transform="translate(840, 610)" pointer-events="none">
          <line x1="0" y1="0" x2="40" y2="0" stroke="#38bdf8" stroke-width="2" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="#38bdf8" stroke-width="1.5" />
          <line x1="40" y1="-4" x2="40" y2="4" stroke="#38bdf8" stroke-width="1.5" />
          <text x="20" y="-8" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">1m</text>
          <text x="20" y="16" text-anchor="middle" fill="#64748b" font-size="8" font-family="monospace">EG · 18×14m</text>
        </g>
      </svg>
    `;
  }

  function buildOgSvg() {
    const gridHtml = state.showGrid ? `
      <g opacity="0.55" pointer-events="none">
        <rect x="90" y="90" width="720" height="560" fill="url(#bp-grid-40)" />
        ${Array.from({ length: 19 }, (_, i) => {
          const x = 90 + i * 40;
          return `
            <line x1="${x}" y1="84" x2="${x}" y2="90" stroke="#38bdf8" stroke-width="${i % 2 === 0 ? 1.3 : 0.7}" />
            ${i % 2 === 0 ? `<text x="${x}" y="80" text-anchor="middle" fill="#64748b" font-size="9" font-family="monospace">${i}m</text>` : ''}
          `;
        }).join('')}
        ${Array.from({ length: 15 }, (_, i) => {
          const y = 90 + i * 40;
          return `
            <line x1="810" y1="${y}" x2="816" y2="${y}" stroke="#38bdf8" stroke-width="${i % 2 === 0 ? 1.3 : 0.7}" />
            ${i % 2 === 0 ? `<text x="822" y="${y + 3}" fill="#64748b" font-size="9" font-family="monospace">${i}m</text>` : ''}
          `;
        }).join('')}
      </g>
    ` : '';

    const securityHtml = state.showSecurity ? `
      <g pointer-events="none">
        <!-- Observation sightline from Rigger-Kokon into Hall -->
        <path d="M 410 430 L 210 630 L 610 630 Z" fill="#a855f7" fill-opacity="0.14" stroke="#c084fc" stroke-width="1" stroke-dasharray="4 4" />
        <text x="410" y="608" text-anchor="middle" fill="#d8b4fe" font-size="9" font-family="monospace" font-weight="bold">SICHTFELD RIGGER-KOKON (PANZERGLAS)</text>

        <!-- White noise generator in Lounge -->
        <circle cx="515" cy="180" r="36" fill="none" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3 4" opacity="0.7" />
        <circle cx="515" cy="180" r="62" fill="none" stroke="#f59e0b" stroke-width="0.9" stroke-dasharray="3 5" opacity="0.45" />
        <text x="515" y="132" text-anchor="middle" fill="#fcd34d" font-size="8.5" font-family="monospace">WEISSRAUSCH ST. 4</text>
      </g>
    ` : '';

    const escapeHtml = state.showEscape ? `
      <g pointer-events="none">
        <!-- Air Launch Vector for Odin 1 & 2 -->
        <circle cx="720" cy="188" r="42" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.8" />
        <circle cx="720" cy="318" r="42" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.8" />
        <path d="M 720 146 L 720 58" stroke="#10b981" stroke-width="2.4" stroke-dasharray="7 4" marker-end="url(#arrow-emerald-og)" />
        <rect x="635" y="38" width="170" height="16" rx="3" fill="#022c22" stroke="#10b981" stroke-width="1" />
        <text x="720" y="49" text-anchor="middle" fill="#6ee7b7" font-size="8.5" font-family="monospace" font-weight="bold">LUFT-START: ODIN 1 &amp; 2 (1 KR)</text>
      </g>
    ` : '';

    return `
      <svg id="base-blueprint-svg" viewBox="0 0 920 760" class="w-full h-auto rounded-xl border border-purple-500/40 bg-[#050a14] shadow-[0_0_25px_rgba(168,85,247,0.12)] select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="bp-grid-10" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#0f253f" stroke-width="0.5" />
          </pattern>
          <pattern id="bp-grid-40" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="url(#bp-grid-10)" />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#163c61" stroke-width="1" />
          </pattern>
          <filter id="bp-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker id="arrow-emerald-og" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
        </defs>

        <rect x="0" y="0" width="920" height="760" fill="#050a14" />

        <!-- Top & Bottom Context -->
        <rect x="0" y="10" width="920" height="62" fill="#0d1526" />
        <text x="150" y="32" fill="#64748b" font-size="11" font-family="monospace" font-weight="bold" letter-spacing="2">STRASSENSEITE (NORDEN) // OBERGESCHOSS &amp; GALERIE</text>
        <rect x="0" y="655" width="920" height="105" fill="#061f33" opacity="0.6" />
        <text x="115" y="715" fill="#38bdf8" font-size="11" font-family="monospace" font-weight="bold" letter-spacing="2" opacity="0.7">BLICKRICHTUNG ELBE / HAFENBECKEN</text>

        <rect x="90" y="90" width="720" height="560" fill="#081326" />
        ${gridHtml}

        <!-- OG-01: Wohnbereich & Koje (x: 90..350, y: 90..270) -->
        <rect x="90" y="90" width="260" height="180" ${roomAttrs('og_living', '#06b6d4', '#22d3ee')} />
        <g pointer-events="none">
          <rect x="108" y="110" width="78" height="44" rx="4" fill="#0f172a" stroke="#22d3ee" stroke-width="1.3" />
          <text x="147" y="136" text-anchor="middle" fill="#67e8f9" font-size="8.5" font-family="monospace">KOJE</text>
          <rect x="268" y="108" width="66" height="56" rx="3" fill="#0f172a" stroke="#22d3ee" stroke-width="1.1" />
          <text x="301" y="140" text-anchor="middle" fill="#67e8f9" font-size="8" font-family="monospace">BAD / WC</text>
          <text x="220" y="205" text-anchor="middle" fill="#67e8f9" font-size="11" font-family="monospace" font-weight="bold">OG-01 · WOHNBEREICH</text>
          <text x="220" y="222" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">Koje · Pantry · Ausrüstungs-Spind</text>
        </g>

        <!-- OG-02: Crew-Lounge & Briefing (x: 350..630, y: 90..270) -->
        <rect x="350" y="90" width="280" height="180" ${roomAttrs('og_lounge', '#f59e0b', '#f59e0b')} />
        <g pointer-events="none">
          <rect x="440" y="150" width="150" height="62" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.6" />
          <text x="515" y="185" text-anchor="middle" fill="#fde68a" font-size="9.5" font-family="monospace" font-weight="bold">HOLO-BRIEFING-TISCH</text>
          <text x="490" y="114" text-anchor="middle" fill="#fde68a" font-size="11" font-family="monospace" font-weight="bold">OG-02 · CREW-LOUNGE</text>
          <text x="490" y="246" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">Buckshot · Grip · Kutter-Jan · Snow WT</text>
        </g>

        <!-- Stairs Landing (West, x: 90..190, y: 270..430) -->
        <rect x="90" y="270" width="100" height="160" fill="#1e1b4b" fill-opacity="0.35" stroke="#818cf8" stroke-width="1.2" pointer-events="none" />
        ${Array.from({ length: 7 }, (_, i) => `<line x1="104" y1="${285 + i * 12}" x2="176" y2="${285 + i * 12}" stroke="#818cf8" stroke-width="1.2" opacity="0.7" pointer-events="none" />`).join('')}
        <text x="140" y="395" text-anchor="middle" fill="#c7d2fe" font-size="9" font-family="monospace" font-weight="bold" pointer-events="none">TREPPE (EG)</text>

        <!-- OG-03: Rigger-Kokon & Kommando-Brücke (x: 190..630, y: 270..430) -->
        <rect x="190" y="270" width="440" height="160" ${roomAttrs('og_rigger', '#a855f7', '#c084fc')} />
        <g pointer-events="none">
          <!-- Sim-Rig Chair + Curved Console -->
          <path d="M 350 385 Q 410 340 470 385" fill="none" stroke="#c084fc" stroke-width="3" />
          <circle cx="410" cy="342" r="22" fill="#0f172a" stroke="#e9d5ff" stroke-width="1.8" />
          <text x="410" y="345" text-anchor="middle" fill="#e9d5ff" font-size="8" font-family="monospace" font-weight="bold">KOKON</text>
          <!-- Panoramic Armored Glass Window -->
          <line x1="215" y1="430" x2="605" y2="430" stroke="#38bdf8" stroke-width="5" />
          <text x="410" y="295" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-family="monospace" font-weight="bold">OG-03 · RIGGER-KOKON &amp; KOMMANDO-BRÜCKE</text>
          <text x="410" y="416" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-family="monospace">PANZERGLAS-FRONT (ÜBERBLICK HALLE &amp; NASSDOCK)</text>
        </g>

        <!-- OG-04: Dachluke & Roto-Drohnen-Plattform (x: 630..810, y: 90..430) -->
        <rect x="630" y="90" width="180" height="340" ${roomAttrs('og_hatch', '#10b981', '#34d399')} />
        <g pointer-events="none">
          <rect x="655" y="135" width="130" height="105" rx="8" fill="#06281e" stroke="#34d399" stroke-width="1.5" stroke-dasharray="5 3" />
          <circle cx="720" cy="188" r="30" fill="#0f172a" stroke="#6ee7b7" stroke-width="1.8" />
          <text x="720" y="191" text-anchor="middle" fill="#a7f3d0" font-size="9.5" font-family="monospace" font-weight="bold">ODIN 1</text>

          <rect x="655" y="265" width="130" height="105" rx="8" fill="#06281e" stroke="#34d399" stroke-width="1.5" stroke-dasharray="5 3" />
          <circle cx="720" cy="318" r="30" fill="#0f172a" stroke="#6ee7b7" stroke-width="1.8" />
          <text x="720" y="321" text-anchor="middle" fill="#a7f3d0" font-size="9.5" font-family="monospace" font-weight="bold">ODIN 2</text>

          <text x="720" y="114" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-family="monospace" font-weight="bold">OG-04 · DACHLUKE</text>
          <text x="720" y="400" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-family="monospace">Lade- &amp; Start-Pads</text>
          <text x="720" y="413" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-family="monospace">(Motorisierte Luke)</text>
        </g>

        <!-- Luftraum über Halle / Nassdock (x: 90..810, y: 430..650) -->
        <rect x="90" y="430" width="720" height="220" ${roomAttrs('og_void', '#334155', '#64748b')} />
        <g pointer-events="none" opacity="0.65">
          <line x1="90" y1="430" x2="810" y2="650" stroke="#475569" stroke-width="1" stroke-dasharray="6 6" />
          <line x1="810" y1="430" x2="90" y2="650" stroke="#475569" stroke-width="1" stroke-dasharray="6 6" />
          <!-- Overhead Crane Bridge -->
          <rect x="95" y="518" width="710" height="24" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4" />
          <rect x="415" y="514" width="66" height="32" rx="3" fill="#0f172a" stroke="#f59e0b" stroke-width="1.6" />
          <text x="448" y="534" text-anchor="middle" fill="#fcd34d" font-size="9" font-family="monospace" font-weight="bold">LAUFKRAN</text>
          <text x="450" y="482" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="monospace" font-weight="bold">LUFTRAUM ÜBER NASSDOCK &amp; MOONPOOL (EG)</text>
        </g>

        <!-- Outer Building Wall -->
        <rect x="90" y="90" width="720" height="560" fill="none" stroke="#e2e8f0" stroke-width="3" pointer-events="none" />

        ${securityHtml}
        ${escapeHtml}

        <!-- Compass Rose & Scale -->
        <g transform="translate(868, 128)" pointer-events="none">
          <circle cx="0" cy="0" r="22" fill="#0b1222" stroke="#c084fc" stroke-width="1.2" />
          <path d="M 0 -17 L 5 0 L 0 -4 L -5 0 Z" fill="#c084fc" />
          <path d="M 0 17 L 5 0 L 0 4 L -5 0 Z" fill="#475569" />
          <text x="0" y="-26" text-anchor="middle" fill="#e9d5ff" font-size="10" font-family="monospace" font-weight="bold">N</text>
        </g>
        <g transform="translate(840, 610)" pointer-events="none">
          <line x1="0" y1="0" x2="40" y2="0" stroke="#c084fc" stroke-width="2" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="#c084fc" stroke-width="1.5" />
          <line x1="40" y1="-4" x2="40" y2="4" stroke="#c084fc" stroke-width="1.5" />
          <text x="20" y="-8" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">1m</text>
          <text x="20" y="16" text-anchor="middle" fill="#64748b" font-size="8" font-family="monospace">OG · GALERIE</text>
        </g>
      </svg>
    `;
  }

  function renderBaseMap() {
    const container = document.getElementById('view-base-map');
    if (!container) return;

    const floorRooms = ROOMS[state.floor] || ROOMS.eg;
    const room = floorRooms[state.selectedRoom] || Object.values(floorRooms)[0];
    const svgHtml = state.floor === 'og' ? buildOgSvg() : buildEgSvg();

    const roomPills = Object.entries(floorRooms).map(([id, r]) => {
      const active = id === state.selectedRoom;
      return `
        <button type="button" onclick="window.baseMapSelectRoom('${id}')"
          class="px-2.5 py-1.5 rounded-lg border text-left font-mono-sr text-[11px] transition flex items-center gap-1.5 ${
            active
              ? 'bg-cyan-950/80 border-cyan-400 text-white font-bold shadow-[0_0_10px_rgba(0,240,255,0.25)]'
              : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
          }">
          <span class="w-2 h-2 rounded-full flex-shrink-0" style="background:${r.accent}"></span>
          <span class="truncate">${r.code} · ${r.name.split('(')[0].trim()}</span>
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <!-- Header Banner -->
      <div class="bg-[#111726]/95 border border-cyan-500/50 rounded-xl p-5 shadow-[0_0_20px_rgba(0,240,255,0.12)] space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></span>
              <h2 class="text-2xl font-bold text-white uppercase tracking-wider font-mono-sr">
                TIM'S RIG SERVICES // BASIS-BLUEPRINT
              </h2>
              <span class="px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/50 text-amber-300 text-[10px] font-mono-sr font-bold">ENTWURF · ALTONA / HAFEN</span>
            </div>
            <p class="text-xs font-mono-sr text-cyan-300/90 mt-1">
              Große Elbstraße · Holzhafen / Fischereihafen · 18 m × 14 m · Mittelschicht-Werftbasis (5.000 ¥/Monat) · Klicke auf einen Bereich für Taktik- &amp; SR6-Details
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 font-mono-sr text-xs">
            <button type="button" onclick="window.baseMapSetFloor('eg')"
              class="px-3.5 py-2 rounded-lg border font-bold transition ${
                state.floor === 'eg'
                  ? 'border-cyan-400 bg-cyan-950/90 text-cyan-200 shadow-[0_0_12px_rgba(0,240,255,0.3)]'
                  : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
              }">
              🏭 EG · Werkstatt &amp; Nassdock
            </button>
            <button type="button" onclick="window.baseMapSetFloor('og')"
              class="px-3.5 py-2 rounded-lg border font-bold transition ${
                state.floor === 'og'
                  ? 'border-purple-400 bg-purple-950/90 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                  : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
              }">
              🛰️ OG · Galerie &amp; Rigger-Kokon
            </button>
            <button type="button" onclick="window.baseMapExportSvg()"
              class="px-3 py-2 rounded-lg border border-emerald-500/50 bg-slate-900 hover:bg-emerald-950/70 text-emerald-300 font-bold transition"
              title="Aktuelle Ebene als SVG-Blueprint herunterladen">
              💾 SVG
            </button>
          </div>
        </div>

        <!-- Layer Toggles -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 font-mono-sr text-xs">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="window.baseMapToggle('showGrid')"
              class="px-3 py-1.5 rounded-lg border transition ${state.showGrid ? 'border-cyan-500/60 bg-cyan-950/60 text-cyan-200 font-bold' : 'border-slate-700 bg-slate-900 text-slate-400'}">
              📐 1m-Raster
            </button>
            <button type="button" onclick="window.baseMapToggle('showSecurity')"
              class="px-3 py-1.5 rounded-lg border transition ${state.showSecurity ? 'border-rose-500/60 bg-rose-950/60 text-rose-200 font-bold' : 'border-slate-700 bg-slate-900 text-slate-400'}">
              📡 Sensoren &amp; Kameras
            </button>
            <button type="button" onclick="window.baseMapToggle('showEscape')"
              class="px-3 py-1.5 rounded-lg border transition ${state.showEscape ? 'border-amber-500/60 bg-amber-950/60 text-amber-200 font-bold' : 'border-slate-700 bg-slate-900 text-slate-400'}">
              🚪 Fluchtvektoren
            </button>
          </div>
          <div class="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
            <span>🚐 <strong class="text-white">4</strong> Fahrzeuge</span>
            <span>🛸 <strong class="text-white">10</strong> Drohnen</span>
            <span>🚪 <strong class="text-white">4</strong> Fluchtwege</span>
          </div>
        </div>
      </div>

      <!-- Main Blueprint + Inspector Grid -->
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <!-- SVG Blueprint Canvas -->
        <div class="xl:col-span-8 space-y-3">
          ${svgHtml}
          <!-- Quick Room Selector Pills (helpful on Mobile / Touch) -->
          <div class="bg-[#111726]/90 border border-slate-800 rounded-xl p-3">
            <div class="text-[10px] font-mono-sr text-slate-500 uppercase tracking-wider mb-2">Bereiche dieser Ebene (Direktauswahl):</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              ${roomPills}
            </div>
          </div>
        </div>

        <!-- Right Inspector Panel -->
        <div class="xl:col-span-4 space-y-4 font-mono-sr">
          <div class="bg-[#111726]/95 border-2 rounded-xl p-5 space-y-4 shadow-xl" style="border-color:${room.accent}88">
            <div class="flex items-start justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold text-black" style="background:${room.accent}">${room.code}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300">${room.badge}</span>
                </div>
                <h3 class="text-lg font-bold text-white mt-2 leading-snug">${room.name}</h3>
                <div class="text-[11px] text-slate-400 mt-0.5">Fläche: ${room.area}</div>
              </div>
            </div>

            <div class="bg-slate-950/80 border border-slate-800 rounded-lg p-3 space-y-1">
              <div class="text-[10px] text-rose-300 uppercase font-bold tracking-wider">🔒 Sicherheit &amp; Barrieren</div>
              <div class="text-xs text-slate-200 leading-relaxed">${room.security}</div>
            </div>

            <div class="space-y-1.5">
              <div class="text-[10px] text-cyan-300 uppercase font-bold tracking-wider">🧰 Stationierte Assets &amp; Ausstattung</div>
              <ul class="space-y-1.5 text-xs text-slate-200">
                ${room.assets.map(a => `<li class="flex items-start gap-2 bg-slate-950/60 border border-slate-800/80 rounded-lg px-2.5 py-1.5"><span style="color:${room.accent}">▸</span><span>${a}</span></li>`).join('')}
              </ul>
            </div>

            <div class="bg-slate-950/80 border border-slate-800 rounded-lg p-3 space-y-1">
              <div class="text-[10px] text-amber-300 uppercase font-bold tracking-wider">🎯 Taktik &amp; SR6-Spielhinweis</div>
              <p class="text-xs text-slate-300 leading-relaxed">${room.tactics}</p>
            </div>
          </div>

          <!-- Compact Base Profile Card -->
          <div class="bg-[#111726]/90 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs">
            <div class="text-[11px] text-cyan-300 uppercase font-bold tracking-wider border-b border-slate-800 pb-1.5">
              📍 Basis-Steckbrief (Entwurf)
            </div>
            <div class="flex justify-between text-slate-300"><span>Standort:</span><strong class="text-white">HH-Altona / Holzhafen</strong></div>
            <div class="flex justify-between text-slate-300"><span>Lebensstil:</span><strong class="text-emerald-300">Mittelschicht (5.000 ¥/M)</strong></div>
            <div class="flex justify-between text-slate-300"><span>Ausbau-Wert:</span><strong class="text-amber-300">50.000 ¥ + 9.000 ¥ Teile</strong></div>
            <div class="flex justify-between text-slate-300"><span>Nächster Kontakt:</span><strong class="text-cyan-300">Kutter-Jan (Altona)</strong></div>
            <div class="pt-2 border-t border-slate-800 text-[11px] text-slate-400 leading-relaxed">
              💡 <strong>Fluchtvektoren:</strong> Straße (Bulldog), Hafengasse (Mirage / zu Fuß), Elbe (Otter), Unterwasser-Schacht (Lamprey) &amp; Luft-Deckung (Odin 1–2 Dachluke).
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --- GLOBAL HANDLERS ---
  window.renderBaseMap = renderBaseMap;

  window.baseMapSetFloor = function (floor) {
    if (!ROOMS[floor]) return;
    state.floor = floor;
    state.selectedRoom = Object.keys(ROOMS[floor])[0];
    saveState();
    renderBaseMap();
  };

  window.baseMapSelectRoom = function (roomId) {
    if (!ROOMS[state.floor] || !ROOMS[state.floor][roomId]) return;
    state.selectedRoom = roomId;
    saveState();
    renderBaseMap();
  };

  window.baseMapToggle = function (key) {
    if (key in state) {
      state[key] = !state[key];
      saveState();
      renderBaseMap();
    }
  };

  window.baseMapExportSvg = function () {
    const svgEl = document.getElementById('base-blueprint-svg');
    if (!svgEl) return;
    const serialized = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tims_rig_services_blueprint_${state.floor}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  loadState();
})();
