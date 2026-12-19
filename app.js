'use strict';
/* Gitarren-Griffbrett – Noten, Tonleitern, Pentatoniken und Akkorde */

// ---------- Musik-Daten ----------
const NAMES = {
  en: { sharp: ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],
        flat:  ['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'] },
  de: { sharp: ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','H'],
        flat:  ['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B','H'] }
};
const IV = ['1','♭2','2','♭3','3','4','♭5','5','♭6','6','♭7','7'];

const SCALES = {
  major:      { iv: [0,2,4,5,7,9,11], de: 'Dur (Ionisch)', en: 'Major (Ionian)' },
  minor:      { iv: [0,2,3,5,7,8,10], de: 'Natürliches Moll (Äolisch)', en: 'Natural minor (Aeolian)' },
  harmMinor:  { iv: [0,2,3,5,7,8,11], de: 'Harmonisches Moll', en: 'Harmonic minor' },
  melMinor:   { iv: [0,2,3,5,7,9,11], de: 'Melodisches Moll', en: 'Melodic minor' },
  dorian:     { iv: [0,2,3,5,7,9,10], de: 'Dorisch', en: 'Dorian' },
  phrygian:   { iv: [0,1,3,5,7,8,10], de: 'Phrygisch', en: 'Phrygian' },
  lydian:     { iv: [0,2,4,6,7,9,11], de: 'Lydisch', en: 'Lydian' },
  mixolydian: { iv: [0,2,4,5,7,9,10], de: 'Mixolydisch', en: 'Mixolydian' },
  locrian:    { iv: [0,1,3,5,6,8,10], de: 'Lokrisch', en: 'Locrian' },
  phrygDom:   { iv: [0,1,4,5,7,8,10], de: 'Phrygisch-Dominant', en: 'Phrygian dominant' },
  blues:      { iv: [0,3,5,6,7,10],   de: 'Blues-Tonleiter', en: 'Blues scale' },
  wholeTone:  { iv: [0,2,4,6,8,10],   de: 'Ganztonleiter', en: 'Whole tone' },
  chromatic:  { iv: [0,1,2,3,4,5,6,7,8,9,10,11], de: 'Chromatisch', en: 'Chromatic' }
};

const PENTAS = {
  minor:      { iv: [0,3,5,7,10], base: [0,3,5,7,10], de: 'Moll-Pentatonik', en: 'Minor pentatonic' },
  major:      { iv: [0,2,4,7,9],  base: [0,2,4,7,9],  de: 'Dur-Pentatonik', en: 'Major pentatonic' },
  minorBlues: { iv: [0,3,5,6,7,10], base: [0,3,5,7,10], de: 'Moll-Pentatonik + Blue Note (♭5)', en: 'Minor pentatonic + blue note (♭5)' },
  majorBlues: { iv: [0,2,3,4,7,9],  base: [0,2,4,7,9],  de: 'Dur-Pentatonik + Blue Note (♭3)', en: 'Major pentatonic + blue note (♭3)' }
};

