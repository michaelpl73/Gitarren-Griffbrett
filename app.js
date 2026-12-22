'use strict';
const APP_VERSION = '1.7';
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
  { id: 'eb',      de: 'E♭-Standard (½ tiefer)', en: 'E♭ Standard (½ down)', n: [39,44,49,54,58,63], flat: true },
  { id: 'dstd',    de: 'D-Standard (1 Ton tiefer)', en: 'D Standard (1 down)', n: [38,43,48,53,57,62] },
  { id: 'dropcs',  de: 'Drop C♯',                en: 'Drop C♯',             n: [37,44,49,54,58,63] },
  { id: 'dropc',   de: 'Drop C',                 en: 'Drop C',              n: [36,43,48,53,57,62] },
  { id: 'cstd',    de: 'C-Standard',             en: 'C Standard',          n: [36,41,46,51,55,60], flat: true },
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
    language: 'Sprache', accidentals: 'Vorzeichen', accAuto: 'Nach Tonart', accSharp: 'Kreuz (♯)', accFlat: 'Be (♭)',
    labels: 'Beschriftung', labNote: 'Notennamen', labInterval: 'Intervalle', frets: 'Anzahl Bünde',
    orientation: 'Ausrichtung', orAuto: 'Automatisch', orH: 'Waagerecht', orV: 'Senkrecht',
    lefty: 'Linkshänder', sound: 'Ton beim Antippen', customTunings: 'Eigene Stimmungen',
    addTuning: '+ Neue Stimmung anlegen', name: 'Name', strings: 'Saiten', ctHint: 'Von der tiefsten zur höchsten Saite:',
    save: 'Speichern', close: 'Fertig', del: 'Löschen', noCustom: 'Noch keine eigenen Stimmungen.',
    custom: 'Eigene', tones: 'Töne', intervals: 'Intervalle', hintEmpty: 'Wähle oben, was du auf dem Griffbrett sehen möchtest. Du kannst auch mehreres kombinieren.',
    string: 'Saite', fret: 'Bund', open: 'leer', defaultName: 'Meine Stimmung', board: 'Griffbrett',
    quality: 'Tongeschlecht', major: 'Dur', minor: 'Moll', shape: 'Form', allShapes: 'Alle 5 Formen', shapeName: '-Form',
    version: 'Version', grips: 'Griffbilder', gripHint: 'Antippen zeigt den Griff auf dem Griffbrett, nochmal antippen blendet ihn aus.',
    noGrips: 'Für diesen Akkord wurde in dieser Stimmung kein spielbarer Griff gefunden.', cagedNA: 'CAGED gibt es nur für 6-saitige Stimmungen mit Standard-Abständen (z. B. Standard E, E♭, D-Standard).',
    frets2: 'Bund', cagedShapes: 'Formen', checkUpdate: 'Nach Updates suchen', updating: 'Neue Version wird geladen:', upToDate: 'Du hast die neueste Version', offline: 'Keine Verbindung. Prüfe das Internet und versuche es noch einmal.',
    all: 'Alle', wholeNeck: 'Ganz', wholeNeckLong: 'auf dem ganzen Griffbrett', undo: 'Rückgängig', deleted: 'gelöscht', saved: 'gespeichert und ausgewählt', layers: 'Anzeige auf dem Griffbrett', muted: 'stumm'
  },
  en: {
    appName: 'Guitar Fretboard', install: 'Install', settings: 'Settings', tuning: 'Tuning',
    layerNotes: 'All notes', layerScale: 'Scale', layerPenta: 'Pentatonic', layerChord: 'Chord',
    key: 'Key', scale: 'Scale', pentatonic: 'Pentatonic', position: 'Position', root: 'Root', chord: 'Chord',
    highlightNote: 'Highlight note', allNotes: 'All', allPos: 'Whole neck', box: 'Box',
    language: 'Language', accidentals: 'Accidentals', accAuto: 'By key', accSharp: 'Sharps (♯)', accFlat: 'Flats (♭)',
    labels: 'Labels', labNote: 'Note names', labInterval: 'Intervals', frets: 'Number of frets',
    orientation: 'Orientation', orAuto: 'Automatic', orH: 'Horizontal', orV: 'Vertical',
    lefty: 'Left-handed', sound: 'Play sound on tap', customTunings: 'Custom tunings',
    addTuning: '+ Add new tuning', name: 'Name', strings: 'Strings', ctHint: 'From lowest to highest string:',
    save: 'Save', close: 'Done', del: 'Delete', noCustom: 'No custom tunings yet.',
    custom: 'Custom', tones: 'Notes', intervals: 'Intervals', hintEmpty: 'Choose above what you want to see on the fretboard. You can combine several.',
    string: 'String', fret: 'Fret', open: 'open', defaultName: 'My tuning', board: 'Fretboard',
    quality: 'Quality', major: 'Major', minor: 'Minor', shape: 'Shape', allShapes: 'All 5 shapes', shapeName: ' shape',
    version: 'Version', grips: 'Chord shapes', gripHint: 'Tap to show the shape on the fretboard, tap again to hide it.',
    noGrips: 'No playable shape found for this chord in this tuning.', cagedNA: 'CAGED is only available for 6-string tunings with standard intervals (e.g. Standard E, E♭, D Standard).',
    frets2: 'fret', cagedShapes: 'Shapes', checkUpdate: 'Check for updates', updating: 'Loading new version:', upToDate: 'You have the latest version', offline: 'No connection. Check your internet and try again.',
    all: 'All', wholeNeck: 'All', wholeNeckLong: 'across the whole neck', undo: 'Undo', deleted: 'deleted', saved: 'saved and selected', layers: 'Shown on the fretboard', muted: 'muted'
  }
};

// ---------- Zustand ----------
const DEFAULTS = {
  lang: 'de', acc: 'auto', labels: 'note', frets: 15, orient: 'h', lefty: false, sound: true,
  tuning: 'std', layers: { notes: false, scale: true, penta: false, chord: false, caged: false },
  scaleRoot: 9, scaleType: 'minor', pentaRoot: 9, pentaType: 'minor', pentaBox: 'all',
  chordRoot: 9, chordType: 'min', noteFocus: 'all', custom: [], voicing: null,
  cagedRoot: 0, cagedQual: 'major', cagedShape: 'all'
};
const KEY = 'gg-state-v2';
let S;
try { S = Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY) || '{}')); }
catch { S = Object.assign({}, DEFAULTS); }
S.layers = Object.assign({}, DEFAULTS.layers, S.layers);
if (!Array.isArray(S.custom)) S.custom = [];
// Ab 1.3: Griffbrett standardmäßig immer waagerecht (auch im Hochformat)
if (S.orient !== 'v') S.orient = 'h';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

