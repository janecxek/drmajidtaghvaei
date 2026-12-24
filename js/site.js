/* Ästhetik & Laserzentrum Brake – minimal "Marmor" version, round 2
   i18n DE/EN · treatment tabs + drawer/sheet · timeline line draw · 3-step lead form · FAQ · menu · legal · Lenis · gentle reveal · hero contrast check */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const WA = '491746896963';

  /* ---------- treatments (ported from final/, facts only where FACTS.md confirms them) ---------- */
  const F = (kd, ke, vd, ve) => [kd, ke, vd, ve];
  const DUR = (d, e) => F('Dauer', 'Duration', d, e), SES = (d, e) => F('Sitzungen', 'Sessions', d, e), DOWN = (d, e) => F('Ausfallzeit', 'Downtime', d, e), EFF = (d, e) => F('Wirkung', 'Effect', d, e);

  /* ---------- treatments: de/en = [title, one line, bullets] ; facts only where FACTS.md confirms them ---------- */
  const T = {
    gesicht: [
      { id: 'falten', chip: 'falten',
        de: ['Faltenbehandlung mit Botulinumtoxin', 'Kann mimische Falten entspannen, ohne die natürliche Mimik zu verlieren.', ['Zornesfalte, Stirn, Krähenfüße, Lippenfältchen, Knitterkinn', 'Verschreibungspflichtiger Wirkstoff, nur ärztlich angewendet', 'Auffrischung meist 1–2× im Jahr']],
        en: ['Wrinkle treatment with botulinum toxin', 'Can relax expression lines without losing natural facial expression.', ['Frown line, forehead, crow\'s feet, lip lines, dimpled chin', 'Prescription-only substance, applied by the physician only', 'Usually refreshed 1–2× a year']],
        facts: [DUR('10–20 Min.', '10–20 min'), EFF('nach 3–5 Tagen, hält ca. 3–6 Monate', 'after 3–5 days, lasts approx. 3–6 months'), DOWN('leichte Rötung oder kleine Hämatome möglich', 'slight redness or small bruises possible')] },
      { id: 'filler', chip: 'filler',
        de: ['Hyaluron-Filler', 'Volumen, Konturen und Lippen, dosiert nach ärztlicher Analyse.', ['Hyaluronsäure oder Calciumhydroxylapatit (Radiesse®)', 'Lippen, Nasolabialfalten, Wangen, Kinn und Kieferlinie', 'Auf Wunsch Betäubungscreme oder lokale Betäubung']],
        en: ['Hyaluronic filler', 'Volume, contours and lips, dosed after a medical analysis.', ['Hyaluronic acid or calcium hydroxylapatite (Radiesse®)', 'Lips, nasolabial folds, cheeks, chin and jawline', 'Numbing cream or local anaesthesia on request']],
        facts: [DUR('30–45 Min.', '30–45 min'), EFF('je nach Produkt ca. 6–14 Monate', 'approx. 6–14 months depending on product'), DOWN('leichte Schwellung einige Tage möglich', 'slight swelling possible for a few days')] },
      { id: 'skin', chip: 'skin',
        de: ['Skinbooster', 'Feuchtigkeit und Elastizität für Gesicht, Hals, Dekolleté und Hände.', ['Profhilo® (Hyaluronsäure, 64 mg/2 ml)', 'Jalupro® Super Hydro und Young Eye für die Augenpartie', 'Juvéderm® Skinvive™ und Polynukleotide (PN)', 'Produktwahl nach Hauttyp und Befund']],
        en: ['Skin boosters', 'Hydration and elasticity for face, neck, décolleté and hands.', ['Profhilo® (hyaluronic acid, 64 mg/2 ml)', 'Jalupro® Super Hydro and Young Eye for the eye area', 'Juvéderm® Skinvive™ and polynucleotides (PN)', 'Product chosen by skin type and findings']], facts: [] },
      { id: 'hifu', chip: 'hifu',
        de: ['HIFU', 'Fokussierter Ultraschall erwärmt tiefe Hautschichten und kann Kollagen anregen.', ['Gesicht, Hals und Kieferlinie, Dekolleté, Augenpartie', 'Ergebnis baut sich über 2–3 Monate auf', 'Nicht bei Schwangerschaft, offenen Wunden oder Entzündungen']],
        en: ['HIFU', 'Focused ultrasound warms deep skin layers and can stimulate collagen.', ['Face, neck and jawline, décolleté, eye area', 'The result builds over 2–3 months', 'Not during pregnancy, with open wounds or inflammation']],
        facts: [DUR('30–90 Min.', '30–90 min'), SES('oft eine, Auffrischung nach 12–18 Monaten', 'often one, refresh after 12–18 months'), DOWN('meist keine, leichte Rötung für Stunden', 'usually none, slight redness for hours')] },
      { id: 'prp', chip: 'prp',
        de: ['PRP-Eigenbluttherapie', 'Plättchenreiches Plasma aus Ihrem eigenen Blut, für ein frischeres Hautbild.', ['Aus ca. 15 ml Eigenblut, direkt in der Praxis aufbereitet', 'Auch mit Hyaluronsäure oder Laser kombinierbar', 'Eine Woche vorher keine Schmerzmittel wie Aspirin oder Ibuprofen', 'Einige Tage keine Sonne, Solarium und Sauna']],
        en: ['PRP (platelet-rich plasma)', 'Platelet-rich plasma from your own blood, for a fresher-looking complexion.', ['From approx. 15 ml of your own blood, prepared in the practice', 'Can be combined with hyaluronic acid or laser', 'No painkillers like aspirin or ibuprofen for one week before', 'No sun, solarium or sauna for a few days']],
        facts: [DOWN('meist kurz, leichte Rötung möglich', 'usually short, slight redness possible')] },
      { id: 'faden', chip: 'faden',
        de: ['PDO-Fadenlifting', 'Selbstauflösende Fäden für Wangen, Kieferlinie und Hals.', ['Fäden aus Polydioxanon lösen sich nach etwa 12 Monaten auf', 'Unter lokaler Betäubung, ambulant', 'Einige Tage keine starke Mimik, Sauna und Sonne']],
        en: ['PDO thread lift', 'Self-dissolving threads for cheeks, jawline and neck.', ['Polydioxanone threads dissolve after about 12 months', 'Under local anaesthesia, outpatient', 'No strong facial movements, sauna or sun for a few days']],
        facts: [DUR('30–45 Min.', '30–45 min'), DOWN('gering, leichte Schwellung möglich', 'little, slight swelling possible')] }
    ],
    laser: [
      { id: 'haar', chip: 'haar',
        de: ['Laser-Haarentfernung', 'Langfristige Haarreduktion mit dem Diodenlaser XLASE PLUS (Alex PRO), für Frauen und Männer.', ['Gesicht, Achseln, Arme, Beine, Rücken, Bikinizone', 'Integrierte Kontaktkühlung', '4 Wochen vorher nicht wachsen oder epilieren, Rasur erlaubt', 'Danach Sonnenschutz LSF 50+']],
        en: ['Laser hair removal', 'Long-term hair reduction with the XLASE PLUS diode laser (Alex PRO), for women and men.', ['Face, armpits, arms, legs, back, bikini area', 'Built-in contact cooling', 'No waxing or epilating for 4 weeks before; shaving is fine', 'Sun protection SPF 50+ afterwards']],
        facts: [DUR('15–30 Min. pro Areal', '15–30 min per area'), SES('mehrere, alle 4–8 Wochen', 'several, every 4–8 weeks'), DOWN('meist keine', 'usually none')] },
      { id: 'eryag', chip: 'laser',
        de: ['Laserbehandlung der Haut', 'Fraktionierter und ablativer Laser bei Falten, Narben, Pigment- und Hautveränderungen.', ['Fraktioniertes Lasersystem „XLaser“ und Er:YAG-Laser', 'Gesicht, Hals, Dekolleté und Hände', 'Danach 7–10 Tage keine Sonne, LSF 50']],
        en: ['Laser skin treatment', 'Fractional and ablative laser for wrinkles, scars, pigment and skin changes.', ['Fractional laser system “XLaser” and Er:YAG laser', 'Face, neck, décolleté and hands', 'No sun for 7–10 days afterwards, SPF 50']],
        facts: [DUR('30–60 Min.', '30–60 min'), SES('meist 2–3, im Abstand mehrerer Wochen', 'usually 2–3, several weeks apart'), DOWN('Rötung und leichte Schwellung für einige Tage', 'redness and slight swelling for a few days')] },
      { id: 'pigment', chip: 'laser',
        de: ['Pigmentlaser', 'CPL-Laser bei Pigmentflecken und Sommersprossen, nach ärztlicher Beurteilung.', ['Abklärung der Flecken vor der Behandlung', 'Sitzungen je nach Befund']],
        en: ['Pigment laser', 'CPL laser for pigment spots and freckles, after a medical assessment.', ['Spots are checked before treatment', 'Sessions according to findings']], facts: [] },
      { id: 'nagel', chip: 'laser',
        de: ['Laserbehandlung bei Nagelpilz', 'Nd:YAG-Laser für betroffene Nägel, nach ärztlicher Diagnose.', ['Diagnose vor Beginn', 'Sitzungen je nach Befund']],
        en: ['Laser treatment for nail fungus', 'Nd:YAG laser for affected nails, after a medical diagnosis.', ['Diagnosis before starting', 'Sessions according to findings']], facts: [] }
    ],
    haut: [
      { id: 'micro', chip: 'micro',
        de: ['Microneedling', 'Feine Nadeln setzen Mikroimpulse, die die Haut anregen können.', ['Für ein feineres Hautbild', 'Auch als RF-Microneedling mit Radiofrequenz', 'Sitzungen je nach Befund']],
        en: ['Microneedling', 'Fine needles set micro-impulses that can stimulate the skin.', ['For a refined skin texture', 'Also as RF microneedling with radiofrequency', 'Sessions according to findings']], facts: [] },
      { id: 'rfm', chip: 'micro',
        de: ['Radiofrequenz & RF-Microneedling', 'Wärme in der Tiefe, für straffer wirkende Haut an Gesicht, Hals und Körper.', ['Mit oder ohne feine Nadeln', 'Nicht bei Herzschrittmacher oder Metallimplantaten im Areal']],
        en: ['Radiofrequency & RF microneedling', 'Heat in depth, for firmer-looking skin on face, neck and body.', ['With or without fine needles', 'Not with a pacemaker or metal implants in the area']],
        facts: [DUR('30–60 Min.', '30–60 min'), SES('meist 3–5, alle 2–4 Wochen', 'usually 3–5, every 2–4 weeks'), DOWN('meist keine', 'usually none')] },
      { id: 'facial', chip: 'other',
        de: ['Facial & BB Glow', 'Tiefenreinigung für frische und strahlende Haut.', ['Tiefenreinigung der Gesichtshaut', 'Pflege abgestimmt auf Ihren Hauttyp', 'Auch als BB Glow']],
        en: ['Facial & BB Glow', 'Deep cleansing for fresh and radiant skin.', ['Deep cleansing of the facial skin', 'Care matched to your skin type', 'Also as BB Glow']], facts: [] },
      { id: 'intraject', chip: 'plasma',
        de: ['Kombinationsbehandlung mit Plasma & Radiofrequenz', 'Plasma, Radiofrequenz, Elektroporation und Ultraschall in einem System (INTRAJECT, Biotec Italia).', ['Z. B. Lider, Narben, Dehnungsstreifen, Kopfhaut', 'Kleine Krusten nach Plasma fallen nach einigen Tagen ab']],
        en: ['Combined plasma & radiofrequency treatment', 'Plasma, radiofrequency, electroporation and ultrasound in one system (INTRAJECT, Biotec Italia).', ['E.g. eyelids, scars, stretch marks, scalp', 'Small crusts after plasma fall off after a few days']],
        facts: [SES('meist 2–3, alle 20–30 Tage', 'usually 2–3, every 20–30 days'), DOWN('minimal', 'minimal')] },
      { id: 'plasma', chip: 'plasma',
        de: ['Plasma-Behandlung', 'Für Oberlider, Augenpartie und Fältchen um den Mund; Muttermalentfernung nur nach ärztlicher Prüfung.', ['Punktförmige Plasma-Impulse', 'Kleine Krusten fallen nach einigen Tagen ab']],
        en: ['Plasma treatment', 'For upper eyelids, eye area and lines around the mouth; mole removal only after a medical check.', ['Point-shaped plasma pulses', 'Small crusts fall off after a few days']], facts: [] }
    ],
    body: [
      { id: 'lysi', chip: 'body',
        de: ['Cellulite-Behandlung', 'Mechanisch-kinetische Wellen (LysiWave) lockern verhärtete Bindegewebsstränge, ähnlich einer Massage.', ['Oberschenkel, Po, Hüften, Oberarme, Bauch', 'Erste Glättung oft nach 2–3 Sitzungen', 'Nicht in Schwangerschaft oder bei Thrombose']],
        en: ['Cellulite treatment', 'Mechanical-kinetic waves (LysiWave) loosen hardened connective-tissue strands, similar to a massage.', ['Thighs, buttocks, hips, upper arms, stomach', 'First smoothing often after 2–3 sessions', 'Not during pregnancy or with thrombosis']],
        facts: [DUR('30–60 Min.', '30–60 min'), SES('4–6, alle 2–3 Wochen', '4–6, every 2–3 weeks'), DOWN('meist keine', 'usually none')] },
      { id: 'kryo', chip: 'body',
        de: ['Kryolipolyse', 'Fettreduktion durch Kälte mit dem Cryoliposculpt-System von Biotec Italia.', ['Bauch, Hüften, Taille, Rücken, Oberschenkel', 'Ergebnisse nach einigen Wochen', 'Rötung, Schwellung oder Taubheit möglich']],
        en: ['Cryolipolysis', 'Fat reduction by cooling with the Cryoliposculpt system by Biotec Italia.', ['Stomach, hips, waist, back, thighs', 'Results after a few weeks', 'Redness, swelling or numbness possible']],
        facts: [SES('individuell', 'individual'), DOWN('in der Regel keine klassische', 'usually no classic downtime')] },
      { id: 'fettweg', chip: 'body',
        de: ['Injektionslipolyse', 'Mikroinjektionen in kleine Fettpolster, z. B. am Doppelkinn. Keine Methode zum Abnehmen.', ['Doppelkinn, Bauch, Oberschenkel, Oberarme', 'Schwellung und Rötung sind zu erwarten']],
        en: ['Injection lipolysis', 'Micro-injections into small fat deposits, e.g. a double chin. Not a weight-loss method.', ['Double chin, stomach, thighs, upper arms', 'Swelling and redness are expected']],
        facts: [DUR('15–30 Min.', '15–30 min'), SES('2–3, alle 4–8 Wochen', '2–3, every 4–8 weeks'), DOWN('2–3 Tage Schonung', '2–3 days of rest')] },
      { id: 'hyper', chip: 'falten',
        de: ['Übermäßiges Schwitzen', 'Behandlung der Achseln bei Hyperhidrose, nach ärztlicher Abklärung.', ['Mit Botulinumtoxin oder HIFU', 'Ärztliche Aufklärung vorab']],
        en: ['Excessive sweating', 'Treatment of the armpits for hyperhidrosis, after a medical check.', ['With botulinum toxin or HIFU', 'Medical briefing beforehand']], facts: [] },
      { id: 'infusion', chip: 'infusion',
        de: ['Infusionstherapie', 'NAD⁺-, Vitamin-C- und Beauty-Infusion, nach ärztlicher Beratung.', ['Ärztliche Beratung und Abklärung vor jeder Infusion']],
        en: ['Infusion therapy', 'NAD⁺, vitamin C and beauty infusion, after medical advice.', ['Medical advice and check before every infusion']], facts: [] }
    ],
    haare: [
      { id: 'prphaar', chip: 'prp',
        de: ['PRP-Haarbehandlung', 'Eigenblut-Plasma für die Kopfhaut, bei dünner werdendem Haar.', ['Plasma aus Ihrem eigenen Blut, direkt in die Kopfhaut', 'Ärztliche Abklärung der Ursache vorab', 'Sitzungen je nach Befund']],
        en: ['PRP hair treatment', 'Your own plasma for the scalp, for thinning hair.', ['Plasma from your own blood, applied to the scalp', 'Medical check of the cause beforehand', 'Sessions according to findings']], facts: [] },
      { id: 'prprf', chip: 'prp',
        de: ['PRP + Radiofrequenz', 'Plasma und Radiofrequenz in einer Sitzung für die Kopfhaut.', ['Für Kopfhaut und Haarwurzel', 'Sitzungen je nach Befund']],
        en: ['PRP + radiofrequency', 'Plasma and radiofrequency in one session for the scalp.', ['For scalp and hair roots', 'Sessions according to findings']], facts: [] },
      { id: 'neohair', chip: 'plasma',
        de: ['Elektroporation der Kopfhaut', 'Wirkstoffe für die Kopfhaut ohne Nadel, z. B. bei erblich bedingtem Haarausfall.', ['Nadelfrei (INTRAJECT)', 'Ärztliche Abklärung der Ursache vorab']],
        en: ['Scalp electroporation', 'Active ingredients for the scalp without needles, e.g. for hereditary hair loss.', ['Needle-free (INTRAJECT)', 'Medical check of the cause beforehand']],
        facts: [SES('meist 2–3, alle 20–30 Tage', 'usually 2–3, every 20–30 days')] }
    ]
  };
  const CATS = { gesicht: ['Gesicht', 'Face'], laser: ['Laser', 'Laser'], haut: ['Haut & Plasma', 'Skin & plasma'], body: ['Body', 'Body'], haare: ['Haare', 'Hair'] };
  const byId = {}; Object.entries(T).forEach(([c, a]) => a.forEach(t => { t.cat = c; byId[t.id] = t; }));