// [Halbtöne, Bezeichnung]
const CHORDS = {
  maj:   { sym: '',       t: [[0,'1'],[4,'3'],[7,'5']], de: 'Dur', en: 'Major' },
  min:   { sym: 'm',      t: [[0,'1'],[3,'♭3'],[7,'5']], de: 'Moll', en: 'Minor' },
  p5:    { sym: '5',      t: [[0,'1'],[7,'5']], de: 'Powerchord', en: 'Power chord' },
  dom7:  { sym: '7',      t: [[0,'1'],[4,'3'],[7,'5'],[10,'♭7']], de: 'Dominantseptakkord', en: 'Dominant 7th' },
  maj7:  { sym: 'maj7',   t: [[0,'1'],[4,'3'],[7,'5'],[11,'7']], de: 'Major-Septakkord', en: 'Major 7th' },
  min7:  { sym: 'm7',     t: [[0,'1'],[3,'♭3'],[7,'5'],[10,'♭7']], de: 'Moll-Septakkord', en: 'Minor 7th' },
  mMaj7: { sym: 'm(maj7)',t: [[0,'1'],[3,'♭3'],[7,'5'],[11,'7']], de: 'Moll mit großer Septime', en: 'Minor major 7th' },
  six:   { sym: '6',      t: [[0,'1'],[4,'3'],[7,'5'],[9,'6']], de: 'Sextakkord', en: 'Sixth' },
  min6:  { sym: 'm6',     t: [[0,'1'],[3,'♭3'],[7,'5'],[9,'6']], de: 'Moll-Sextakkord', en: 'Minor sixth' },
  sus2:  { sym: 'sus2',   t: [[0,'1'],[2,'2'],[7,'5']], de: 'Sus2', en: 'Suspended 2nd' },
  sus4:  { sym: 'sus4',   t: [[0,'1'],[5,'4'],[7,'5']], de: 'Sus4', en: 'Suspended 4th' },
  sus7:  { sym: '7sus4',  t: [[0,'1'],[5,'4'],[7,'5'],[10,'♭7']], de: 'Septakkord sus4', en: '7th suspended 4th' },
  add9:  { sym: 'add9',   t: [[0,'1'],[4,'3'],[7,'5'],[14,'9']], de: 'Dur add9', en: 'Add 9' },
  madd9: { sym: 'm(add9)',t: [[0,'1'],[3,'♭3'],[7,'5'],[14,'9']], de: 'Moll add9', en: 'Minor add 9' },
  nine:  { sym: '9',      t: [[0,'1'],[4,'3'],[7,'5'],[10,'♭7'],[14,'9']], de: 'Nonenakkord', en: 'Dominant 9th' },
  maj9:  { sym: 'maj9',   t: [[0,'1'],[4,'3'],[7,'5'],[11,'7'],[14,'9']], de: 'Major-Nonenakkord', en: 'Major 9th' },
  min9:  { sym: 'm9',     t: [[0,'1'],[3,'♭3'],[7,'5'],[10,'♭7'],[14,'9']], de: 'Moll-Nonenakkord', en: 'Minor 9th' },
  dim:   { sym: 'dim',    t: [[0,'1'],[3,'♭3'],[6,'♭5']], de: 'Vermindert', en: 'Diminished' },
  dim7:  { sym: 'dim7',   t: [[0,'1'],[3,'♭3'],[6,'♭5'],[9,'𝄫7']], de: 'Vermindert 7', en: 'Diminished 7th' },
  m7b5:  { sym: 'm7♭5',   t: [[0,'1'],[3,'♭3'],[6,'♭5'],[10,'♭7']], de: 'Halbvermindert', en: 'Half-diminished' },
  aug:   { sym: '+',      t: [[0,'1'],[4,'3'],[8,'♯5']], de: 'Übermäßig', en: 'Augmented' }
};

// MIDI-Nummern von der tiefsten zur höchsten Saite
const TUNINGS = [
  { id: 'std',     de: 'Standard E',             en: 'Standard E',          n: [40,45,50,55,59,64] },
  { id: 'dropd',   de: 'Drop D',                 en: 'Drop D',              n: [38,45,50,55,59,64] },
  { id: 'eb',      de: 'E♭-Standard (½ tiefer)', en: 'E♭ Standard (½ down)', n: [39,44,49,54,58,63] },
  { id: 'dstd',    de: 'D-Standard (1 Ton tiefer)', en: 'D Standard (1 down)', n: [38,43,48,53,57,62] },
  { id: 'dropcs',  de: 'Drop C♯',                en: 'Drop C♯',             n: [37,44,49,54,58,63] },
  { id: 'dropc',   de: 'Drop C',                 en: 'Drop C',              n: [36,43,48,53,57,62] },
  { id: 'cstd',    de: 'C-Standard',             en: 'C Standard',          n: [36,41,46,51,55,60] },
  { id: 'bstd',    de: 'H-Standard',             en: 'B Standard',          n: [35,40,45,50,54,59] },
  { id: 'dropb',   de: 'Drop H',                 en: 'Drop B',              n: [35,42,47,52,56,61] },
  { id: 'ddropd',  de: 'Double Drop D',          en: 'Double Drop D',       n: [38,45,50,55,59,62] },
  { id: 'dadgad',  de: 'DADGAD',                 en: 'DADGAD',              n: [38,45,50,55,57,62] },
  { id: 'openg',   de: 'Open G',                 en: 'Open G',              n: [38,43,50,55,59,62] },
  { id: 'opend',   de: 'Open D',                 en: 'Open D',              n: [38,45,50,54,57,62] },
  { id: 'opene',   de: 'Open E',                 en: 'Open E',              n: [40,47,52,56,59,64] },
  { id: 'opena',   de: 'Open A',                 en: 'Open A',              n: [40,45,52,57,61,64] },
  { id: 'openc',   de: 'Open C',                 en: 'Open C',              n: [36,43,48,55,60,64] },
  { id: 'opendm',  de: 'Open D-Moll',            en: 'Open D minor',        n: [38,45,50,53,57,62] },
  { id: 'allfour', de: 'Quarten (E A D G C F)',  en: 'All fourths',         n: [40,45,50,55,60,65] },
  { id: 'std7',    de: '7-Saiter Standard',      en: '7-string standard',   n: [35,40,45,50,55,59,64] },
  { id: 'drop7a',  de: '7-Saiter Drop A',        en: '7-string Drop A',     n: [33,40,45,50,55,59,64] },
  { id: 'std8',    de: '8-Saiter Standard',      en: '8-string standard',   n: [30,35,40,45,50,55,59,64] },
  { id: 'bass4',   de: 'Bass 4-saitig (E A D G)', en: 'Bass 4-string (E A D G)', n: [28,33,38,43] },
  { id: 'bass5',   de: 'Bass 5-saitig (H E A D G)', en: 'Bass 5-string (B E A D G)', n: [23,28,33,38,43] },
  { id: 'uke',     de: 'Ukulele (G C E A)',      en: 'Ukulele (G C E A)',   n: [67,60,64,69] }
];