const $ = q => document.querySelector(q);
const $$ = q => [...document.querySelectorAll(q)];
const t = k => (T[S.lang] && T[S.lang][k]) || T.de[k] || k;
const mod = n => ((n % 12) + 12) % 12;

// ---------- Notennamen ----------
const FLAT_MAJOR_KEYS = new Set([5,10,3,8,1]); // F, B♭, E♭, A♭, D♭
const isMinorish = iv => iv.includes(3) && !iv.includes(4);
// Vorzeichen einer Tonart: F♯-Dur mit Kreuzen, aber E♭-Moll mit Be
function keyFlats(root, minorish) {
  if (S.acc !== 'auto') return S.acc === 'flat';
  const major = minorish ? mod(root + 3) : root;
  return FLAT_MAJOR_KEYS.has(major) || (minorish && major === 6);
}
// Ohne eigene Tonart (z. B. „Alle Noten“) zählt die oberste aktive Ebene
function useFlats() {
  const top = ['chord', 'caged', 'penta', 'scale'].find(k => S.layers[k]);
  if (!top) return S.acc === 'flat';
  const { root, tones } = layerTones(top);
  return keyFlats(root, isMinorish(tones.map(x => x[0])));
}
let FLATS = false;
const simpleName = (pc, flats) => NAMES[S.lang][flats ? 'flat' : 'sharp'][mod(pc)];
const nn = pc => simpleName(pc, FLATS);

// Intervallnamen einer Tonfolge. Ohne reine Quarte heißt der Tritonus vor der Quinte ♯4 (Lydisch).
const ivLabels = iv => iv.map(i => i === 6 && iv.includes(7) && !iv.includes(5) ? '♯4' : IV[i]);
// Grundton und Töne einer Ebene: [[Halbtöne, Intervall], ...]
function layerTones(key) {
  if (key === 'chord') return { root: S.chordRoot, tones: CHORDS[S.chordType].t };
  if (key === 'caged') return { root: S.cagedRoot, tones: CHORDS[S.cagedQual === 'minor' ? 'min' : 'maj'].t };
  const iv = key === 'penta' ? PENTAS[S.pentaType].iv : SCALES[S.scaleType].iv, lab = ivLabels(iv);
  return { root: key === 'penta' ? S.pentaRoot : S.scaleRoot, tones: iv.map((x, i) => [x, lab[i]]) };
}
// Richtige Schreibweise: Jede Stufe bekommt ihren eigenen Stammton (C7 hat ein B♭ und kein A♯).
// Doppelte Vorzeichen werden vereinfacht.
const LETTERS = ['C','D','E','F','G','A','B'], LETTER_PC = [0,2,4,5,7,9,11];
function speller(key) {
  const { root, tones } = layerTones(key);
  const flats = keyFlats(root, isMinorish(tones.map(x => x[0])));
  const names = new Map();
  if (S.acc === 'auto' && tones.length < 12) {
    const first = LETTERS.indexOf(NAMES.en[flats ? 'flat' : 'sharp'][root][0]);
    tones.forEach(([semi, label]) => {
      const i = (first + parseInt(label.replace(/\D/g, ''), 10) - 1) % 7;
      const shift = mod(root + semi - LETTER_PC[i] + 6) - 6;
      if (Math.abs(shift) > 1) return;
      const german = S.lang === 'de' && LETTERS[i] === 'B';
      names.set(mod(root + semi), german ? ['B', 'H', 'H♯'][shift + 1] : LETTERS[i] + ['♭', '', '♯'][shift + 1]);
    });
  }
  return pc => names.get(mod(pc)) || simpleName(pc, flats);
}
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
const stringName = (tu, m) => simpleName(m, S.acc === 'auto' ? tu.flat : S.acc === 'flat');
const tuningNotes = tu => tu.n.map(m => stringName(tu, m)).join(' ');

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

// ---------- CAGED ----------
// Griffformen in Standardstimmung (tiefe E-Saite zuerst), null = nicht gespielt
const CAGED = {
  major: { C: { root: 0, f: [null,3,2,0,1,0] }, A: { root: 9, f: [null,0,2,2,2,0] }, G: { root: 7, f: [3,2,0,0,0,3] },
           E: { root: 4, f: [0,2,2,1,0,0] },   D: { root: 2, f: [null,null,0,2,3,2] } },
  minor: { C: { root: 0, f: [null,3,1,0,1,null] }, A: { root: 9, f: [null,0,2,2,1,0] }, G: { root: 7, f: [3,1,0,0,3,3] },
           E: { root: 4, f: [0,2,2,0,0,0] },      D: { root: 2, f: [null,null,0,2,3,1] } }
};
const CAGED_ORDER = ['C','A','G','E','D'];
function cagedSupported(tu) {
  if (tu.length !== 6) return false;
  const std = [5,5,5,4,5];
  return std.every((d, i) => tu[i + 1] - tu[i] === d);
}
// Liefert [{shape, frets:[...], lo, hi}]
function cagedShapes() {
  const tu = currentTuning().n, N = S.frets;
  if (!cagedSupported(tu)) return [];
  const off = tu[0] - 40;
  const out = [];
  const shapes = S.cagedShape === 'all' ? CAGED_ORDER : [S.cagedShape];
  for (const name of shapes) {
    const sh = CAGED[S.cagedQual][name];
    const base = mod(S.cagedRoot - (sh.root + off));
    for (const shift of [base, base + 12, base + 24]) {
      const frets = sh.f.map(x => x === null ? null : x + shift);
      const used = frets.filter(x => x !== null);
      if (Math.max(...used) > N) continue;
      out.push({ shape: name, frets, lo: Math.min(...used), hi: Math.max(...used) });
    }
  }
  return out.sort((a, b) => a.lo - b.lo);
}