/* ---------- 8 concerns for the film strip: [name, one line, paragraph]; chip = matching option in the lead form ---------- */
  const C = [
    { id: 'falten', img: 'img/inj.webp', pos: '45% 45%', chip: 'falten', t: ['falten', 'filler', 'faden', 'skin'],
      de: ['Falten & Mimik', 'Stirn, Zornesfalte, Augen', 'Mimische Falten an Stirn, Zornesfalte oder Augen können je nach Befund entspannt oder aufgefüllt werden. Ziel ist ein erholter Ausdruck, keine starre Mimik.'],
      en: ['Wrinkles & expression', 'Forehead, frown line, eyes', 'Depending on the findings, expression lines on the forehead, frown line or around the eyes can be relaxed or filled. The aim is a rested look, not a frozen face.'] },
    { id: 'volumen', img: 'img/lippen.webp', pos: '40% 40%', chip: 'volumen', t: ['filler', 'faden'],
      de: ['Volumen & Lippen', 'Lippen, Wangen, Kinn', 'Verlorenes Volumen an Lippen, Wangen oder Kinn lässt sich mit Hyaluronsäure oder Calciumhydroxylapatit behutsam ausgleichen, dosiert nach ärztlicher Analyse.'],
      en: ['Volume & lips', 'Lips, cheeks, chin', 'Lost volume in the lips, cheeks or chin can be restored gently with hyaluronic acid or calcium hydroxylapatite, dosed after a medical analysis.'] },
    { id: 'glow', img: 'img/haut.webp', pos: '58% 45%', chip: 'glow', t: ['skin', 'prp', 'micro', 'rfm', 'hifu', 'facial'],
      de: ['Hautbild & Glow', 'Feuchtigkeit, Elastizität, Poren', 'Skinbooster, PRP, Microneedling oder Radiofrequenz können Feuchtigkeit, Elastizität und Hautbild verbessern. Welche Methode passt, hängt von Hauttyp und Befund ab.'],
      en: ['Skin quality & glow', 'Hydration, elasticity, pores', 'Skin boosters, PRP, microneedling or radiofrequency can improve hydration, elasticity and texture. Which method suits you depends on your skin type and findings.'] },
    { id: 'pigment', img: 'img/pigmente.webp', pos: '45% 40%', chip: 'pigment', t: ['eryag', 'pigment', 'plasma', 'intraject', 'micro'],
      de: ['Pigmente & Narben', 'Flecken, Aknenarben, Hautveränderungen', 'Pigmentflecken, Narben und Hautveränderungen werden zuerst ärztlich beurteilt. Danach kann eine Laser- oder Plasma-Behandlung infrage kommen.'],
      en: ['Pigment & scars', 'Spots, acne scars, skin changes', 'Pigment spots, scars and skin changes are assessed medically first. After that, a laser or plasma treatment may be an option.'] },
    { id: 'haare', img: 'img/laser.webp', pos: '58% 40%', chip: 'haarentf', t: ['haar'],
      de: ['Unerwünschte Haare', 'Gesicht und Körper', 'Der Diodenlaser reduziert Haare langfristig, bei Frauen und Männern, an Gesicht und Körper. Meist sind mehrere Sitzungen nötig.'],
      en: ['Unwanted hair', 'Face and body', 'The diode laser reduces hair in the long term, for women and men, on face and body. Several sessions are usually needed.'] },
    { id: 'haarausfall', img: 'img/haare.webp', pos: '56% 35%', chip: 'haarausfall', t: ['prphaar', 'prprf', 'neohair'],
      de: ['Haarausfall', 'Dünner werdendes Haar', 'Bei dünner werdendem Haar klären wir zuerst die Ursache. PRP, Radiofrequenz oder Elektroporation können die Kopfhaut anschließend unterstützen.'],
      en: ['Hair loss', 'Thinning hair', 'With thinning hair we first check the cause. PRP, radiofrequency or electroporation can then support the scalp.'] },
    { id: 'schwitzen', img: 'img/beratung.webp', pos: '36% 40%', chip: 'schwitzen', t: ['hyper'],
      de: ['Starkes Schwitzen', 'Achseln', 'Bei übermäßigem Schwitzen der Achseln (Hyperhidrose) kann nach ärztlicher Abklärung eine Behandlung infrage kommen.'],
      en: ['Heavy sweating', 'Armpits', 'For excessive underarm sweating (hyperhidrosis), a treatment may be an option after a medical check.'] },
    { id: 'koerper', img: 'img/raum.webp', pos: '42% 55%', chip: 'koerper', t: ['kryo', 'fettweg', 'lysi'],
      de: ['Körperkontur', 'Fettpölsterchen, Cellulite', 'Kryolipolyse, Injektionslipolyse oder LysiWave können kleine Fettpolster und Cellulite behandeln. Sie ersetzen keine Gewichtsabnahme.'],
      en: ['Body contour', 'Small fat deposits, cellulite', 'Cryolipolysis, injection lipolysis or LysiWave can treat small fat deposits and cellulite. They do not replace weight loss.'] }
  ];

  /* ---------- lead form options ---------- */
  const CONCERNS = [
    ['falten', 'Falten & Mimik', 'Wrinkles & expression'], ['volumen', 'Volumen & Lippen', 'Volume & lips'], ['glow', 'Hautbild & Glow', 'Skin quality & glow'],
    ['pigment', 'Pigmente & Narben', 'Pigment & scars'], ['haarentf', 'Haarentfernung', 'Hair removal'], ['haarausfall', 'Haarausfall', 'Hair loss'],
    ['schwitzen', 'Starkes Schwitzen', 'Heavy sweating'], ['koerper', 'Körperkontur', 'Body contour'], ['unsicher', 'Ich bin noch unsicher', 'I am not sure yet']
  ];
  const CHANNELS = [['rueckruf', 'Rückruf', 'Call-back', 'i-tel'], ['whatsapp', 'WhatsApp', 'WhatsApp', 'i-wa'], ['email', 'E-Mail', 'Email', 'i-mail']];
  const TIMES = [['vormittag', 'Vormittag', 'Morning'], ['nachmittag', 'Nachmittag', 'Afternoon'], ['abend', 'Abend', 'Evening'], ['egal', 'Egal', 'Any time']];

  /* ---------- i18n ---------- */
  let lang = 'de';
  const qp = new URLSearchParams(location.search).get('lang');
  if (qp === 'en' || qp === 'de') lang = qp; else if (window.SB_DEFAULT_LANG) lang = window.SB_DEFAULT_LANG; else lang = store.get('sb-lang') || 'de';
  const L = (de, en) => lang === 'en' ? en : de;
  const I = a => a[lang === 'en' ? 1 : 0];
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);
  const waLink = text => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  const waGeneral = () => waLink(L('Hallo, ich interessiere mich für ein Beratungsgespräch im Ästhetik & Laserzentrum Brake. Wann hätten Sie einen Termin frei?', 'Hello, I would like a consultation at Ästhetik & Laserzentrum Brake. When would you have an appointment available?'));
  const waTopic = t => waLink(L(`Hallo, ich interessiere mich für ein Beratungsgespräch zu: ${t}. Wann hätten Sie einen Termin frei?`, `Hello, I would like a consultation about: ${t}. When would you have an appointment available?`));

  /* ---------- Lenis + scroll helpers ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    try { lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); } catch (e) { lenis = null; }
  }
  const navH = () => $('.nav').offsetHeight || 80;
  const go = (el, done) => {
    const off = -navH() - 16;
    if (lenis) { try { lenis.resize(); } catch (e) {} /* refresh the cached page height first, or the scroll can stop short */ lenis.scrollTo(el, { offset: off, duration: 1.1, onComplete: done }); }
    else { scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: reduce ? 'auto' : 'smooth' }); if (done) setTimeout(done, reduce ? 0 : 700); }
  };
  let locks = 0;
  const lock = on => { locks = Math.max(0, locks + (on ? 1 : -1)); const l = locks > 0; if (lenis) l ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = l ? 'hidden' : ''; };