// ---------- Texte ----------
const T = {
  de: {
    appName: 'Gitarren-Griffbrett', install: 'Installieren', settings: 'Einstellungen', tuning: 'Stimmung',
    layerNotes: 'Alle Noten', layerScale: 'Tonleiter', layerPenta: 'Pentatonik', layerChord: 'Akkord',
    key: 'Tonart', scale: 'Tonleiter', pentatonic: 'Pentatonik', position: 'Position', root: 'Grundton', chord: 'Akkord',
    highlightNote: 'Note hervorheben', allNotes: 'Alle', allPos: 'Ganzes Griffbrett', box: 'Box',
    language: 'Sprache', accidentals: 'Vorzeichen', accAuto: 'Automatisch (nach Tonart)', accSharp: 'Kreuz (♯)', accFlat: 'Be (♭)',
    labels: 'Beschriftung', labNote: 'Notennamen', labInterval: 'Intervalle', frets: 'Anzahl Bünde',
    orientation: 'Ausrichtung', orAuto: 'Automatisch', orH: 'Waagerecht', orV: 'Senkrecht',
    lefty: 'Linkshänder', sound: 'Ton beim Antippen', customTunings: 'Eigene Stimmungen',
    addTuning: '+ Neue Stimmung anlegen', name: 'Name', strings: 'Saiten', ctHint: 'Von der tiefsten zur höchsten Saite:',
    save: 'Speichern', close: 'Fertig', del: 'Löschen', noCustom: 'Noch keine eigenen Stimmungen.',
    custom: 'Eigene', tones: 'Töne', intervals: 'Intervalle', hintEmpty: 'Tippe oben auf „Alle Noten“, „Tonleiter“, „Pentatonik“ oder „Akkord“, um sie auf dem Griffbrett anzuzeigen. Mehrere gleichzeitig sind möglich.',
    string: 'Saite', fret: 'Bund', open: 'leer', defaultName: 'Meine Stimmung', board: 'Griffbrett'
  },
  en: {
    appName: 'Guitar Fretboard', install: 'Install', settings: 'Settings', tuning: 'Tuning',
    layerNotes: 'All notes', layerScale: 'Scale', layerPenta: 'Pentatonic', layerChord: 'Chord',
    key: 'Key', scale: 'Scale', pentatonic: 'Pentatonic', position: 'Position', root: 'Root', chord: 'Chord',
    highlightNote: 'Highlight note', allNotes: 'All', allPos: 'Whole neck', box: 'Box',
    language: 'Language', accidentals: 'Accidentals', accAuto: 'Automatic (by key)', accSharp: 'Sharps (♯)', accFlat: 'Flats (♭)',
    labels: 'Labels', labNote: 'Note names', labInterval: 'Intervals', frets: 'Number of frets',
    orientation: 'Orientation', orAuto: 'Automatic', orH: 'Horizontal', orV: 'Vertical',
    lefty: 'Left-handed', sound: 'Play sound on tap', customTunings: 'Custom tunings',
    addTuning: '+ Add new tuning', name: 'Name', strings: 'Strings', ctHint: 'From lowest to highest string:',
    save: 'Save', close: 'Done', del: 'Delete', noCustom: 'No custom tunings yet.',
    custom: 'Custom', tones: 'Notes', intervals: 'Intervals', hintEmpty: 'Tap “All notes”, “Scale”, “Pentatonic” or “Chord” above to show them on the fretboard. You can combine several.',
    string: 'String', fret: 'Fret', open: 'open', defaultName: 'My tuning', board: 'Fretboard'
  }
};

// ---------- Zustand ----------
const DEFAULTS = {
  lang: 'de', acc: 'auto', labels: 'note', frets: 15, orient: 'auto', lefty: false, sound: true,
  tuning: 'std', layers: { notes: false, scale: true, penta: false, chord: false },
  scaleRoot: 9, scaleType: 'minor', pentaRoot: 9, pentaType: 'minor', pentaBox: 'all',
  chordRoot: 9, chordType: 'min', noteFocus: 'all', custom: []
};
const KEY = 'gg-state-v2';
let S;
try { S = Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY) || '{}')); }
catch { S = Object.assign({}, DEFAULTS); }
S.layers = Object.assign({}, DEFAULTS.layers, S.layers);
if (!Array.isArray(S.custom)) S.custom = [];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