// ---------- Griffbilder (Akkord-Voicings) ----------
let voicingCache = { key: '', list: [] };
function chordVoicings() {
  const tu = currentTuning().n, NS = tu.length, N = S.frets;
  const c = CHORDS[S.chordType], root = S.chordRoot;
  const key = [tu.join(','), N, S.chordType, root].join('|');
  if (voicingCache.key === key) return voicingCache.list;
  const tones = [...new Set(c.t.map(([s]) => mod(root + s)))];
  const toneSet = new Set(tones);
  const fifth = mod(root + 7);
  const optional = new Set();
  if (tones.length >= 4 && toneSet.has(fifth)) optional.add(fifth);
  const minPlayed = tones.length === 2 ? 2 : Math.min(NS, Math.max(3, NS - 2));
  const found = new Map();

  for (let lo = 1; lo <= Math.max(1, N - 3); lo++) {
    const hi = Math.min(N, lo + 3);
    const openOk = lo <= 4;
    const opts = tu.map(o => {
      const a = [];
      if (openOk && toneSet.has(mod(o))) a.push(0);
      for (let f = lo; f <= hi; f++) if (toneSet.has(mod(o + f))) a.push(f);
      return a;
    });
    const cur = new Array(NS).fill(null);
    // Phase: 0 = noch keine Saite gespielt, 1 = spielt, 2 = Rest stumm
    const dfs = (s, phase) => {
      if (s === NS) { evaluate(cur.slice()); return; }
      if (phase === 0) {
        cur[s] = null; dfs(s + 1, 0);
        for (const f of opts[s]) if (mod(tu[s] + f) === root) { cur[s] = f; dfs(s + 1, 1); }
      } else if (phase === 1) {
        for (const f of opts[s]) { cur[s] = f; dfs(s + 1, 1); }
        cur[s] = null; dfs(s + 1, 2);
      } else { cur[s] = null; dfs(s + 1, 2); }
      cur[s] = null;
    };
    dfs(0, 0);
  }

  function fingersFor(fr) {
    const notes = fr.map((f, s) => [s, f]).filter(([, f]) => f !== null && f > 0);
    if (!notes.length) return { count: 0, fingers: fr.map(() => null), barre: null };
    const minF = Math.min(...notes.map(x => x[1]));
    const atMin = notes.filter(x => x[1] === minF).map(x => x[0]);
    let barre = null;
    if (atMin.length >= 2) {
      const a = Math.min(...atMin), b = Math.max(...atMin);
      let ok = true;
      for (let s = a; s <= b; s++) if (fr[s] === 0) ok = false;
      // Offene Griffe mit wenigen Tönen greift man mit einzelnen Fingern statt mit Barré
      if (fr.includes(0) && notes.length <= 4) ok = false;
      if (ok) barre = { fret: minF, from: a, to: b };
    }
    const fingers = fr.map(() => null);
    let next = 1;
    let rest = notes;
    if (barre) { atMin.forEach(s => { fingers[s] = 1; }); next = 2; rest = notes.filter(x => x[1] !== minF); }
    rest.sort((x, y) => x[1] - y[1] || x[0] - y[0]).forEach(([s]) => { fingers[s] = next++; });
    return { count: next - 1, fingers, barre };
  }

  function evaluate(fr) {
    const played = fr.filter(f => f !== null);
    if (played.length < minPlayed) return;
    const pcs = new Set(fr.map((f, s) => f === null ? null : mod(tu[s] + f)).filter(x => x !== null));
    for (const tn of tones) if (!pcs.has(tn) && !optional.has(tn)) return;
    const fretted = played.filter(f => f > 0);
    if (fretted.length && Math.max(...fretted) - Math.min(...fretted) > 3) return;
    const fg = fingersFor(fr);
    if (fg.count > 4) return;
    const k = fr.map(f => f === null ? 'x' : f).join('-');
    if (found.has(k)) return;
    const pos = fretted.length ? Math.min(...fretted) : 0;
    const span = fretted.length ? Math.max(...fretted) - Math.min(...fretted) : 0;
    const opens = played.filter(f => f === 0).length;
    // Leersaiten neben weit oben gegriffenen Tönen sind unüblich, deshalb zählt dort der höchste Bund
    const reach = opens && fretted.length ? Math.max(0, Math.max(...fretted) - 3) : 0;
    // Leersaite zwischen zwei Tönen im tiefsten Bund: kein Barré möglich, unbequem zu greifen
    const low = fr.map((f, i) => f === pos && f > 0 ? i : -1).filter(i => i >= 0);
    const gapOpen = low.length > 1 && fr.slice(low[0], low[low.length - 1]).includes(0);
    const score = (gapOpen ? 1 : 0) + (NS - played.length) * 0.6 + fg.count * 0.4 + span * 0.4 + reach * 1.5 + pos * 0.12
      - (reach ? 0 : opens * 0.2) + (pcs.size < tones.length ? 1.5 : 0);
    found.set(k, { frets: fr, fingers: fg.fingers, barre: fg.barre, pos, score });
  }

  const all = [...found.values()].sort((a, b) => a.score - b.score);
  const picked = [];
  for (const v of all) {
    if (picked.some(p => Math.abs(p.pos - v.pos) < 2)) continue;
    picked.push(v);
    if (picked.length >= 8) break;
  }
  picked.sort((a, b) => a.pos - b.pos);
  voicingCache = { key, list: picked };
  return picked;
}
function currentVoicing() {
  if (!S.layers.chord || S.voicing === null || S.voicing === undefined) return null;
  return chordVoicings()[S.voicing] || null;
}

