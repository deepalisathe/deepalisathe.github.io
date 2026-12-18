/* =========================================================
   GERMAN TRANSLATIONS
   • English text lives in index.html (elements with data-i18n="key").
   • This file holds the German text for each key.
   • When you change English text, update the same key here.
   • Missing key → English is shown. HTML tags are allowed.
   ========================================================= */
window.I18N_DE = {
  /* Navigation */
  "nav.about": "Über mich",
  "nav.expertise": "Kompetenzen",
  "nav.experience": "Erfahrung",
  "nav.research": "Forschung",
  "nav.skills": "Skills",
  "nav.certs": "Zertifikate",
  "nav.contact": "Kontakt",

  /* Hero */
  "hero.status": "Umzug nach Deutschland · Offen für neue Positionen",
  "hero.role": "Pre-Silicon Power Sign-off &amp; Low-Power Design Engineer",
  "hero.lead": "Über 5 Jahre bei <strong>Intel</strong> – verantwortlich für die komplette Power-Analyse und den Power-Sign-off von Imaging-IP und einem AI-SoC der ersten Generation in <strong>N3, N6 und Intel 18A</strong>. Ich übersetze Power-Daten in Entscheidungen für Architektur, RTL und physische Implementierung.",
  "hero.ctaContact": "Kontakt aufnehmen",
  "hero.ctaCv": "Lebenslauf (PDF)",

  /* Metrics */
  "metrics.years": "Jahre bei Intel",
  "metrics.reduction": "Leistungsreduktion im Compute-Block des AI-SoC",
  "metrics.dynamic": "Validierte Reduktion der dynamischen Leistung (ECO / MBR / Vt-Mix)",
  "metrics.sop": "Schritte Sign-off-Checkliste – als Team-SOP eingeführt",
  "metrics.nodes": "Fortschrittliche Prozessknoten",

  /* About */
  "about.title": "Power ist eine Designentscheidung – ich mache sie messbar.",
  "about.p1": "Ich baue Power-Analyse-Flows von Grund auf und mache aus den Ergebnissen Erkenntnisse für Architekturentscheidungen, Power-Optimierung und Sign-off. In der Vision Technology Group von Intel war ich verantwortlich für den Pre-Silicon-Power-Sign-off mehrerer Imaging-IP-Generationen (IPU) und eines AI-SoC der ersten Generation (MoS) – von vektorlosen Frühabschätzungen bis zu zeitbasierten, glitch-bewussten Sign-off-Läufen.",
  "about.p2": "Meine Arbeit verbindet Architektur, RTL, Verifikation und Physical Design: Ich pflege UPF-Power-Intent, debugge Low-Power-Probleme mit VC LP, erstelle Power- und Bandbreitenmodelle für KPI-Use-Cases und automatisiere so viel wie möglich mit Python und Tcl.",
  "about.p3": "Aktuell erweitere ich diese Basis in Richtung <strong>Physical Design und Power Integrity</strong> – mit abgeschlossenen Trainings zu RedHawk / RedHawk-SC (statischer &amp; dynamischer IR-Drop, EM) und einem laufenden praktischen ASIC-Implementierungstraining bei ChipEdge. Ich ziehe nach Deutschland und suche Positionen in Power Sign-off, Low-Power Design &amp; Verifikation, Power-Methodik oder power-bewusster physischer Implementierung.",
  "about.factsTitle": "Auf einen Blick",
  "about.f1k": "Aktueller Fokus",
  "about.f1v": "Power Sign-off · Low-Power-Verifikation · Physical Design",
  "about.f2k": "Erfahrung",
  "about.f2v": "Intel Corporation, Bangalore (Aug. 2020 – Mai 2026)",
  "about.f3k": "Ausbildung",
  "about.f3v": "M.Tech VLSI &amp; Embedded Systems, SVNIT Surat",
  "about.f4k": "Standort",
  "about.f4v": "Indien → Umzug nach Deutschland",

  /* Expertise */
  "exp.title": "Kernkompetenzen",
  "exp.sub": "Verantwortung für das gesamte Pre-Silicon-Power-Thema – von der ersten Abschätzung bis zum Sign-off.",
  "exp.c1t": "Power-Abschätzung &amp; Sign-off",
  "exp.c1d": "Vektorlose, vektorbasierte (FSDB), zeitbasierte und TBDS-+-Glitch-Analyse mit PrimePower / PTPX. Peak Power &amp; ICCmax sowie Aufschlüsselung nach Partitionen für SoC- und Architekturteams.",
  "exp.c2t": "UPF &amp; Low-Power-Verifikation",
  "exp.c2d": "Power Intent nach IEEE 1801 – Power Switches, Isolation, PSTs, Memory Intent. VC-LP-Debugging von Feedthrough-Isolation- und X-Propagation-Problemen.",
  "exp.c3t": "Power- &amp; Bandbreitenmodellierung",
  "exp.c3d": "IP-Power-Modelle aus Gate-Level-Cdyn, Leakage, Residency und DDR-Bandbreitenleistung. V-F- und Vcc_TDP-Charakterisierung für KPI-Use-Cases.",
  "exp.c4t": "Leakage- &amp; PPA-Analyse",
  "exp.c4d": "Leakage auf Zellebene über Partitionen und PVT-Corner, Vt-Mix-Analyse, Corner-übergreifendes Trend-Tracking und V-T-Skalierungsprognosen.",
  "exp.c5t": "EDA-Flows &amp; Automatisierung",
  "exp.c5d": "Automatisierung mit Python / Tcl, Multi-Corner-Regressionen, automatisierte Power-Dashboards, SAIF-Generierung und Flow-Migration auf Synopsys RTM / Lynx.",
  "exp.c6t": "EMIR &amp; Physical Design",
  "exp.c6d": "Peak-Power-Daten für den EMIR- / IR-Drop-Sign-off. Training in RedHawk(-SC) für statischen &amp; dynamischen IR-Drop und EM; ASIC-Flow-Training mit DC, ICC2, Fusion Compiler und PrimeTime.",

  /* Experience */
  "xp.title": "Intel Corporation · Bangalore, Indien",
  "xp.sub": "Vision Technology Group (VTG) – Imaging-IP (IPU) &amp; AI-SoC der ersten Generation (MoS)",
  "xp.r1d": "Aug. 2021 – Mai 2026",
  "xp.r1t": "Power and Performance Design Engineer",
  "xp.r2d": "Aug. 2020 – Juli 2021",
  "xp.r2t": "Praktikantin, Power and Performance",
  "xp.r2p": "Ausführung von Power-Flows und Power-Modellierung in der Vision Technology Group.",
  "xp.tab1": "Power Sign-off",
  "xp.tab2": "Modellierung",
  "xp.tab3": "UPF &amp; Low Power",
  "xp.tab4": "Leakage",
  "xp.tab5": "Flows &amp; Automatisierung",
  "xp.s1": "<b>Sign-off-Verantwortung:</b> End-to-End-Verantwortung für den Pre-Silicon-Power-Sign-off (vektorlos, vektorbasiert, zeitbasiert, TBDS + Glitch); Lieferung von ICCmax, Gesamtleistung und Aufschlüsselung nach Partitionen an SoC-Plattform- und Architekturteams.",
  "xp.s2": "<b>Methodik &amp; SOP:</b> Definition einer 24-Schritte-Checkliste für die Power-Analyse (Library Linking, Black-Box-Auflösung, SPEF/SDC-Checks) mit Sign-off-Schwellen von &gt;85 % Activity-Annotation für sequenzielle Elemente und &gt;98 % für Primary Inputs – als Standardvorgehen (SOP) im Team eingeführt.",
  "xp.s3": "<b>Power-Debugging im AI-SoC:</b> Mit vektorlosen Sweeps &gt;60 % LVT-Anteil und Power-Lücken im Compute-Block identifiziert; daraus RTL-Iterationen und Clock-Gating angestoßen – Ergebnis: <b>3,4-fache Leistungsreduktion</b> in diesem Block (mit FSDB-Analyse validiert).",
  "xp.s4": "<b>Reduktion auf ECO-Ebene &amp; EMIR-Support:</b> ~25 % Reduktion der dynamischen Leistung über ECO-, Multi-Bit-Register- und Vt-Mix-Iterationen validiert; Peak-Power-Ergebnisse an das Physical-Design-Team für den EMIR- und IR-Drop-Sign-off geliefert.",
  "xp.s5": "<b>Generationsübergreifende Korrelation:</b> Power-Korrelation zwischen zwei aufeinanderfolgenden IPU-Generationen in unterschiedlichen Prozessknoten für die Skalierung auf Architekturebene.",
  "xp.s6": "<b>Analytische Power-Skalierung:</b> Spannungs-Temperatur-Skalierungsfaktoren aus Multi-Corner-Daten abgeleitet, um die Leistung an Cornern ohne eigene Libraries zu prognostizieren – gegen PTPX-Library-Scaling validiert, ohne aufwendige Neusimulationen.",
  "xp.m1": "<b>Verantwortung für IP-Power-Modelle:</b> Gate-Level-Cdyn und Leakage (PTPX) mit Residency-Faktoren und DDR-Bandbreitenleistung in von der Architektur definierte Modelle integriert; validierte Power-Workbooks für KPI-Use-Cases und den SoC-Plattform-Sign-off geliefert.",
  "xp.m2": "<b>V-F- &amp; Vcc_TDP-Charakterisierung:</b> Vcc_TDP-über-Frequenz-Kurven durch Spannungsanpassung erstellt – unter Berücksichtigung von festem Vt-Mix, Device-Breite (Z) und Cdyn (Max / App / Ratio); validierte Werte für dynamische Leistung, Leakage und Cdyn.",
  "xp.m3": "<b>Prognosen in der Konzeptphase:</b> Power- und Bandbreitenmodelle für Kamera-KPI-Use-Cases erstellt, inklusive früher Prognosen als Grundlage für Architekturentscheidungen.",
  "xp.u1": "<b>UPF-Verantwortung für den IPU IO Die:</b> UPF-Hierarchie über 2 Jahre gepflegt (Power Switches, Isolationsstrategien) und die Power-Intent-Dokumentation (PSTs, Isolationsregeln) als zentrale Referenz für Design und Verifikation erstellt.",
  "xp.u2": "<b>Integration von Memory Intent:</b> Memory Power Intent erstmals in den IPU-IO-Die-Flow integriert, inklusive Instanziierung auf Instanzebene und Supply-Net-Konnektivität.",
  "xp.u3": "<b>VC-LP-Debugging:</b> Kritische Feedthrough-Isolation- und X-Propagation-Fehler in der Power-Domain-Hierarchie behoben – keine X-Kontamination mehr in der Simulation und saubere VC-LP-Checks.",
  "xp.l1": "<b>Leakage-Analyse &amp; Tracking:</b> Leakage auf Zellebene mit Liberty-Parsing-Tools über Partitionen und PVT-Corner extrahiert.",
  "xp.l2": "<b>Dashboards:</b> Dashboards für Corner-übergreifendes Trend-Tracking erstellt und mit PrimeTime-Ergebnissen korreliert, um die Prognosegenauigkeit zu verbessern.",
  "xp.f1": "<b>Automatisierung &amp; Analytics:</b> KI-gestützte Skripte entwickelt, die das Laden von PrimePower-Simulationen über Corner, Partitionen und Testszenarien automatisieren, sowie ein automatisiertes Power-Dashboard (dynamische Leistung / Leakage je Partition, Annotation Coverage, Trends über mehrere Läufe).",
  "xp.f2": "<b>Feature-Enablement:</b> Vektorlosen Flow für frühe PPA-Abschätzungen, TBDS-+-Glitch-Analyse und Power-Waveform-Generierung mit Concurrent-Event-Analyse für den Sign-off eingeführt.",
  "xp.f3": "<b>Library-Methodik:</b> UPF-bewusste Multi-Voltage-Analyse mit Library-Scaling ermöglicht; automatische SAIF-Generierung gemeinsam mit dem Release-Infrastruktur-Team integriert – keine manuelle Dateivorbereitung pro Release mehr.",
  "xp.f4": "<b>Migration auf RTM / Lynx:</b> Power-Analyse-Flow für IPU und MoS auf Synopsys RTM / Lynx migriert, Flow-Dokumentation erstellt und eine einheitliche Ergebnisstruktur etabliert, die programmübergreifend übernommen wurde.",
  "xp.awardT": "VTG Intel SRA Award",
  "xp.awardD": "Verliehen vom VTG Director Elik Haran – für Methodikverbesserungen, die die Übereinstimmung der Power-Modell-Prognosen mit der RTL-Design-Leistung gestärkt und die Konsistenz des gesamten Flows verbessert haben.",

  /* Case studies */
  "cs.kicker": "Highlights",
  "cs.title": "Ausgewählte Erfolge",
  "cs.sub": "Problem → Vorgehen → Ergebnis. Details bewusst auf einem Niveau, das für vertrauliche Chip-Projekte angemessen ist.",
  "cs.problem": "Problem",
  "cs.approach": "Vorgehen",
  "cs.result": "Ergebnis",
  "cs.c1t": "Versteckte Leistung in einem AI-SoC der ersten Generation finden",
  "cs.c1p": "Für Power-Lücken im Compute-Block des AI-SoC musste die Ursache gefunden werden.",
  "cs.c1a": "Vektorlose Sweeps zeigten &gt;60 % LVT-Anteil; RTL-Iterationen und Clock-Gating gemeinsam mit den Designteams angestoßen.",
  "cs.c1r": "3,4-fache Leistungsreduktion im Block, bestätigt durch FSDB-basierte Analyse.",
  "cs.c2t": "Sign-off wiederholbar machen",
  "cs.c2p": "Power-Ergebnisse hängen stark von der Qualität des Setups ab – Links, Black Boxes, Parasitics, Annotation.",
  "cs.c2a": "24-Schritte-Checkliste mit festen Annotation-Schwellen definiert (&gt;85 % sequenziell, &gt;98 % Primary Inputs).",
  "cs.c2r": "Als Standardvorgehen (SOP) im Team eingeführt.",
  "cs.c3t": "Sauberer Power Intent, saubere Simulation",
  "cs.c3p": "Feedthrough-Isolation- und X-Propagation-Fehler in der UPF-Power-Domain-Hierarchie.",
  "cs.c3a": "Mit VC LP debuggt und die Isolationsstrategie im IO-Die-UPF korrigiert.",
  "cs.c3r": "Keine X-Kontamination mehr in der Simulation; saubere VC-LP-Checks.",
  "cs.c4t": "Ein Flow für mehrere Programme",
  "cs.c4p": "Zwei Programme (IPU und MoS) brauchten einen gemeinsamen, wartbaren Power-Analyse-Flow.",
  "cs.c4a": "Power-Flow auf Synopsys RTM / Lynx migriert, SAIF-Generierung automatisiert und ein Power-Dashboard aufgebaut.",
  "cs.c4r": "Einheitliche Ergebnisstruktur, übernommen für die Programme IPU und MoS.",

  /* Research */
  "rs.title": "M.Tech-Abschlussarbeit – ML-Hardware für Herzmonitoring in Wearables",
  "rs.sub": "„Machine Learning hardware implementation of Cardio Vascular Disease classification for wearable Biosensor“ · SVNIT Surat, 2021 · Betreuer: Dr. Anand D. Darji",
  "rs.p1": "Ein EKG-Klassifikationssystem mit geringer Komplexität und geringem Ressourcenbedarf, das <b>Vorhofflimmern</b> von normalem Sinusrhythmus unterscheidet – ausgelegt für die Flächen- und Leistungsgrenzen von Wearables.",
  "rs.s1": "<b>Feature-Extraktion:</b> Integer-Haar-Wavelet-Transformation (ohne Gleitkomma) mit vollautomatischer R-Zacken-Erkennung über adaptive Schwellen – Minima/Maxima-Logik, Nulldurchgangsdetektor und Entscheidungsblock in Hardware.",
  "rs.s2": "<b>Klassifikator:</b> 5-6-1 Multi-Layer-Perceptron auf Basis von RR-Intervallen; ReLU im Hidden Layer, Sigmoid am Ausgang, trainiert mit Scaled Conjugate Gradient und Cross-Entropy-Loss in MATLAB.",
  "rs.s3": "<b>Hardware:</b> 16-Bit-Festkomma-Design in Verilog mit Shift-and-Add-Multiplizierern und MSB-basierten ReLU- / Sigmoid-Blöcken, synthetisiert auf Xilinx Artix-7 (Nexys 4) in Vivado.",
  "rs.m1": "Genauigkeit in Hardware (vs. 95 % Referenz)",
  "rs.m2": "DSP-Slices vs. Referenzdesign",
  "rs.m3": "LUTs (vs. 7.598 Referenz)",
  "rs.m4": "durchschn. Genauigkeit der R-Zacken-Erkennung",
  "rs.cert": "SVNIT-Zertifikat zur Abschlussarbeit ansehen",
  "rs.fig1": "Hardware-Architektur des Klassifikators (5-6-1 MLP, 16 Bit)",
  "rs.fig2": "Ressourcennutzung &amp; Genauigkeit vs. Referenzdesign",

  /* Skills */
  "sk.title": "Werkzeugkasten",
  "sk.g1": "EDA-Tools",
  "sk.g2": "Low Power &amp; Standards",
  "sk.g3": "Analysemethoden",
  "sk.g4": "Sprachen &amp; Scripting",
  "sk.g5": "Power Integrity &amp; Physical Design <small>(Training)</small>",

  /* Certifications */
  "ce.title": "Kontinuierliche Weiterbildung",
  "ce.sub": "Zertifikat anklicken, um es anzuzeigen.",
  "ce.c1t": "Power Integrity &amp; IR-Drop-Analyse mit RedHawk",
  "ce.c1m": "VLSIGuru · Apr. – Juli 2026 · statischer &amp; dynamischer IR-Drop, APL, Signal-EM, Low Power",
  "ce.c2m": "Synopsys Customer Education · Mai 2026",
  "ce.c3m": "Udemy · Kunal Ghosh · Sep. 2026",
  "ce.c4m": "Udemy · Robin Garg · Apr. 2025",
  "ce.inprog": "LAUFEND",
  "ce.c5t": "Physical-Design-Training – ChipEdge",
  "ce.c5m": "Praktische ASIC-Implementierung: Design Compiler (Synthese), IC Compiler II, Fusion Compiler, PrimeTime STA und Sign-off.",

  /* Education */
  "ed.kicker": "Ausbildung",
  "ed.title": "Ausbildung",
  "ed.e1t": "Master of Technology (M.Tech) – VLSI &amp; Embedded Systems",
  "ed.e1s": "Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat, Indien",
  "ed.e2t": "Bachelor of Engineering (B.E.) – Elektronik &amp; Telekommunikation",
  "ed.e2s": "Savitribai Phule Pune University, Indien",

  /* Contact */
  "ct.title": "Lassen Sie uns über Power sprechen.",
  "ct.p": "Ich ziehe nach Deutschland und bin offen für Positionen in Pre-Silicon Power Sign-off, Low-Power Design &amp; Verifikation, Power-Methodik und power-bewusster physischer Implementierung. Ich freue mich auf Ihre Nachricht.",
  "ct.copy": "E-Mail kopieren",
  "ct.cv": "Lebenslauf (PDF) ↗",

  /* Footer */
  "ft.top": "Nach oben ↑"
};

/* Typing-animation phrases (hero) */
window.TYPED = {
  en: ["PrimePower / PTPX power sign-off", "UPF (IEEE 1801) & VC LP verification", "Power & bandwidth modeling", "Python / Tcl flow automation", "RedHawk IR-drop & EM analysis"],
  de: ["Power Sign-off mit PrimePower / PTPX", "UPF (IEEE 1801) & VC-LP-Verifikation", "Power- & Bandbreitenmodellierung", "Flow-Automatisierung mit Python / Tcl", "IR-Drop- & EM-Analyse mit RedHawk"]
};

/* Page title & small UI texts */
window.META = {
  en: { title: "Deepali Sathe | Pre-Silicon Power Sign-off & Low-Power Design Engineer", copied: "Email copied ✓" },
  de: { title: "Deepali Sathe | Pre-Silicon Power Sign-off & Low-Power Design Engineer", copied: "E-Mail kopiert ✓" }
};