const $ = q => document.querySelector(q);
const $$ = q => [...document.querySelectorAll(q)];
const t = k => (T[S.lang] && T[S.lang][k]) || T.de[k] || k;
const mod = n => ((n % 12) + 12) % 12;

// ---------- Notennamen ----------
const FLAT_MAJOR_KEYS = new Set([5,10,3,8,1,6]); // F, B♭, E♭, A♭, D♭, G♭
function useFlats() {
  if (S.acc === 'sharp') return false;
  if (S.acc === 'flat') return true;
  // Automatisch: nach der Tonart der obersten aktiven Ebene
  let root = null, minorish = false;
  if (S.layers.chord) { root = S.chordRoot; const c = CHORDS[S.chordType]; minorish = c.t.some(x => x[0] === 3); }
  else if (S.layers.penta) { root = S.pentaRoot; minorish = PENTAS[S.pentaType].iv.includes(3) && !PENTAS[S.pentaType].iv.includes(4); }
  else if (S.layers.scale) { root = S.scaleRoot; const iv = SCALES[S.scaleType].iv; minorish = iv.includes(3) && !iv.includes(4); }
  if (root === null) return false;
  const major = minorish ? mod(root + 3) : root;
  return FLAT_MAJOR_KEYS.has(major);
}
let FLATS = false;
const nn = pc => NAMES[S.lang][FLATS ? 'flat' : 'sharp'][mod(pc)];
// Grundton-Auswahl zeigt beide Schreibweisen
const rootLabel = pc => {
  const a = NAMES[S.lang].sharp[pc], b = NAMES[S.lang].flat[pc];
  return a === b ? a : `${a} / ${b}`;
};
const midiName = m => NAMES[S.lang].sharp[mod(m)] + (Math.floor(m / 12) - 1);

// ---------- Stimmungen ----------
function allTunings() {
  return TUNINGS.concat(S.custom.map(c => ({ id: c.id, de: c.name, en: c.name, n: c.n, custom: true })));
}
function currentTuning() {
  return allTunings().find(x => x.id === S.tuning) || TUNINGS[0];
}
const tuningNotes = tu => tu.n.map(m => NAMES[S.lang].sharp[mod(m)]).join(' ');

// ---------- Pentatonik-Boxen ----------
// Je Saite zwei Töne, aufsteigend durch die Tonleiter. Ergibt "string:fret"-Menge.
function pentaBoxPositions(boxIdx) {
  const p = PENTAS[S.pentaType], tu = currentTuning().n, N = S.frets;
  const base = p.base, root = S.pentaRoot;
  const set = new Set(base.map(i => mod(root + i)));
  const nextUp = x => { do { x++; } while (!set.has(mod(x))); return x; };
  const result = new Set();
  const order = tu.map((m, i) => i).sort((a, b) => tu[a] - tu[b]); // tiefste zuerst
  const low = order[0];
  const first = tu[low] + mod(root + base[boxIdx] - tu[low]);
  for (const shift of [0, 12, -12]) {
    const start = first + shift;
    const startFret = start - tu[low];
    if (startFret < 0 || startFret > N) continue;
    const pts = [];
    let pitch = start;
    for (const s of order) {
      for (let k = 0; k < 2; k++) {
        const f = pitch - tu[s];
        pts.push([s, f]);
        pitch = nextUp(pitch);
      }
    }
    if (pts.some(([, f]) => f < 0)) continue;
    // Blue Notes innerhalb des Fensters ergänzen
    const extra = p.iv.filter(i => !base.includes(i)).map(i => mod(root + i));
    if (extra.length) {
      for (const s of order) {
        const fs = pts.filter(x => x[0] === s).map(x => x[1]);
        const lo = Math.min(...fs), hi = Math.max(...fs);
        for (let f = lo; f <= hi; f++) if (extra.includes(mod(tu[s] + f))) pts.push([s, f]);
      }
    }
    pts.forEach(([s, f]) => { if (f >= 0 && f <= N) result.add(s + ':' + f); });
  }
  return result;
}