function gripDiagram(v, active) {
  const name = speller('chord');
  const tu = currentTuning().n, NS = tu.length;
  const gap = NS > 6 ? 12 : 14, rows = 5, rowH = 18;
  const startFret = v.pos <= 2 ? 1 : v.pos;
  const W = 22 + gap * (NS - 1) + 16, H = 26 + rows * rowH + 18;
  const svgEl = document.createElementNS(SVGNS, 'svg');
  svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svgEl.setAttribute('width', W); svgEl.setAttribute('height', H);
  svgEl.classList.add('grip');
  if (active) svgEl.classList.add('active');
  const x0 = 22, y0 = 24;
  for (let r = 0; r <= rows; r++) el('line', { x1: x0, y1: y0 + r * rowH, x2: x0 + gap * (NS - 1), y2: y0 + r * rowH, class: r === 0 && startFret === 1 ? 'gNut' : 'gFret' }, svgEl);
  for (let s = 0; s < NS; s++) el('line', { x1: x0 + s * gap, y1: y0, x2: x0 + s * gap, y2: y0 + rows * rowH, class: 'gStr' }, svgEl);
  if (startFret > 1) el('text', { x: 10, y: y0 + rowH * 0.5 + 4, class: 'gPos' }, svgEl, startFret);
  if (v.barre) {
    const r = v.barre.fret - startFret;
    el('rect', { x: x0 + v.barre.from * gap - 6, y: y0 + r * rowH + rowH / 2 - 6, width: (v.barre.to - v.barre.from) * gap + 12, height: 12, rx: 6, class: 'gBarre' }, svgEl);
  }
  v.frets.forEach((f, s) => {
    const x = x0 + s * gap;
    if (f === null) el('text', { x, y: y0 - 7, class: 'gMark' }, svgEl, '×');
    else if (f === 0) el('circle', { cx: x, cy: y0 - 11, r: 4, class: 'gOpen' }, svgEl);
    else {
      const y = y0 + (f - startFret) * rowH + rowH / 2;
      const isRoot = mod(tu[s] + f) === S.chordRoot;
      el('circle', { cx: x, cy: y, r: 6.5, class: 'gDot' + (isRoot ? ' root' : '') }, svgEl);
      if (v.fingers[s]) el('text', { x, y: y + 0.5, class: 'gFinger' + (isRoot ? ' root' : '') }, svgEl, v.fingers[s]);
    }
    el('text', { x, y: H - 4, class: 'gNote' }, svgEl, f === null ? '' : name(tu[s] + f));
  });
  return svgEl;
}

function strum(v) {
  const tu = currentTuning().n;
  let d = 0;
  v.frets.forEach((f, s) => { if (f !== null) { setTimeout(() => pluck(tu[s] + f), d); d += 35; } });
}