/* ---------- concern cards: one open at a time (the others become spines on desktop); the track slides ---------- */
  const track = $('#cTrack');
  let openIdx = -1;  /* all cards closed on load */
  const mobCards = () => innerWidth <= 900;
  function cardHTML(c, i) {
    const d = c[lang], on = i === openIdx;
    const rows = c.t.map(id => { const t = byId[id][lang]; return `<li><button type="button" data-tr="${id}" aria-haspopup="dialog"><b>${esc(t[0])}</b><small>${esc(t[1])}</small><i aria-hidden="true">›</i></button></li>`; }).join('');
    return `<article class="cc${on ? ' open' : ''}" data-i="${i}" aria-labelledby="ccT${i}">` +
      `<img class="cc-img" src="${c.img}" width="1920" height="1280" alt="" style="object-position:${c.pos}"${i > 4 ? ' loading="lazy"' : ''}>` +
      `<span class="cc-veil" aria-hidden="true"></span><span class="cc-n" aria-hidden="true">${pad(i + 1)}</span>` +
      `<h3 class="cc-t" id="ccT${i}">${esc(d[0])}</h3><span class="cc-v" aria-hidden="true">${esc(d[0])}</span>` +
      `<button type="button" class="cc-hit" aria-expanded="${on}" aria-controls="ccB${i}"><span class="vh">${esc(d[0])} – ${L('Thema öffnen', 'open topic')}</span><span class="cc-plus" aria-hidden="true">+</span></button>` +
      `<div class="cc-body" id="ccB${i}" role="region" aria-labelledby="ccT${i}"><p class="cc-d">${esc(d[2])}</p><ul class="cc-rows" aria-label="${L('Mögliche Behandlungen', 'Possible treatments')}">${rows}</ul>` +
      `<div class="cc-ctas"><a class="cc-cta" href="#anfrage" data-chip="${c.chip}">${L('Termin anfragen', 'Book a consultation')}</a><a class="cc-wa" href="${waTopic(d[0])}" target="_blank" rel="noopener">${L('oder per WhatsApp', 'or via WhatsApp')} →</a></div></div>` +
      `<button type="button" class="cc-close" aria-label="${L('Thema schließen', 'Close topic')}">−</button></article>`;
  }
  function renderCards() {
    const x = track.scrollLeft;
    track.innerHTML = C.map(cardHTML).join('');
    track.classList.toggle('has-open', openIdx >= 0);
    $$('.cc', track).forEach((c, k) => { $('.cc-body', c).inert = k !== openIdx; $('.cc-close', c).tabIndex = k === openIdx ? 0 : -1; });
    track.scrollLeft = x; if (typeof padSync === 'function') padSync(); arrows();
  }
  const GAP = () => parseFloat(getComputedStyle(track).columnGap) || 12;
  /* cubic-bezier solver (same curve family as CSS) */
  function bezier(p1x, p1y, p2x, p2y) {
    const cx = 3 * p1x, bx = 3 * (p2x - p1x) - cx, ax = 1 - cx - bx, cy = 3 * p1y, by = 3 * (p2y - p1y) - cy, ay = 1 - cy - by;
    const X = u => ((ax * u + bx) * u + cx) * u, Y = u => ((ay * u + by) * u + cy) * u, dX = u => (3 * ax * u + 2 * bx) * u + cx;
    return t => { if (t <= 0) return 0; if (t >= 1) return 1; let u = t; for (let k = 0; k < 8; k++) { const e = X(u) - t, d = dX(u); if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break; u -= e / d; } return Y(Math.min(1, Math.max(0, u))); };
  }
  /* the card widths run on CSS (.65s, cubic-bezier(.22,1,.36,1)); the card's position follows a gentle-start curve so it never leaps */
  const MOVE = bezier(.45, 0, .25, 1), MOVE_MS = 650;
  /* card widths per state; must match the CSS (desktop 300 / spine 96 / open 800, phones 80vw / 86vw) */
  const dims = () => mobCards() ? { c: innerWidth * .8, s: innerWidth * .8, o: innerWidth * .86 } : { c: 300, s: 96, o: 800 };
  function finalLayout(open) {
    const d = dims(), P = parseFloat(getComputedStyle(track).paddingLeft) || 0, g = GAP(), n = C.length, off = [];
    let x = P; for (let k = 0; k < n; k++) { off.push(x); x += (open < 0 ? d.c : k === open ? d.o : d.s) + g; }
    return { off, P, max: Math.max(0, x - g + P - track.clientWidth) };
  }
  let anim = 0, slack = 0;
  /* temporary extra padding on both sides while animating, so the planned scroll position is always reachable (no clamping at either end) */
  const SLACK = 2400;
  function addSlack() { if (slack) return; track.classList.add('slack'); slack = SLACK + GAP(); track.scrollLeft += slack; }  /* two spacer pseudo-elements; the track itself keeps its size */
  function dropSlack(sl) { if (slack) { track.classList.remove('slack'); slack = 0; } track.scrollLeft = sl; }
  function setOpen(i, focus, anchorIdx) {
    const a = anchorIdx === undefined ? i : anchorIdx;            /* the card that stays under the finger/cursor */
    const cards = $$('.cc', track), card = cards[a]; if (!card) return;
    cancelAnimationFrame(anim);
    const x0 = card.offsetLeft - track.scrollLeft;                /* where the card sits now, relative to the track */
    const F = finalLayout(i), d = dims(), g = GAP();  /* final layout without the temporary slack */
    /* final scroll: opening -> the open card fully in view with one spine before it (on phones aligned to the start);
       closing -> the card aligned to the start; both are snap positions, so re-enabling snap cannot jump */
    let sF = i >= 0 ? F.off[a] - F.P - (a > 0 && !mobCards() ? d.s + g : 0) : F.off[a] - F.P;
    sF = Math.min(F.max, Math.max(0, sF));
    const xF = F.off[a] - sF;
    openIdx = i;
    track.classList.toggle('has-open', i >= 0);
    cards.forEach((c, k) => { const on = k === i; c.classList.toggle('open', on); $('.cc-hit', c).setAttribute('aria-expanded', String(on)); $('.cc-body', c).inert = !on; $('.cc-close', c).tabIndex = on ? 0 : -1; });
    const done = () => { dropSlack(sF); track.classList.remove('animating'); padSync(); arrows(); if (focus && i >= 0) { const f = $('.cc-rows button', card); if (f) f.focus({ preventScroll: true }); } };
    if (reduce) { done(); return; }
    track.classList.add('animating'); addSlack();
    const t0 = performance.now();
    const frame = now => {
      const t = Math.min(1, (now - t0) / MOVE_MS);
      track.scrollLeft = card.offsetLeft - (x0 + (xF - x0) * MOVE(t));   /* anchor compensation + ease into view in one value */
      if (t < 1) anim = requestAnimationFrame(frame); else done();
    };
    anim = requestAnimationFrame(frame);
  }
  /* drag to slide with the mouse (touch and trackpads scroll natively); a drag never counts as a click */
  let drag = null, dragged = false;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('.cc-body, .cc-close')) return; drag = { x: e.clientX, s: track.scrollLeft }; dragged = false; });
  addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) > 6) { dragged = true; track.classList.add('drag'); }
    if (dragged) track.scrollLeft = drag.s - dx;
  });
  addEventListener('pointerup', () => { if (!drag) return; drag = null; if (dragged) { track.classList.remove('drag'); setTimeout(() => { dragged = false; }, 0); } });
  track.addEventListener('click', e => {
    if (dragged) { e.preventDefault(); e.stopPropagation(); return; }
    const hit = e.target.closest('.cc-hit'); if (hit) { setOpen(+hit.closest('.cc').dataset.i, e.detail === 0); return; }
    const cl = e.target.closest('.cc-close'); if (cl) { const i = +cl.closest('.cc').dataset.i; setOpen(-1, false, i); const h = $(`.cc[data-i="${i}"] .cc-hit`, track); if (h) h.focus({ preventScroll: true }); }
  }, true);
  /* keyboard: Enter/Space open (native buttons); arrows move between cards */
  track.addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    const card = e.target.closest('.cc'); if (!card) return; e.preventDefault();
    const i = +card.dataset.i, n = e.key === 'Home' ? 0 : e.key === 'End' ? C.length - 1 : Math.min(C.length - 1, Math.max(0, i + (e.key === 'ArrowRight' ? 1 : -1)));
    const t = $(`.cc[data-i="${n}"]`, track), f = t.classList.contains('open') ? $('.cc-rows button', t) : $('.cc-hit', t);
    f.focus({ preventScroll: true }); t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  });
  /* arrow buttons slide the track */
  const prevB = $('#ccPrev'), nextB = $('#ccNext');
  function padSync() { if (!slack) track.style.scrollPaddingInline = getComputedStyle(track).paddingLeft; }
  padSync(); addEventListener('resize', padSync);
  const prog = $('#ccProg');
  function arrows() {
    if (slack) return;  /* updated once the motion has finished */
    const sw = track.scrollWidth, cw = track.clientWidth, max = sw - cw - 2;
    prevB.disabled = track.scrollLeft <= 2; nextB.disabled = track.scrollLeft >= max;
    if (prog) { prog.style.width = (Math.min(1, cw / sw) * 100).toFixed(2) + '%'; prog.style.left = (track.scrollLeft / sw * 100).toFixed(2) + '%'; }
  }
  const step = () => Math.max(300, Math.round(track.clientWidth * 0.5));
  prevB.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  nextB.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  track.addEventListener('scroll', () => requestAnimationFrame(arrows), { passive: true });
  addEventListener('resize', arrows);
  /* possible treatments and "Außerdem" open the details drawer */
  document.addEventListener('click', e => { const b = e.target.closest('button[data-tr]'); if (b && byId[b.dataset.tr]) openDrawer(byId[b.dataset.tr]); });

  /* ---------- drawer (desktop) / bottom sheet (phone) ---------- */
  const drawer = $('#trDrawer'); let drItem = null, lastFocus = null;
  function fillDrawer(c) {
    const t = c[lang];
    $('#drContent').innerHTML = `<div class="dr-body"><p class="label">${esc(I(CATS[c.cat]))}</p><h3 id="drTitle">${esc(t[0])}</h3><p class="one">${esc(t[1])}</p>` +
      (c.facts.filter(f => f[0] !== 'Wirkung').length ? `<dl class="dr-facts">${c.facts.filter(f => f[0] !== 'Wirkung').map(f => `<div><dt>${esc(lang === 'en' ? f[1] : f[0])}</dt><dd>${esc(lang === 'en' ? f[3] : f[2])}</dd></div>`).join('')}</dl>` : '') +
      `<div class="dr-know"><p class="label">${L('Gut zu wissen', 'Good to know')}</p><ul>${t[2].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` +
      `<p class="dr-note">${L('Ärztliche Aufklärung vor jeder Behandlung. Ob die Behandlung für Sie infrage kommt und wie das Ergebnis ausfällt, hängt vom individuellen Befund ab.', 'Medical briefing before every treatment. Whether the treatment suits you and how the result turns out depends on your individual findings.')}</p>` +
      `<div class="dr-cta"><a class="btn" href="${waTopic(t[0])}" target="_blank" rel="noopener"><svg class="ico"><use href="#i-wa"/></svg><span>${L('Termin anfragen', 'Book a consultation')}</span></a></div></div>`;
  }
  function openDrawer(c) {
    drItem = c; fillDrawer(c); lastFocus = document.activeElement;
    drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); $('.drawer-in', drawer).scrollTop = 0; lock(true);
    setTimeout(() => $('.x', drawer).focus({ preventScroll: true }), 60);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); lock(false); drItem = null;
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $('.x', drawer).addEventListener('click', closeDrawer);
  drawer.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });

  /* ---------- timeline: the gold line draws once ---------- */
  const tl = $('#timeline');
  if (reduce || !('IntersectionObserver' in window)) tl.classList.add('drawn');
  else { const tio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { tl.classList.add('drawn'); tio.disconnect(); } }), { rootMargin: '0px 0px -25% 0px', threshold: 0 }); tio.observe(tl); }

  /* ---------- lead form ---------- */
  const form = $('#anfrage'), steps = $$('.st', form);
  const S = { step: 1, concerns: new Set(), channel: '', time: '', touched: {} };
  const fName = $('#lName'), fTel = $('#lTel'), fMail = $('#lMail'), fMsg = $('#lMsg'), fCons = $('#lCons');
  const lbl = (arr, v) => { const x = arr.find(a => a[0] === v); return x ? (lang === 'en' ? x[2] : x[1]) : ''; };
  function renderChoices() {
    $('#chipsConcern').innerHTML = CONCERNS.map(c => `<button type="button" class="chip" data-v="${c[0]}" aria-pressed="${S.concerns.has(c[0])}">${esc(lang === 'en' ? c[2] : c[1])}</button>`).join('');
    $('#tilesChannel').innerHTML = CHANNELS.map(c => `<button type="button" class="tile" role="radio" data-v="${c[0]}" aria-checked="${S.channel === c[0]}" tabindex="${S.channel === c[0] || (!S.channel && c[0] === 'rueckruf') ? 0 : -1}"><svg class="ico" aria-hidden="true"><use href="#${c[3]}"/></svg><span>${esc(lang === 'en' ? c[2] : c[1])}</span></button>`).join('');
    $('#chipsTime').innerHTML = TIMES.map(c => `<button type="button" class="chip" role="radio" data-v="${c[0]}" aria-checked="${S.time === c[0]}" tabindex="${S.time === c[0] || (!S.time && c[0] === 'vormittag') ? 0 : -1}">${esc(lang === 'en' ? c[2] : c[1])}</button>`).join('');
  }
  function navState() {
    $('[data-step="1"] [data-next]', form).disabled = S.concerns.size === 0;
    $('[data-step="2"] [data-next]', form).disabled = !S.channel;
    const mail = S.channel === 'email';
    $('#fldTel').hidden = mail; $('#fldMail').hidden = !mail;
  }
  function progress() {
    const n = Math.min(S.step, 3);
    $('#progTxt').textContent = S.step === 4 ? L('Anfrage gesendet', 'Request sent') : L(`Schritt ${n} von 3`, `Step ${n} of 3`);
    $('#progBar').style.width = (S.step === 4 ? 100 : n / 3 * 100) + '%';
  }
  function show(n, focus = true) {
    S.step = n;
    steps.forEach(s => { const on = +s.dataset.step === n; s.classList.toggle('on', on); s.inert = !on; s.setAttribute('aria-hidden', String(!on)); });
    progress();
    if (focus) setTimeout(() => { const t = n === 4 ? $('#okTitle') : $(`[data-step="${n}"] .st-q`, form); if (t) t.focus({ preventScroll: true }); }, 60);
  }
  /* chips and tiles: a tap only selects; it never moves on by itself */
  $('#chipsConcern').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const v = b.dataset.v; S.concerns.has(v) ? S.concerns.delete(v) : S.concerns.add(v); b.setAttribute('aria-pressed', String(S.concerns.has(v))); navState(); });
  function radio(box, key) {
    box.addEventListener('click', e => { const b = e.target.closest('[role=radio]'); if (!b) return; S[key] = b.dataset.v; $$('[role=radio]', box).forEach(x => { const on = x === b; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; }); navState(); if (key === 'channel') validate(false); });
    box.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return; e.preventDefault();
      const bs = $$('[role=radio]', box), i = Math.max(0, bs.indexOf(document.activeElement)), n = bs[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : bs.length - 1)) % bs.length];
      n.focus(); n.click();
    });
  }
  radio($('#tilesChannel'), 'channel'); radio($('#chipsTime'), 'time');
  $$('[data-next]', form).forEach(b => b.addEventListener('click', () => { if (!b.disabled) show(S.step + 1); }));
  $$('[data-back]', form).forEach(b => b.addEventListener('click', () => show(S.step - 1)));

  /* friendly inline validation: only after a field was touched, or on submit */
  const MSG = {
    name: ['Bitte geben Sie Ihren Namen ein.', 'Please enter your name.'],
    tel: ['Bitte geben Sie eine Telefonnummer ein, unter der wir Sie erreichen.', 'Please enter a phone number we can reach you on.'],
    mail: ['Bitte prüfen Sie Ihre E-Mail-Adresse (z. B. name@beispiel.de).', 'Please check your email address (e.g. name@example.com).'],
    cons: ['Bitte stimmen Sie zu, damit wir Sie kontaktieren dürfen.', 'Please agree so that we may contact you.']
  };
  const checks = () => {
    const mail = S.channel === 'email';
    return [
      ['name', fName, $('#mName'), fName.value.trim().length > 1],
      mail ? ['mail', fMail, $('#mMail'), /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fMail.value.trim())] : ['tel', fTel, $('#mTel'), fTel.value.replace(/\D/g, '').length >= 6],
      ['cons', fCons, $('#mCons'), fCons.checked]
    ];
  };
  function validate(all) {
    let first = null;
    checks().forEach(([k, el, m, ok]) => {
      const showErr = !ok && (all || S.touched[k]);
      m.textContent = showErr ? I(MSG[k]) : '';
      el.setAttribute('aria-invalid', String(showErr));
      if (k === 'cons') m.classList.toggle('show', showErr); else el.closest('.fld').classList.toggle('err', showErr);
      if (!ok && !first) first = el;
    });
    return first;
  }
  [['name', fName], ['tel', fTel], ['mail', fMail]].forEach(([k, el]) => {
    el.addEventListener('blur', () => { if (el.value.trim()) S.touched[k] = true; validate(false); });
    el.addEventListener('input', () => { if (S.touched[k]) validate(false); });
  });
  fCons.addEventListener('change', () => { S.touched.cons = true; validate(false); });

  const timePhrase = () => ({ vormittag: L('am Vormittag', 'in the morning'), nachmittag: L('am Nachmittag', 'in the afternoon'), abend: L('am Abend', 'in the evening') })[S.time] || L('so bald wie möglich', 'as soon as possible');
  const channelPhrase = () => ({ rueckruf: L('Telefon', 'phone'), whatsapp: 'WhatsApp', email: L('E-Mail', 'email') })[S.channel] || L('Telefon', 'phone');
  const concernList = () => CONCERNS.filter(c => S.concerns.has(c[0])).map(c => lang === 'en' ? c[2] : c[1]).join(', ');
  function fillOk() {
    const name = fName.value.trim().split(/\s+/)[0] || '';
    $('#okTitle').textContent = L(`Danke, ${name}!`, `Thank you, ${name}!`);
    $('#okText').innerHTML = esc(L(`Wir melden uns per ${channelPhrase()} ${timePhrase()}`, `We will get back to you by ${channelPhrase()} ${timePhrase()}`)) + ` <span class="ph">${L('[zu bestätigen]', '[to be confirmed]')}</span>.`;
    const contact = S.channel === 'email' ? fMail.value.trim() : fTel.value.trim();
    const rows = [[L('Anliegen', 'Concern'), concernList()], [L('Kontakt', 'Contact'), lbl(CHANNELS.map(c => [c[0], c[1], c[2]]), S.channel) + ' · ' + contact], [L('Zeit', 'Time'), S.time ? lbl(TIMES, S.time) : L('Egal', 'Any time')]];
    if (fMsg.value.trim()) rows.push([L('Nachricht', 'Message'), fMsg.value.trim()]);
    $('#okSum').innerHTML = rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('');
    const full = fName.value.trim();
    const when = S.time && S.time !== 'egal' ? L(`Am besten erreichen Sie mich ${timePhrase()}.`, `The best time to reach me is ${timePhrase()}.`) : L('Ich bin zeitlich flexibel.', 'My schedule is flexible.');
    $('#okWa').href = waLink(L(`Hallo, ich bin ${full} und interessiere mich für ein Beratungsgespräch zu: ${concernList()}. ${when}`, `Hello, my name is ${full} and I would like a consultation about: ${concernList()}. ${when}`));
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (S.step !== 3) return;
    const bad = validate(true);
    if (bad) { bad.focus(); return; }
    fillOk(); show(4);
  });
  $('#okNew').addEventListener('click', () => {
    form.reset(); S.concerns.clear(); S.channel = ''; S.time = ''; S.touched = {};
    renderChoices(); navState(); validate(false); show(1);
  });

  /* ---------- FAQ accordion ---------- */
  $$('.qa .q').forEach(q => { const b = $('button', q), a = $('.a', q); a.inert = true; b.addEventListener('click', () => { const on = !q.classList.contains('open'); q.classList.toggle('open', on); b.setAttribute('aria-expanded', String(on)); a.inert = !on; }); });

  /* ---------- apply language ---------- */
  const burger = $('.burger'), mm = $('.mmenu');
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-en]').forEach(el => { if (el.dataset.de === undefined) el.dataset.de = el.innerHTML; el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.de; });
    ['alt', 'aria-label', 'placeholder'].forEach(a => $$(`[data-en-${a}]`).forEach(el => { const k = 'de' + a.replace(/-./g, m => m[1].toUpperCase()).replace(/^./, m => m.toUpperCase()); if (el.dataset[k] === undefined) el.dataset[k] = el.getAttribute(a) || ''; el.setAttribute(a, lang === 'en' ? el.getAttribute('data-en-' + a) : el.dataset[k]); }));
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('.lang-tog').forEach(b => { const o = lang === 'en' ? 'de' : 'en'; b.textContent = o.toUpperCase(); b.lang = o; b.setAttribute('aria-label', o === 'en' ? 'Switch to English' : 'Auf Deutsch wechseln'); });
    $$('[data-wa]').forEach(a => { a.href = waGeneral(); a.target = '_blank'; a.rel = 'noopener'; });
    burger.setAttribute('aria-label', document.body.classList.contains('menu-open') ? L('Menü schließen', 'Close menu') : L('Menü öffnen', 'Open menu'));
    $$('.sheet-x, .x').forEach(b => b.setAttribute('aria-label', L('Schließen', 'Close')));
    renderCards(); renderChoices(); navState(); progress(); validate(false);
    if (drItem) fillDrawer(drItem);
    if (S.step === 4) fillOk();
    store.set('sb-lang', lang);
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang === lang) return; lang = b.dataset.lang; applyLang(); }));

  /* ---------- reviews slider (phones): arrows + progress, touch swipe is native ---------- */
  const rvT = $('#rvTrack'), rvP = $('#rvPrev'), rvN = $('#rvNext'), rvG = $('#rvProg');
  function rvSync() {
    if (!rvT) return; const sw = rvT.scrollWidth, cw = rvT.clientWidth, max = sw - cw - 2;
    rvP.disabled = rvT.scrollLeft <= 2; rvN.disabled = rvT.scrollLeft >= max;
    rvG.style.width = (Math.min(1, cw / sw) * 100).toFixed(2) + '%'; rvG.style.left = (rvT.scrollLeft / sw * 100).toFixed(2) + '%';
  }
  if (rvT) {
    const stepR = () => { const f = $('figure', rvT); return f ? f.getBoundingClientRect().width + 12 : 300; };
    rvP.addEventListener('click', () => rvT.scrollBy({ left: -stepR(), behavior: reduce ? 'auto' : 'smooth' }));
    rvN.addEventListener('click', () => rvT.scrollBy({ left: stepR(), behavior: reduce ? 'auto' : 'smooth' }));
    rvT.addEventListener('scroll', () => requestAnimationFrame(rvSync), { passive: true });
    addEventListener('resize', rvSync); rvSync();
  }
  /* ---------- nav turns to frosted glass after ~80 px (sentinel + IntersectionObserver) ---------- */
  const navEl = $('.nav'), sent = $('#navSentinel');
  if (sent && 'IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => navEl.classList.toggle('glass', !e.isIntersecting && e.boundingClientRect.top < 0))).observe(sent);
  else addEventListener('scroll', () => navEl.classList.toggle('glass', scrollY > 80), { passive: true });
  /* one 44 px language toggle on touch sizes */
  $$('.lang-tog').forEach(b => b.addEventListener('click', () => { lang = lang === 'en' ? 'de' : 'en'; applyLang(); }));
  /* ---------- menu + legal ---------- */
  function openMenu() { document.body.classList.add('menu-open'); burger.setAttribute('aria-expanded', 'true'); mm.setAttribute('aria-hidden', 'false'); lock(true); burger.setAttribute('aria-label', L('Menü schließen', 'Close menu')); }
  function closeMenu() { if (!document.body.classList.contains('menu-open')) return; document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); mm.setAttribute('aria-hidden', 'true'); lock(false); burger.setAttribute('aria-label', L('Menü öffnen', 'Open menu')); }
  burger.addEventListener('click', () => document.body.classList.contains('menu-open') ? closeMenu() : openMenu());
  const sheet = $('#legalSheet');
  function openLegal(k) { $$('.doc-legal', sheet).forEach(d => d.classList.toggle('on', d.dataset.doc === k)); closeMenu(); closeDrawer(); sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); $('.sheet-in', sheet).scrollTop = 0; lock(true); setTimeout(() => $('.sheet-x', sheet).focus(), 50); }
  function closeLegal() { if (!sheet.classList.contains('open')) return; sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); lock(false); }
  $('.sheet-x', sheet).addEventListener('click', closeLegal);
  sheet.addEventListener('click', e => { if (e.target === sheet) closeLegal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); closeLegal(); closeDrawer(); } });

  /* ---------- in-page links; "#anfrage" scrolls to the form and focuses step 1 ---------- */
  function toForm() {
    if (S.step === 4) { /* keep the thank-you state */ }
    else if (S.step !== 1) show(1, false);
    go(form, () => { const t = S.step === 4 ? $('#okTitle') : $('#chipsConcern .chip'); if (t) t.focus({ preventScroll: true }); });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href');
    if (h === '#impressum' || h === '#datenschutz') { e.preventDefault(); openLegal(h.slice(1)); return; }
    if (h.length < 2) { e.preventDefault(); closeMenu(); if (lenis) lenis.scrollTo(0); else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
    const t = document.getElementById(h.slice(1)); if (!t) return;
    e.preventDefault();
    if (a.dataset.chip && S.step !== 4) { S.concerns.add(a.dataset.chip); renderChoices(); navState(); }
    const run = () => (h === '#anfrage' ? toForm() : go(t));
    if (a.closest('.mmenu')) { closeMenu(); setTimeout(run, 60); } else run();
  });
  if (location.hash === '#impressum' || location.hash === '#datenschutz') openLegal(location.hash.slice(1));

  /* ---------- one gentle reveal: opacity + 12px, once ---------- */
  const rv = $$('[data-rv]');
  if (reduce || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); rv.forEach(el => io.observe(el)); }

  /* ---------- mobile sticky bar: after the hero CTA, hidden over the contact block and footer ---------- */
  const mbar = $('.mbar'), heroCtas = $('.hero .ctas'), kontakt = $('#kontakt'), foot = $('.foot');
  let tick = false;
  function ui() {
    tick = false;
    const hc = heroCtas.getBoundingClientRect(), kt = kontakt.getBoundingClientRect(), ft = foot.getBoundingClientRect();
    const overForm = kt.top < innerHeight * .85 && kt.bottom > 0;
    mbar.classList.toggle('show', hc.bottom < 0 && !overForm && ft.top > innerHeight * .9);
  }
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(ui); } }, { passive: true });
  addEventListener('resize', () => { if (!tick) { tick = true; requestAnimationFrame(ui); } });

  /* ---------- data-hero-safe: AA contrast of the hero text against the actual photo (desktop layout only) ---------- */
  const relLum = (r, g, b) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  function heroCheck() {
    const box = $('[data-hero-safe]'), hero = $('#hero'), img = $('.hero-pic img');
    if (!box || !img || getComputedStyle($('.hero-pic')).position !== 'absolute' || !img.complete || !img.naturalWidth) return; /* only the desktop layout puts text on the photo */
    const pr = $('.hero-pic').getBoundingClientRect(), W = Math.round(pr.width / 4), H = Math.round(pr.height / 4);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true });
    const iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
    const pos = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    cx.drawImage(img, (W - dw) * pos[0], (H - dh) * pos[1], dw, dh);
    let worst = 99; const details = [], ub = [1e9, 1e9, -1e9, -1e9];  /* union of the measured text, for the busyness value */
    try {
      $$('.label, h1, .sub, .tlink', box).forEach(el => {
        if (!el.getBoundingClientRect().width || !/rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(el).backgroundColor)) return;
        const r = el.getBoundingClientRect(), x0 = Math.max(0, Math.floor((r.left - pr.left) / 4)), y0 = Math.max(0, Math.floor((r.top - pr.top) / 4));
        const w = Math.max(1, Math.min(W - x0, Math.ceil(r.width / 4))), h = Math.max(1, Math.min(H - y0, Math.ceil(r.height / 4)));
        const d = cx.getImageData(x0, y0, w, h).data, lums = [];
        for (let i = 0; i < d.length; i += 4) lums.push(relLum(d[i], d[i + 1], d[i + 2]));
        lums.sort((a, b) => a - b);
        const tc = getComputedStyle(el).color.match(/[\d.]+/g).map(Number), tlum = relLum(tc[0], tc[1], tc[2]);
        const bg = lums[Math.floor(lums.length * .05)], ratio = (Math.max(bg, tlum) + .05) / (Math.min(bg, tlum) + .05);
        const big = parseFloat(getComputedStyle(el).fontSize) >= 24, need = big ? 3 : 4.5;
        details.push((el.className || el.tagName.toLowerCase()) + ' ' + ratio.toFixed(2)); worst = Math.min(worst, ratio / need);
        if (!el.classList.contains('tlink')) { ub[0] = Math.min(ub[0], r.left); ub[1] = Math.min(ub[1], r.top); ub[2] = Math.max(ub[2], r.right); ub[3] = Math.max(ub[3], r.bottom); }
      });
      const r = ub[2] > ub[0] ? { left: ub[0], top: ub[1], width: ub[2] - ub[0], height: ub[3] - ub[1] } : box.getBoundingClientRect(), x0 = Math.max(0, Math.floor((r.left - pr.left) / 4)), y0 = Math.max(0, Math.floor((r.top - pr.top) / 4));
      const d = cx.getImageData(x0, y0, Math.max(1, Math.min(W - x0, Math.ceil(r.width / 4))), Math.max(1, Math.min(H - y0, Math.ceil(r.height / 4)))).data;
      let n = 0, m = 0, q = 0; for (let i = 0; i < d.length; i += 4) { const l = relLum(d[i], d[i + 1], d[i + 2]); n++; m += l; q += l * l; }
      m /= n; hero.dataset.heroBusy = Math.sqrt(Math.max(0, q / n - m * m)).toFixed(3);
    } catch (e) { box.dataset.heroSafe = 'unknown'; return; }
    box.dataset.heroSafe = worst >= 1 ? 'pass' : 'fail';
    hero.dataset.heroContrast = details.join(' · ');
    if (worst < 1) console.warn('[hero-safe] hero text contrast below AA on the current photo:', details.join(' · '), '- regenerate the image with a calmer left side (no overlay).');
    else if (+hero.dataset.heroBusy > .12) console.warn('[hero-safe] contrast passes, but the left side of the photo is busy (spread ' + hero.dataset.heroBusy + '); regenerate the image rather than adding an overlay.');
  }

  /* ---------- init ---------- */
  steps.forEach(s => { const on = s.classList.contains('on'); s.inert = !on; s.setAttribute('aria-hidden', String(!on)); });
  applyLang(); ui();
  const himg = $('.hero-pic img');
  const runCheck = () => { if (document.fonts && document.fonts.ready) document.fonts.ready.then(heroCheck); else heroCheck(); };
  if (himg.complete && himg.naturalWidth) runCheck();
  himg.addEventListener('load', runCheck); /* also covers the bundled file, where the src is filled in later */
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(heroCheck, 200); });
})();