// ---------- Ebenen ----------
function computeLayers() {
  const L = [];
  if (S.layers.chord) {
    const c = CHORDS[S.chordType];
    const map = new Map(c.t.map(([s, l]) => [mod(S.chordRoot + s), l]));
    L.push({ key: 'chord', root: S.chordRoot, has: (s, f, pc) => map.has(pc), label: pc => map.get(pc) });
  }
  if (S.layers.penta) {
    const p = PENTAS[S.pentaType];
    const pcs = new Set(p.iv.map(i => mod(S.pentaRoot + i)));
    const box = S.pentaBox === 'all' ? null : pentaBoxPositions(+S.pentaBox);
    L.push({ key: 'penta', root: S.pentaRoot,
      has: (s, f, pc) => pcs.has(pc) && (!box || box.has(s + ':' + f)),
      label: pc => IV[mod(pc - S.pentaRoot)] });
  }
  if (S.layers.scale) {
    const pcs = new Set(SCALES[S.scaleType].iv.map(i => mod(S.scaleRoot + i)));
    L.push({ key: 'scale', root: S.scaleRoot, has: (s, f, pc) => pcs.has(pc), label: pc => IV[mod(pc - S.scaleRoot)] });
  }
  if (S.layers.notes) {
    const focus = S.noteFocus === 'all' ? null : +S.noteFocus;
    L.push({ key: 'notes', root: focus, has: (s, f, pc) => focus === null || pc === focus, label: pc => nn(pc) });
  }
  return L;
}

// ---------- Griffbrett zeichnen ----------
const SVGNS = 'http://www.w3.org/2000/svg';
function el(name, attrs, parent, text) {
  const e = document.createElementNS(SVGNS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text !== undefined) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
function isVertical() {
  if (S.orient === 'v') return true;
  if (S.orient === 'h') return false;
  return window.innerWidth < 700 && window.innerHeight > window.innerWidth;
}

function render() {
  FLATS = useFlats();
  const svg = $('#board');
  svg.innerHTML = '';
  const tu = currentTuning().n;
  const NS = tu.length, N = S.frets;
  const vert = isVertical();
  const wrap = $('#boardWrap');
  wrap.classList.toggle('vertical', vert);

  // Bundpositionen: Mischung aus realer Mensur und gleichmäßigem Abstand
  const real = k => 1 - Math.pow(2, -k / 12);
  const pos = k => 0.55 * (k / N) + 0.45 * (real(k) / real(N));

  const availW = Math.max(280, wrap.clientWidth || window.innerWidth);
  const openSpace = 42;
  let strGap, neckLen, alongStart, crossStart;
  if (vert) {
    strGap = Math.max(34, Math.min(62, (availW - 34) / NS));
    neckLen = Math.max(N * 50, 480);
    alongStart = 24; crossStart = 26 + strGap / 2;
  } else {
    strGap = 38;
    alongStart = 30;
    neckLen = Math.max(availW - alongStart - openSpace - 14, N * 50);
    crossStart = 6 + strGap / 2;
  }
  const crossLen = (NS - 1) * strGap;
  const alongTotal = alongStart + openSpace + neckLen + 14;
  const crossTotal = crossStart + crossLen + strGap / 2 + (vert ? 6 : 24);
  const W = vert ? crossTotal : alongTotal;
  const H = vert ? alongTotal : crossTotal;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);

  const along = k => openSpace + neckLen * pos(k);             // Bundstäbchen k (0 = Sattel)
  const mid = f => f === 0 ? openSpace * 0.5 : (along(f - 1) + along(f)) / 2;
  // waagerecht: hohe Saite oben; senkrecht: tiefe Saite links
  const strRow = s => vert ? s : (NS - 1 - s);
  const flipCross = vert && S.lefty, flipAlong = !vert && S.lefty;
  const P = (a, b) => {
    const aa = alongStart + (flipAlong ? (openSpace + neckLen - a) : a);
    const cc = crossStart + (flipCross ? (NS - 1 - b) : b) * strGap;
    return vert ? [cc, aa] : [aa, cc];
  };
  const line = (a1, b1, a2, b2, cls, extra) => {
    const [x1, y1] = P(a1, b1), [x2, y2] = P(a2, b2);
    return el('line', Object.assign({ x1, y1, x2, y2, class: cls }, extra || {}), svg);
  };
  const rectAB = (a1, b1, a2, b2, attrs, parent) => {
    const [x1, y1] = P(a1, b1), [x2, y2] = P(a2, b2);
    return el('rect', Object.assign({ x: Math.min(x1, x2), y: Math.min(y1, y2), width: Math.abs(x2 - x1), height: Math.abs(y2 - y1) }, attrs), parent || svg);
  };

  // Holz
  rectAB(along(0), -0.5, along(N), NS - 0.5, { class: 'wood', rx: 3 });
  // Einlagen
  const single = [3,5,7,9,15,17,19,21];
  for (let f = 1; f <= N; f++) {
    const spots = f % 12 === 0 ? [(NS - 1) * 0.25, (NS - 1) * 0.75] : single.includes(f) ? [(NS - 1) / 2] : [];
    spots.forEach(b => { const [x, y] = P(mid(f), b); el('circle', { cx: x, cy: y, r: 6, class: 'inlay' }, svg); });
  }
  // Bundstäbchen
  for (let k = 0; k <= N; k++) line(along(k), -0.5, along(k), NS - 0.5, k === 0 ? 'nut' : 'fret');
  // Bundnummern
  const marked = [3,5,7,9,12,15,17,19,21,24];
  for (let f = 0; f <= N; f++) {
    const a = mid(f);
    let x, y;
    if (vert) { const p = P(a, 0); x = 12; y = p[1] + 4; }
    else { const p = P(a, NS - 1); x = p[0]; y = p[1] + strGap / 2 + 17; }
    el('text', { x, y, class: 'fretNum' + (marked.includes(f) ? ' strong' : '') }, svg, f);
  }
  // Saiten
  const lo = Math.min(...tu), hi = Math.max(...tu);
  for (let s = 0; s < NS; s++) {
    const b = strRow(s);
    const thick = 0.9 + 2.3 * (hi - tu[s]) / ((hi - lo) || 1);
    line(along(0), b, along(N), b, 'string', { 'stroke-width': thick.toFixed(2) });
    const p = P(0, b);
    const [lx, ly] = vert ? [p[0], 15] : [flipAlong ? W - 14 : 14, p[1] + 4];
    el('text', { x: lx, y: ly, class: 'strName' }, svg, nn(tu[s]));
  }

  // Punkte
  const layers = computeLayers();
  const fw = along(N) - along(N - 1);
  const r = Math.max(9, Math.min(15, strGap * 0.4, fw * 0.42));
  for (let s = 0; s < NS; s++) {
    const b = strRow(s);
    for (let f = 0; f <= N; f++) {
      const pc = mod(tu[s] + f);
      rectAB(f === 0 ? 0 : along(f - 1), b - 0.5, f === 0 ? openSpace : along(f), b + 0.5, { class: 'hit', 'data-s': s, 'data-f': f });
      const hits = layers.filter(L => L.has(s, f, pc));
      if (!hits.length) continue;
      const [x, y] = P(mid(f), b);
      const top = hits[0];
      const isRoot = top.root !== null && pc === top.root;
      const g = el('g', { class: `dot L-${top.key}${isRoot ? ' root' : ''}`, 'data-s': s, 'data-f': f }, svg);
      if (hits[1]) el('circle', { cx: x, cy: y, r: r + 2.5, class: `ring R-${hits[1].key}` }, g);
      el('circle', { cx: x, cy: y, r: top.key === 'notes' && !isRoot ? r * 0.9 : r, class: 'fill' }, g);
      const label = S.labels === 'interval' && top.key !== 'notes' ? top.label(pc) : nn(pc);
      el('text', { x, y, class: 'dotTxt' + (label.length > 2 ? ' tiny' : '') }, g, label);
    }
  }
  renderInfo(layers);
}