// ---------- Ebenen ----------
function computeLayers() {
  const L = [];
  const v = currentVoicing();
  if (v) {
    L.push({ key: 'grip', root: S.chordRoot, name: speller('chord'), has: (s, f) => v.frets[s] === f,
      label: pc => (CHORDS[S.chordType].t.find(([x]) => mod(S.chordRoot + x) === pc) || [0, ''])[1] });
  }
  if (S.layers.chord) {
    const c = CHORDS[S.chordType];
    const map = new Map(c.t.map(([s, l]) => [mod(S.chordRoot + s), l]));
    L.push({ key: 'chord', root: S.chordRoot, name: speller('chord'), has: (s, f, pc) => map.has(pc), label: pc => map.get(pc) });
  }
  if (S.layers.caged) {
    const shapes = cagedShapes();
    const pts = new Set();
    shapes.forEach(sh => sh.frets.forEach((f, s) => { if (f !== null) pts.add(s + ':' + f); }));
    const third = S.cagedQual === 'major' ? 4 : 3;
    const lab = { 0: '1', [third]: third === 4 ? '3' : '♭3', 7: '5' };
    L.push({ key: 'caged', root: S.cagedRoot, name: speller('caged'), has: (s, f) => pts.has(s + ':' + f), label: pc => lab[mod(pc - S.cagedRoot)] || '' });
  }
  if (S.layers.penta) {
    const p = PENTAS[S.pentaType];
    const pcs = new Set(p.iv.map(i => mod(S.pentaRoot + i)));
    const box = S.pentaBox === 'all' ? null : pentaBoxPositions(+S.pentaBox);
    L.push({ key: 'penta', root: S.pentaRoot, name: speller('penta'),
      has: (s, f, pc) => pcs.has(pc) && (!box || box.has(s + ':' + f)),
      label: pc => IV[mod(pc - S.pentaRoot)] });
  }
  if (S.layers.scale) {
    const map = new Map(layerTones('scale').tones.map(([i, l]) => [mod(S.scaleRoot + i), l]));
    L.push({ key: 'scale', root: S.scaleRoot, name: speller('scale'), has: (s, f, pc) => map.has(pc), label: pc => map.get(pc) });
  }
  if (S.layers.notes) {
    const focus = S.noteFocus === 'all' ? null : +S.noteFocus;
    L.push({ key: 'notes', root: focus, name: nn, has: (s, f, pc) => focus === null || pc === focus, label: pc => nn(pc) });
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
function isVertical() { return S.orient === 'v'; }

function render() {
  FLATS = useFlats();
  const svg = $('#board');
  svg.innerHTML = '';
  const tu = currentTuning().n;
  const NS = tu.length, N = S.frets;
  const vert = isVertical();
  const wrap = $('#boardWrap');
  wrap.classList.toggle('vertical', vert);
  wrap.classList.toggle('lefty', !vert && S.lefty);

  // Bundpositionen: Mischung aus realer Mensur und gleichmäßigem Abstand
  const real = k => 1 - Math.pow(2, -k / 12);
  const pos = k => 0.55 * (k / N) + 0.45 * (real(k) / real(N));

  const availW = Math.max(280, wrap.clientWidth || window.innerWidth);
  const openSpace = 42;
  const shapes = S.layers.caged ? cagedShapes() : [];
  // Klammern je CAGED-Form, überlappende Formen kommen in die zweite Reihe
  const rowEnd = [];
  const brackets = shapes.map(sh => {
    let row = rowEnd.findIndex(end => sh.lo >= end);
    if (row < 0) row = rowEnd.length;
    rowEnd[row] = sh.hi;
    return { ...sh, row };
  });
  const bandPad = brackets.length ? 6 + rowEnd.length * 16 : 0;
  let strGap, neckLen, alongStart, crossStart;
  if (vert) {
    strGap = Math.max(34, Math.min(62, (availW - 34) / NS));
    neckLen = Math.max(N * 50, 480);
    strGap = Math.max(34, Math.min(62, (availW - 34 - bandPad) / NS));
    alongStart = 24; crossStart = 26 + strGap / 2;
  } else {
    strGap = 38;
    alongStart = 30;
    neckLen = Math.max(availW - alongStart - openSpace - 14, N * (availW < 900 ? 44 : 50));
    crossStart = 6 + bandPad + strGap / 2;
  }
  const crossLen = (NS - 1) * strGap;
  const alongTotal = alongStart + openSpace + neckLen + 14;
  const crossTotal = crossStart + crossLen + strGap / 2 + (vert ? 6 + bandPad : 24);
  const W = vert ? crossTotal : alongTotal;
  const H = vert ? alongTotal : crossTotal;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);

  const along = k => openSpace + neckLen * pos(k);             // Bundstäbchen k (0 = Sattel)
  const mid = f => f === 0 ? openSpace * 0.5 : (along(f - 1) + along(f)) / 2;
  // waagerecht: hohe Saite oben; senkrecht: tiefe Saite links
  const strRow = s => vert ? s : (NS - 1 - s);
  // Saitennamen liegen waagerecht in einer eigenen Spalte, die beim Wischen stehen bleibt
  const names = $('#strNames');
  names.replaceChildren();
  names.setAttribute('width', alongStart);
  names.setAttribute('height', H);
  const flipCross = vert && S.lefty, flipAlong = !vert && S.lefty;
  const P = (a, b) => {
    const aa = flipAlong ? 14 + openSpace + neckLen - a : alongStart + a;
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

  // Farbverläufe: quer zu den Saiten (Holz) bzw. quer zum Bundstab (Metall)
  const defs = el('defs', {}, svg);
  const gradient = (id, across, stops) => {
    const g = el('linearGradient', across !== vert ? { id, x1: 0, y1: 0, x2: 0, y2: 1 } : { id, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    stops.forEach(([offset, color]) => el('stop', { offset, 'stop-color': color }, g));
  };
  gradient('gWood', true, [[0, '#2b1c15'], [0.3, '#3a271d'], [0.7, '#36241b'], [1, '#261811']]);
  gradient('gFret', false, [[0, '#6f6c68'], [0.4, '#e9e6e0'], [1, '#77736e']]);
  gradient('gNut', false, [[0, '#cfc4ae'], [0.5, '#f4ecdc'], [1, '#b9ad96']]);
  gradient('gPearl', true, [[0, '#d9dcd6'], [0.5, '#b4b9bb'], [1, '#d8cfc4']]);

  // Holz mit Maserung (fester Zufallswert, damit sie beim Neuzeichnen gleich bleibt)
  rectAB(along(0), -0.5, along(N) + 14, NS - 0.5, { class: 'wood', fill: 'url(#gWood)' });
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < NS * 14; i++) {
    const a1 = along(0) + rnd() * neckLen * 0.9, len = 160 + rnd() * 520;
    const b = -0.45 + rnd() * (NS - 0.1), drift = (rnd() - 0.5) * 0.08;
    line(a1, b, Math.min(a1 + len, along(N) + 14), Math.min(NS - 0.5, Math.max(-0.5, b + drift)),
      rnd() > 0.35 ? 'grain dark' : 'grain light', { 'stroke-width': (0.4 + rnd() * 0.6).toFixed(2) });
  }
  // CAGED-Bereiche
  brackets.forEach(({ shape, lo, hi, row }) => {
    const a1 = mid(lo) + 4, a2 = mid(hi) - 4, am = (a1 + a2) / 2;
    const out = strGap / 2 + 10 + row * 16;                       // Abstand von der Randsaite
    const at = a => { const [x, y] = P(a, vert && !flipCross ? NS - 1 : 0); return vert ? [x + out, y] : [x, y - out]; };
    const tick = vert ? [-5, 0] : [0, 5];
    const [x1, y1] = at(a1), [x2, y2] = at(a2), [xm, ym] = at(am);
    const gapX = vert ? 0 : 9 * Math.sign(x2 - x1), gapY = vert ? 9 : 0;
    el('path', { class: 'bracket', d: `M${x1 + tick[0]} ${y1 + tick[1]}L${x1} ${y1}L${xm - gapX} ${ym - gapY}M${xm + gapX} ${ym + gapY}L${x2} ${y2}L${x2 + tick[0]} ${y2 + tick[1]}` }, svg);
    el('text', { x: xm, y: ym + 4.5, class: 'bandTxt' }, svg, shape);
  });
  // Einlagen
  const inlay12 = Math.floor((NS - 1) * 0.24) + 0.5; // zwischen zwei Saiten, damit keine Note sie verdeckt
  const single = [3,5,7,9,15,17,19,21];
  for (let f = 1; f <= N; f++) {
    const spots = f % 12 === 0 ? [inlay12, NS - 1 - inlay12] : single.includes(f) ? [(NS - 1) / 2] : [];
    spots.forEach(b => { const [x, y] = P(mid(f), b); el('circle', { cx: x, cy: y, r: 4.5, class: 'inlay', fill: 'url(#gPearl)' }, svg); });
  }
  // Bundstäbchen
  for (let k = 1; k <= N; k++) rectAB(along(k) - 1.5, -0.5, along(k) + 1.5, NS - 0.5, { class: 'fret', fill: 'url(#gFret)' });
  rectAB(along(0) - 6, -0.5, along(0), NS - 0.5, { class: 'nut', fill: 'url(#gNut)', rx: 1 });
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
    const wound = tu[s] < 55; // tiefe Saiten sind umwickelt (Bronze), hohe blank (Stahl)
    const sh = (1 + thick / 2) / strGap;
    line(along(0), b + sh, along(N) + 14, b + sh, 'stringShadow', { 'stroke-width': thick.toFixed(2) });
    line(0, b, along(N) + 14, b, 'string ' + (wound ? 'wound' : 'plain'), { 'stroke-width': thick.toFixed(2) });
    if (wound) line(0, b, along(N) + 14, b, 'winding', { 'stroke-width': thick.toFixed(2) });
    const p = P(0, b);
    const [lx, ly] = vert ? [p[0], 15] : [alongStart / 2, p[1] + 4];
    el('text', { x: lx, y: ly, class: 'strName' }, vert ? svg : names, stringName(currentTuning(), tu[s]));
  }

  // Punkte
  const layers = computeLayers();
  const voicing = currentVoicing();
  if (voicing) voicing.frets.forEach((f, s) => {
    if (f !== null) return;
    const [x, y] = P(mid(0), strRow(s));
    el('text', { x, y, class: 'mute' }, svg, '×');
  });
  const fw = along(N) - along(N - 1);
  const r = Math.max(9, Math.min(14, strGap * 0.4, fw * 0.42));
  for (let s = 0; s < NS; s++) {
    const b = strRow(s);
    for (let f = 0; f <= N; f++) {
      const pc = mod(tu[s] + f);
      rectAB(f === 0 ? 0 : along(f - 1), b - 0.5, f === 0 ? openSpace : along(f), b + 0.5, { class: 'hit', 'data-s': s, 'data-f': f });
      const hits = layers.filter(L => L.has(s, f, pc));
      if (!hits.length) continue;
      if (voicing && f === 0 && voicing.frets[s] === null) continue; // hier steht schon das × für „stumm“
      const [x, y] = P(mid(f), b);
      const top = hits[0];
      const isRoot = top.root !== null && pc === top.root;
      const faded = voicing && top.key === 'chord';
      const g = el('g', { class: `dot L-${top.key}${isRoot ? ' root' : ''}${faded ? ' faded' : ''}`, 'data-s': s, 'data-f': f }, svg);
      if (hits[1]) el('circle', { cx: x, cy: y, r: r + 2.5, class: `ring R-${hits[1].key}` }, g);
      el('circle', { cx: x, cy: y, r: top.key === 'notes' && !isRoot ? r * 0.9 : r, class: 'fill' }, g);
      const label = S.labels === 'interval' && top.key !== 'notes' ? (top.label(pc) || top.name(pc)) : top.name(pc);
      el('text', { x, y, class: 'dotTxt' + (label.length > 2 ? ' tiny' : '') }, g, label);
    }
  }
  svg.setAttribute('aria-label', boardSummary());
  renderHeads();
  renderInfo(layers);
  edgeFade();
}
// Textfassung des Griffbretts für Screenreader
function boardSummary() {
  const parts = [];
  if (S.layers.chord) parts.push(`${t('layerChord')} ${speller('chord')(S.chordRoot)}${CHORDS[S.chordType].sym}`);
  if (S.layers.caged) parts.push(`CAGED ${speller('caged')(S.cagedRoot)} ${t(S.cagedQual)}`);
  if (S.layers.penta) parts.push(`${speller('penta')(S.pentaRoot)} ${PENTAS[S.pentaType][S.lang]}`);
  if (S.layers.scale) parts.push(`${speller('scale')(S.scaleRoot)} ${SCALES[S.scaleType][S.lang]}`);
  if (S.layers.notes) parts.push(t('layerNotes'));
  return [`${t('board')}, ${currentTuning()[S.lang]}`, ...parts].join(', ');
}
// Weicher Rand zeigt, auf welcher Seite das Griffbrett weitergeht
function edgeFade() {
  const w = $('#boardWrap'), max = w.scrollWidth - w.clientWidth;
  const more = { L: !isVertical() && w.scrollLeft > 4, R: !isVertical() && w.scrollLeft < max - 4 };
  const nut = S.lefty ? 'R' : 'L', far = S.lefty ? 'L' : 'R';
  w.classList.toggle('more' + far, more[far]);
  w.classList.remove('more' + nut);      // auf dieser Seite stehen die Saitennamen
  w.classList.toggle('scrolled', more[nut]);
}
$('#boardWrap').addEventListener('scroll', edgeFade, { passive: true });

// ---------- Angaben je Ebene ----------
function toneTable(key) {
  const { root, tones } = layerTones(key), name = speller(key);
  const semis = tones.map(x => x[0]), ivs = tones.map(x => x[1]);
  const wrap = document.createElement('div'); wrap.className = 'tonesWrap';
  const table = document.createElement('table'); table.className = 'tones';
  const row = (head, cells) => {
    const tr = table.insertRow();
    const th = document.createElement('th'); th.scope = 'row'; th.textContent = head; tr.appendChild(th);
    cells.forEach((c, i) => {
      const td = tr.insertCell(); const s = document.createElement('span'); s.textContent = c;
      if (mod(semis[i]) === 0) td.className = 'root';
      td.appendChild(s);
    });
  };
  row(t('tones'), semis.map(x => name(root + x)));
  row(t('intervals'), ivs);
  wrap.appendChild(table);
  return wrap;
}
const hintP = text => { const p = document.createElement('p'); p.className = 'hint'; p.textContent = text; return p; };

// Überschrift je Ebene: Grundton wie auf dem Griffbrett (Perlmutt mit Ring in der Farbe der Ebene) und was gerade zu sehen ist
function renderHeads() {
  const head = (id, layer, root, text) => {
    const disc = document.createElement('i'); disc.className = `disc sw-${layer}`;
    if (root === null) disc.classList.add('plain'); else disc.textContent = layer === 'notes' ? nn(root) : speller(layer)(root);
    $(id).replaceChildren(disc, ' ' + text);
  };
  head('#headScale', 'scale', S.scaleRoot, SCALES[S.scaleType][S.lang]);
  head('#headPenta', 'penta', S.pentaRoot, PENTAS[S.pentaType][S.lang] + (S.pentaBox === 'all' ? '' : `, ${t('box')} ${+S.pentaBox + 1}`));
  head('#headChord', 'chord', S.chordRoot, CHORDS[S.chordType][S.lang]);
  head('#headCaged', 'caged', S.cagedRoot, `${t(S.cagedQual)}, ${S.cagedShape === 'all' ? 'CAGED' : S.cagedShape + t('shapeName')}`);
  head('#headNotes', 'notes', S.noteFocus === 'all' ? null : +S.noteFocus, S.noteFocus === 'all' ? t('layerNotes') : t('wholeNeckLong'));
}

function renderInfo(layers) {
  $('#empty').hidden = layers.length > 0;
  if (S.layers.chord) {
    const out = $('#outChord');
    const oldRow = out.querySelector('.grips'), keep = oldRow ? oldRow.scrollLeft : 0;
    const list = chordVoicings(), tu = currentTuning().n;
    const h = document.createElement('h3'); h.textContent = t('grips');
    const row = document.createElement('div'); row.className = 'grips';
    list.forEach((v, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'gripBtn' + (S.voicing === i ? ' on' : '');
      b.setAttribute('aria-label', v.frets.map((f, s) => `${stringName(currentTuning(), tu[s])}: ${f === null ? t('muted') : f === 0 ? t('open') : t('fret') + ' ' + f}`).join(', '));
      b.setAttribute('aria-pressed', S.voicing === i);
      b.appendChild(gripDiagram(v, S.voicing === i));
      b.addEventListener('click', () => {
        S.voicing = S.voicing === i ? null : i;
        save(); render();
        if (S.voicing !== null) { strum(v); showOnBoard('.L-grip'); }
      });
      row.appendChild(b);
    });
    out.replaceChildren(toneTable('chord'), h, row, hintP(list.length ? t('gripHint') : t('noGrips')));
    row.scrollLeft = keep;
  }
  if (S.layers.caged) {
    const list = hintP(cagedSupported(currentTuning().n)
      ? `${t('cagedShapes')}: ` + cagedShapes().map(sh => `${sh.shape}\u00a0(${sh.lo === sh.hi ? sh.lo : sh.lo + '–' + sh.hi})`).join(', ')
      : t('cagedNA'));
    $('#outCaged').replaceChildren(toneTable('caged'), list);
  }
  if (S.layers.penta) $('#outPenta').replaceChildren(toneTable('penta'));
  if (S.layers.scale) $('#outScale').replaceChildren(toneTable('scale'));
}
// Gewählten Griff, Box oder Form ins Bild holen, wenn sie außerhalb des sichtbaren Ausschnitts liegen
function showOnBoard(q) {
  if (isVertical()) return;
  const wrap = $('#boardWrap'), w = wrap.getBoundingClientRect();
  const dots = $$('#board ' + q).map(d => d.getBoundingClientRect());
  if (!dots.length) return;
  const l = Math.min(...dots.map(d => d.left)), r = Math.max(...dots.map(d => d.right));
  // Unter der Spalte mit den Saitennamen ist nichts zu sehen
  const names = $('#strNames').clientWidth, left = w.left + (S.lefty ? 0 : names), right = w.right - (S.lefty ? names : 0);
  if (l >= left && r <= right) return;
  // Kommt eine Form mehrfach vor und passt nicht ganz ins Bild, genügt die erste
  const mitte = r - l > right - left ? l + (right - left) / 2 - 12 : (l + r) / 2;
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  wrap.scrollBy({ left: mitte - (left + right) / 2, behavior: smooth ? 'smooth' : 'auto' });
}

// ---------- Bedienelemente ----------
function fillSelect(sel, items, value) {
  sel.innerHTML = '';
  items.forEach(([v, label]) => sel.add(new Option(label, v)));
  sel.value = String(value);
  if (sel.selectedIndex < 0) sel.selectedIndex = 0;
}
// Auswahl als Tasten: ein Tipp statt Liste öffnen. Das <select> bleibt als Datenquelle dahinter.
function chips(id, label) {
  const sel = $(id);
  let box = sel.nextElementSibling;
  if (!box) {
    box = document.createElement('div');
    box.className = 'chips ' + (sel.dataset.chips || '');
    box.setAttribute('role', 'group');
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || sel.value === b.dataset.v) return;
      sel.value = b.dataset.v;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    sel.after(box);
  }
  box.setAttribute('aria-label', label);
  [...sel.options].forEach((o, i) => {
    // Tasten wiederverwenden, damit der Tastaturfokus erhalten bleibt
    const b = box.children[i] || box.appendChild(Object.assign(document.createElement('button'), { type: 'button' }));
    b.dataset.v = o.value;
    // Zwei Schreibweisen (C♯/D♭) stehen untereinander
    b.replaceChildren(...o.text.split('/').map(x => Object.assign(document.createElement('span'), { textContent: x })));
    b.setAttribute('aria-label', o.text);
    b.setAttribute('aria-pressed', o.selected);
  });
}
function buildControls() {
  document.documentElement.lang = S.lang;
  FLATS = useFlats();
  document.title = t('appName');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.i18nAria)));
  $('#board').setAttribute('aria-label', t('board'));

  const roots = [...Array(12).keys()].map(i => [i, rootLabel(i).replaceAll(' ', '')]);
  fillSelect($('#scaleRoot'), roots, S.scaleRoot);
  fillSelect($('#pentaRoot'), roots, S.pentaRoot);
  fillSelect($('#chordRoot'), roots, S.chordRoot);
  fillSelect($('#noteFocus'), [['all', t('allNotes')]].concat(roots), S.noteFocus);
  fillSelect($('#scaleType'), Object.entries(SCALES).map(([k, v]) => [k, v[S.lang]]), S.scaleType);
  fillSelect($('#pentaType'), Object.entries(PENTAS).map(([k, v]) => [k, v[S.lang]]), S.pentaType);
  fillSelect($('#pentaBox'), [['all', t('wholeNeck')]].concat([0,1,2,3,4].map(i => [i, i + 1])), S.pentaBox);
  fillSelect($('#chordType'), Object.entries(CHORDS).map(([k, v]) => [k, `${simpleName(S.chordRoot, keyFlats(S.chordRoot, isMinorish(v.t.map(x => x[0]))))}${v.sym}, ${v[S.lang]}`]), S.chordType);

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
  $('#tuningName').textContent = currentTuning()[S.lang];
  $('#tuningNotes').textContent = tuningNotes(currentTuning());

  $$('.toggle').forEach(b => {
    const on = !!S.layers[b.dataset.layer];
    b.setAttribute('aria-pressed', on);
    b.classList.toggle('on', on);
  });
  $('#optsScale').hidden = !S.layers.scale;
  $('#optsPenta').hidden = !S.layers.penta;
  $('#optsChord').hidden = !S.layers.chord;
  $('#optsNotes').hidden = !S.layers.notes;
  $('#optsCaged').hidden = !S.layers.caged;
  fillSelect($('#cagedRoot'), roots, S.cagedRoot);
  fillSelect($('#cagedQual'), [['major', t('major')], ['minor', t('minor')]], S.cagedQual);
  fillSelect($('#cagedShape'), [['all', t('all')]].concat(CAGED_ORDER.map(x => [x, x])), S.cagedShape);
  chips('#scaleRoot', t('key')); chips('#pentaRoot', t('key')); chips('#chordRoot', t('root')); chips('#cagedRoot', t('root'));
  chips('#pentaBox', t('position')); chips('#cagedQual', t('quality')); chips('#cagedShape', t('shape'));
  $$('#labelMode button').forEach(b => b.setAttribute('aria-pressed', S.labels === b.dataset.v));
  $('#appVersion').textContent = APP_VERSION;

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
['#chordRoot', '#chordType', '#tuning', '#setFrets'].forEach(id => $(id).addEventListener('change', () => { S.voicing = null; }, true));
bind('#cagedRoot', 'cagedRoot', true);
bind('#cagedQual', 'cagedQual');
bind('#cagedShape', 'cagedShape');
bind('#noteFocus', 'noteFocus');
bind('#setLang', 'lang');
bind('#setAcc', 'acc');
bind('#setLabels', 'labels');
$('#labelMode').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { S.labels = b.dataset.v; update(); }
});
$('#pentaBox').addEventListener('change', () => { if (S.pentaBox !== 'all') showOnBoard('.L-penta'); });
$('#cagedShape').addEventListener('change', () => { if (S.cagedShape !== 'all') showOnBoard('.L-caged'); });
bind('#setFrets', 'frets', true);
bind('#setOrient', 'orient');
$('#setOrient').addEventListener('change', () => scrollToNut());
// Linkshänder: Der Sattel liegt rechts, dort soll die Ansicht beginnen
const scrollToNut = () => { const w = $('#boardWrap'); w.scrollLeft = S.lefty && !isVertical() ? w.scrollWidth : 0; };
$('#setLefty').addEventListener('change', e => { S.lefty = e.target.checked; update(); scrollToNut(); });
$('#setSound').addEventListener('change', e => { S.sound = e.target.checked; save(); });