// ---------- Info ----------
function renderInfo(layers) {
  const box = $('#info');
  box.innerHTML = '';
  const tu = currentTuning();
  const head = document.createElement('p');
  head.className = 'muted';
  head.textContent = `${t('tuning')}: ${tu[S.lang]} (${tuningNotes(tu)})`;
  if (!layers.length) {
    const p = document.createElement('p'); p.textContent = t('hintEmpty'); box.appendChild(p);
    box.appendChild(head); return;
  }
  const add = (cls, title, notes, ivs) => {
    const d = document.createElement('div'); d.className = 'infoItem';
    const h = document.createElement('h3'); h.innerHTML = `<i class="sw sw-${cls}"></i>`; h.append(title); d.appendChild(h);
    const p1 = document.createElement('p'); p1.innerHTML = `<b>${t('tones')}:</b> `; p1.append(notes.join(' – ')); d.appendChild(p1);
    if (ivs) { const p2 = document.createElement('p'); p2.innerHTML = `<b>${t('intervals')}:</b> `; p2.append(ivs.join(' – ')); d.appendChild(p2); }
    box.appendChild(d);
  };
  if (S.layers.chord) {
    const c = CHORDS[S.chordType];
    add('chord', `${nn(S.chordRoot)}${c.sym} – ${c[S.lang]}`, c.t.map(x => nn(S.chordRoot + x[0])), c.t.map(x => x[1]));
  }
  if (S.layers.penta) {
    const p = PENTAS[S.pentaType];
    const pos = S.pentaBox === 'all' ? '' : ` · ${t('box')} ${+S.pentaBox + 1}`;
    add('penta', `${nn(S.pentaRoot)} ${p[S.lang]}${pos}`, p.iv.map(i => nn(S.pentaRoot + i)), p.iv.map(i => IV[i]));
  }
  if (S.layers.scale) {
    const sc = SCALES[S.scaleType];
    add('scale', `${nn(S.scaleRoot)} ${sc[S.lang]}`, sc.iv.map(i => nn(S.scaleRoot + i)), sc.iv.map(i => IV[i]));
  }
  if (S.layers.notes) {
    const title = S.noteFocus === 'all' ? t('layerNotes') : `${t('highlightNote')}: ${nn(+S.noteFocus)}`;
    const d = document.createElement('div'); d.className = 'infoItem';
    const h = document.createElement('h3'); h.innerHTML = '<i class="sw sw-notes"></i>'; h.append(title); d.appendChild(h);
    box.appendChild(d);
  }
  box.appendChild(head);
}

// ---------- Bedienelemente ----------
function fillSelect(sel, items, value) {
  sel.innerHTML = '';
  items.forEach(([v, label]) => sel.add(new Option(label, v)));
  sel.value = String(value);
  if (sel.selectedIndex < 0) sel.selectedIndex = 0;
}
function buildControls() {
  document.documentElement.lang = S.lang;
  document.title = t('appName');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.i18nAria)));
  $('#board').setAttribute('aria-label', t('board'));

  const roots = [...Array(12).keys()].map(i => [i, rootLabel(i)]);
  fillSelect($('#scaleRoot'), roots, S.scaleRoot);
  fillSelect($('#pentaRoot'), roots, S.pentaRoot);
  fillSelect($('#chordRoot'), roots, S.chordRoot);
  fillSelect($('#noteFocus'), [['all', t('allNotes')]].concat(roots), S.noteFocus);
  fillSelect($('#scaleType'), Object.entries(SCALES).map(([k, v]) => [k, v[S.lang]]), S.scaleType);
  fillSelect($('#pentaType'), Object.entries(PENTAS).map(([k, v]) => [k, v[S.lang]]), S.pentaType);
  fillSelect($('#pentaBox'), [['all', t('allPos')]].concat([0,1,2,3,4].map(i => [i, `${t('box')} ${i + 1}`])), S.pentaBox);
  fillSelect($('#chordType'), Object.entries(CHORDS).map(([k, v]) => [k, `${v.sym || (S.lang === 'de' ? 'Dur' : 'maj')} – ${v[S.lang]}`]), S.chordType);

  const tsel = $('#tuning');
  tsel.innerHTML = '';
  const gStd = document.createElement('optgroup'); gStd.label = t('tuning');
  TUNINGS.forEach(x => gStd.appendChild(new Option(`${x[S.lang]} – ${tuningNotes(x)}`, x.id)));
  tsel.appendChild(gStd);
  if (S.custom.length) {
    const gC = document.createElement('optgroup'); gC.label = t('customTunings');
    S.custom.forEach(c => gC.appendChild(new Option(`${c.name} – ${tuningNotes(c)}`, c.id)));
    tsel.appendChild(gC);
  }
  tsel.value = S.tuning;
  if (tsel.selectedIndex < 0) { S.tuning = 'std'; tsel.value = 'std'; }

  $$('.toggle').forEach(b => {
    const on = !!S.layers[b.dataset.layer];
    b.setAttribute('aria-pressed', on);
    b.classList.toggle('on', on);
  });
  $('#optsScale').hidden = !S.layers.scale;
  $('#optsPenta').hidden = !S.layers.penta;
  $('#optsChord').hidden = !S.layers.chord;
  $('#optsNotes').hidden = !S.layers.notes;

  $('#setLang').value = S.lang;
  $('#setAcc').value = S.acc;
  $('#setLabels').value = S.labels;
  $('#setFrets').value = String(S.frets);
  $('#setOrient').value = S.orient;
  $('#setLefty').checked = S.lefty;
  $('#setSound').checked = S.sound;
  renderCustomList();
}
function update() { save(); buildControls(); render(); }

$$('.toggle').forEach(b => b.addEventListener('click', () => {
  S.layers[b.dataset.layer] = !S.layers[b.dataset.layer];
  update();
}));
const bind = (id, key, num) => $(id).addEventListener('change', e => {
  S[key] = num ? +e.target.value : e.target.value; update();
});
bind('#tuning', 'tuning');
bind('#scaleRoot', 'scaleRoot', true);
bind('#scaleType', 'scaleType');
bind('#pentaRoot', 'pentaRoot', true);
bind('#pentaType', 'pentaType');
bind('#pentaBox', 'pentaBox');
bind('#chordRoot', 'chordRoot', true);
bind('#chordType', 'chordType');
bind('#noteFocus', 'noteFocus');
bind('#setLang', 'lang');
bind('#setAcc', 'acc');
bind('#setLabels', 'labels');
bind('#setFrets', 'frets', true);
bind('#setOrient', 'orient');
$('#setLefty').addEventListener('change', e => { S.lefty = e.target.checked; update(); });
$('#setSound').addEventListener('change', e => { S.sound = e.target.checked; save(); });