// ---------- Einstellungen / eigene Stimmungen ----------
const dlg = $('#settings');
$('#settingsBtn').addEventListener('click', () => { buildCtStrings(); dlg.showModal(); $('#dlgTitle').focus(); });
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); // Tipp neben das Fenster

function renderCustomList() {
  const box = $('#customList');
  box.innerHTML = '';
  if (!S.custom.length) { const p = document.createElement('p'); p.className = 'hint'; p.textContent = t('noCustom'); box.appendChild(p); return; }
  S.custom.forEach(c => {
    const row = document.createElement('div'); row.className = 'customRow';
    const span = document.createElement('span'); span.textContent = `${c.name} – ${tuningNotes(c)}`;
    const del = document.createElement('button'); del.type = 'button'; del.className = 'btn small'; del.textContent = t('del');
    del.setAttribute('aria-label', `${t('del')}: ${c.name}`);
    del.addEventListener('click', () => {
      const at = S.custom.indexOf(c), was = S.tuning, wasVoicing = S.voicing;
      S.custom = S.custom.filter(x => x.id !== c.id);
      if (S.tuning === c.id) { S.tuning = 'std'; S.voicing = null; }
      update();
      $('#dlgTitle').focus();
      toast(`„${c.name}“ ${t('deleted')}`, () => {
        S.custom.splice(at, 0, c);
        if (was === c.id) { S.tuning = was; S.voicing = wasVoicing; }
        update();
      });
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
  S.tuning = id; S.voicing = null;
  $('#ctName').value = '';
  $('#customEditor').open = false;
  update();
  toast(`„${name}“ ${t('saved')}`);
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
function toast(msg, undo) {
  let tEl = $('#toast');
  if (!tEl) { tEl = document.createElement('div'); tEl.id = 'toast'; tEl.setAttribute('role', 'status'); }
  // Ein offenes Fenster liegt über allem, deshalb muss der Hinweis darin stehen
  const home = $('dialog[open]') || document.body;
  if (tEl.parentNode !== home) home.appendChild(tEl);
  tEl.textContent = msg;
  if (undo) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t('undo');
    b.addEventListener('click', () => { tEl.classList.remove('show'); undo(); });
    tEl.appendChild(b);
  }
  requestAnimationFrame(() => tEl.classList.add('show'));
  clearTimeout(toastTimer); toastTimer = setTimeout(() => tEl.classList.remove('show'), undo ? 7000 : 2400);
}
$('#board').addEventListener('click', e => {
  const target = e.target.closest('[data-s]');
  if (!target) return;
  const s = +target.dataset.s, f = +target.dataset.f;
  const tu = currentTuning().n;
  const midi = tu[s] + f;
  pluck(midi);
  const strNo = tu.length - s;
  const layer = computeLayers().find(L => L.has(s, f, mod(midi)));
  const name = (layer ? layer.name : nn)(midi);
  // C♭ und H♯ gehören zur Oktave ihres Stammtons
  const octave = Math.floor(midi / 12) - 1 + (name === 'C♭' ? 1 : name === 'B♯' || name === 'H♯' ? -1 : 0);
  const where = S.lang === 'de' ? [`${strNo}. Saite`, f === 0 ? 'leer' : `${f}. Bund`] : [`String ${strNo}`, f === 0 ? 'open' : `Fret ${f}`];
  toast([name + octave, ...where].join(' · '));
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
// ---------- Automatische Updates ----------
let swReg = null;
async function hardReload() {
  try { (await navigator.serviceWorker?.getRegistrations?.() || []).forEach(r => r.unregister()); } catch {}
  try { (await caches.keys()).forEach(k => caches.delete(k)); } catch {}
  location.reload();
}
async function checkForUpdate(manual) {
  const btn = $('#updateBtn');
  if (manual) btn.disabled = true;
  try { if (swReg) await swReg.update(); } catch {}
  try {
    const res = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    const { version } = await res.json();
    if (version && version !== APP_VERSION) {
      // Schutz gegen Endlosschleife: pro Zielversion nur einmal automatisch
      const k = 'gg-reloaded-for';
      if (manual || sessionStorage.getItem(k) !== version) {
        sessionStorage.setItem(k, version);
        toast(t('updating') + ' ' + version);
        setTimeout(hardReload, 600);
        return;
      }
    }
    if (manual) toast(t('upToDate') + ' (' + APP_VERSION + ')');
  } catch { if (manual) toast(t('offline')); }
  btn.disabled = false;
}
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloaded) { reloaded = true; location.reload(); }
  });
  addEventListener('load', async () => {
    try { swReg = await navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' }); } catch {}
    checkForUpdate(false);
  });
}
// Installierte App kommt aus dem Hintergrund zurück: nach Update sehen
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkForUpdate(false); });
setInterval(() => checkForUpdate(false), 30 * 60 * 1000);
$('#updateBtn').addEventListener('click', () => checkForUpdate(true));

buildControls();
render();
scrollToNut();