// ---------- Einstellungen / eigene Stimmungen ----------
const dlg = $('#settings');
$('#settingsBtn').addEventListener('click', () => { buildCtStrings(); dlg.showModal(); });

function renderCustomList() {
  const box = $('#customList');
  box.innerHTML = '';
  if (!S.custom.length) { const p = document.createElement('p'); p.className = 'hint'; p.textContent = t('noCustom'); box.appendChild(p); return; }
  S.custom.forEach(c => {
    const row = document.createElement('div'); row.className = 'customRow';
    const span = document.createElement('span'); span.textContent = `${c.name} – ${tuningNotes(c)}`;
    const del = document.createElement('button'); del.type = 'button'; del.className = 'btn small'; del.textContent = t('del');
    del.addEventListener('click', () => {
      S.custom = S.custom.filter(x => x.id !== c.id);
      if (S.tuning === c.id) S.tuning = 'std';
      update();
    });
    row.append(span, del); box.appendChild(row);
  });
}
function buildCtStrings() {
  const n = +$('#ctCount').value;
  const presets = { 4: [28,33,38,43], 5: [23,28,33,38,43], 6: currentTuning().n.length === 6 ? currentTuning().n : TUNINGS[0].n, 7: TUNINGS.find(x => x.id === 'std7').n, 8: TUNINGS.find(x => x.id === 'std8').n };
  const def = presets[n];
  const box = $('#ctStrings'); box.innerHTML = '';
  for (let i = 0; i < n; i++) {
    const sel = document.createElement('select');
    for (let m = 21; m <= 76; m++) sel.add(new Option(midiName(m), m));
    sel.value = def[i];
    const lab = document.createElement('label'); lab.className = 'ctStr';
    const sp = document.createElement('span'); sp.textContent = `${n - i}.`;
    lab.append(sp, sel); box.appendChild(lab);
  }
}
$('#ctCount').addEventListener('change', buildCtStrings);
$('#ctSave').addEventListener('click', () => {
  const notes = $$('#ctStrings select').map(s => +s.value);
  const name = ($('#ctName').value || '').trim() || t('defaultName');
  const id = 'c' + Date.now();
  S.custom.push({ id, name, n: notes });
  S.tuning = id;
  $('#ctName').value = '';
  $('#customEditor').open = false;
  update();
});

// ---------- Antippen: Ton + Hinweis ----------
let actx = null;
function pluck(midi) {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const sr = actx.sampleRate, len = Math.floor(sr * 1.6);
    const buf = actx.createBuffer(1, len, sr), d = buf.getChannelData(0);
    const period = Math.max(2, Math.round(sr / freq));
    const ring = new Float32Array(period);
    for (let i = 0; i < period; i++) ring[i] = Math.random() * 2 - 1;
    let idx = 0;
    const decay = 0.996;
    for (let i = 0; i < len; i++) {
      const next = (idx + 1) % period;
      const v = ring[idx];
      ring[idx] = decay * 0.5 * (ring[idx] + ring[next]);
      d[i] = v * 0.5;
      idx = next;
    }
    const src = actx.createBufferSource(); src.buffer = buf;
    const g = actx.createGain(); g.gain.setValueAtTime(0.9, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 1.6);
    src.connect(g).connect(actx.destination); src.start();
  } catch {}
}
let toastTimer;
function toast(msg) {
  let tEl = $('#toast');
  if (!tEl) { tEl = document.createElement('div'); tEl.id = 'toast'; document.body.appendChild(tEl); }
  tEl.textContent = msg; tEl.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => tEl.classList.remove('show'), 1600);
}
$('#board').addEventListener('click', e => {
  const target = e.target.closest('[data-s]');
  if (!target) return;
  const s = +target.dataset.s, f = +target.dataset.f;
  const tu = currentTuning().n;
  const midi = tu[s] + f;
  pluck(midi);
  const strNo = tu.length - s;
  toast(`${nn(midi)}${Math.floor(midi / 12) - 1} · ${strNo}. ${t('string')} · ${f === 0 ? t('open') : f + '. ' + t('fret')}`);
});

// ---------- Größe / Installation / Offline ----------
let rT;
addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(render, 120); });
let deferredPrompt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; $('#installBtn').hidden = false; });
$('#installBtn').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null; $('#installBtn').hidden = true;
});
addEventListener('appinstalled', () => { $('#installBtn').hidden = true; });
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));

buildControls();
render();
