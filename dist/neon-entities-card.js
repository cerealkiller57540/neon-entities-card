/**
 * Neon Entities Card — Neo Tokyo UV
 * Multi-entity: switch, binary_sensor, cover, sensor, number, climate + dividers
 * Header & footer fully configurable
 * Clic sur la valeur d'une entité → ouvre le more-info natif HA
 * FX opt-in : pulse du liseré actif, flash de la valeur au changement
 * meta-label (type d'entité) masquable → nom plus lisible sur petit écran
 * Tailles en cqi (container-query) calées sur la card → OK iPad paysage / colonnes
 * Éditeur : re-render intelligent (UI↔YAML synchro, focus préservé en frappe)
 * value_glow : glow « alarm-like » sur valeurs + statuts (actif par défaut)
 * Boutons cover agrandis (34px, SVG 16px) → cible tactile confortable iPad
 * Couleurs : variables standard HA (primary-text-color / primary-color),
 *   thème-agnostique + surcharge UI (name/value/icon/primary/accent)
 * Colonne de droite alignée (ctrl_width / ctrl_align) ; mode alerte : ligne rouge pulsée
 *   (fumée, fuite, problème, batterie faible, ou alert_state / alert_below / alert_above)
 * Entrée en cascade des lignes au chargement, étalée selon le nombre de lignes
 * Climate : consigne teintée selon l'activité, jauge température de la pièce / consigne
 * @version 1.22.2
 */

console.log('neon-entities-card.js loaded!');

/* Polices embarquees (woff2 latin, licence OFL 1.1, texte dans NOTICE.md du depot) : aucune requete vers Google Fonts.
 * Orbitron (c) 2018 The Orbitron Project Authors, SIL OFL 1.1 */
if (!document.getElementById('neon-font-orbitron')) {
  const s = document.createElement('style');
  s.id = 'neon-font-orbitron';
  s.textContent = "@font-face{font-family:'Orbitron';font-style:normal;font-weight:400 900;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}";
  document.head.appendChild(s);
}

// ─── Device Detection ────────────────────────────────────────────────────────
const ENT_IS_IPAD    = /iPad/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
// inclut l'app HA Companion (userAgent ≠ Safari) + low CPU. Coût des anims × nb d'entités.
const ENT_IS_LOW_POWER = ENT_IS_IPAD || navigator.hardwareConcurrency <= 4
  || /iPhone|iPad|iPod|Android|Mobile|HomeAssistant/i.test(navigator.userAgent);

// ─── Helpers ─────────────────────────────────────────────────────────────────

const SVG = {
  up:   `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2"><polyline points="18 15 12 9 6 15"/></svg>`,
  stop: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  down: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.4"><path d="M5 12h14M12 5v14"/></svg>`,
};

const DOMAIN_ICONS = {
  switch:       'mdi:toggle-switch',
  input_boolean:'mdi:toggle-switch-outline',
  automation:   'mdi:robot',
  light:        'mdi:lightbulb',
  binary_sensor:'mdi:circle-outline',
  cover:        'mdi:window-shutter',
  sensor:       'mdi:eye',
  number:       'mdi:numeric',
  input_number: 'mdi:numeric',
  climate:      'mdi:thermostat',
  lock:         'mdi:lock',
  button:       'mdi:gesture-tap-button',
  fan:          'mdi:fan',
  media_player: 'mdi:speaker',
};

// "#00E8FF" / "#0af" -> "0,232,255". Rend null pour tout le reste (var(), rgb(),
// vide) : une expression CSS n'est pas decomposable ici, on laisse alors le
// fallback theme jouer. Sert a deriver les triplets rgba() depuis la couleur
// saisie, pour ne pas avoir a saisir DEUX FOIS la meme couleur dans l'editeur.
// Nombre depuis le YAML ou l'éditeur (qui écrit des chaînes) ; défaut si vide/invalide.
function _num(v, dflt) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : dflt;
}

function _hexToTriplet(c) {
  if (typeof c !== 'string') return null;
  const m = c.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split('').map(x => x + x).join('') : m[1];
  return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)).join(',');
}

// Triplet d'une couleur de config : hex converti, var(--x) lue via --rgb-x (HA génère ce
// jumeau pour les couleurs hex d'un thème). null si la couleur n'est pas décomposable.
function _triplet(c, dflt) {
  const v = typeof c === 'string' && c.trim().match(/^var\(\s*--([\w-]+)/);
  return v ? `var(--rgb-${v[1]}, ${dflt})` : _hexToTriplet(c);
}

/* ── i18n FR/EN : la clé est la chaîne française (le français s'affiche tel quel) ── */
let _lang = 'en';
const _EN = {
 "Style des lignes": "Row style",
 "Volet : lames et état en clair": "Shutter: slats and plain-text state",
 "Classique (défaut)": "Classic (default)",
 "fenêtre": "window", "porte": "door", "contact": "contact",
 "ouvert": "open", "ouverte": "open", "fermé": "closed", "fermée": "closed",
 "indisponible": "unavailable", "Indisponible": "Unavailable", "inconnu": "unknown", "Inconnu": "Unknown",
 "Porte": "Door", "Fenêtre": "Window", "Portail": "Gate", "Rideau": "Curtain", "Store": "Blind", "Volet": "Shutter",
 "Ouverture": "Opening", "Fermeture": "Closing",
 "Allumé": "On", "Éteint": "Off", "Activé": "On", "Arrêté": "Off",
 "À l'arrêt": "Off", "Au repos": "Idle", "Chauffe": "Heating", "Refroidit": "Cooling", "Sèche": "Drying", "Ventile": "Fan", "Dégivre": "Defrosting",
 "Mode chaud": "Heat mode", "Mode froid": "Cool mode", "pièce": "room",
 "Pile faible": "Low battery", "Alerte": "Alert",
 "défaut : texte du thème — ex rgb(var(--rgb-lavande))": "default: theme text — e.g. rgb(var(--rgb-lavande))",
  'Affichage': 'Display',
  'Seuils et alertes': 'Thresholds and alerts',
  'Effets': 'Effects',
 "(vide)": "(empty)",
 "+ Entité": "+ Entity",
 "+ Séparateur": "+ Divider",
 "ABSENT": "AWAY",
 "ACTIF": "ACTIVE",
 "ALTERATION": "TAMPER",
 "ALTÉRÉ": "TAMPERED",
 "Activer (fumée, fuite, gaz, problème, batterie)": "Enable (smoke, leak, gas, fault, battery)",
 "Afficher en-tête": "Show header",
 "Afficher le type d'entité": "Show entity type",
 "Afficher pied": "Show footer",
 "Alerte si <": "Alert if <",
 "Alerte si >": "Alert if >",
 "Alerte si état": "Alert if state",
 "Alignement": "Alignment",
 "Animation d'entrée": "Entry animation",
 "Apparence": "Appearance",
 "BATTERIE": "BATTERY",
 "BRANCHÉ": "PLUGGED",
 "CALME": "STILL",
 "CAPTEUR": "SENSOR",
 "CHAUFFE": "HEATING",
 "CONNECTÉ": "ONLINE",
 "CONNEXION": "CONNECTIVITY",
 "COURANT": "CURRENT",
 "Centre (défaut)": "Centre (default)",
 "Ces deux couleurs pilotent toute la card : fonds, bordures, boutons, valeurs, badges et jauges en héritent automatiquement.": "These two colours drive the whole card: backgrounds, borders, buttons, values, badges and gauges inherit them automatically.",
 "Colonne de droite": "Right column",
 "Couleur accent": "Accent colour",
 "Couleur d'alerte": "Alert colour",
 "Couleur de l'icône": "Icon colour",
 "Couleur des icônes": "Icon colours",
 "Couleur des noms": "Name colour",
 "Couleur des valeurs": "Value colour",
 "Couleur du glow": "Glow colour",
 "Taille du glow de l'icône": "Icon glow size",
 "Couleur du glow de l'icône": "Icon glow colour",
 "défaut : comme le titre": "default: same as the title",
 "Couleur primaire": "Primary colour",
 "Couleur titre": "Title colour",
 "Couleurs texte & icônes": "Text & icon colours",
 "Descendre": "Move down",
 "Droite": "Right",
 "Durée d'entrée d'une ligne (s)": "Row entry duration (s)",
 "DÉBRANCHÉ": "UNPLUGGED",
 "DÉTECTÉ": "DETECTED",
 "DÉVERR.": "UNLOCKED",
 "Décimales": "Decimals",
 "Décorréler les teintes RGB (avancé)": "Decouple RGB tints (advanced)",
 "Dégradé — arrivée": "Gradient — end",
 "Dégradé — départ": "Gradient — start",
 "ENERGIE": "ENERGY",
 "Effets avancés du titre": "Advanced title effects",
 "En-tête": "Header",
 "Entité *": "Entity *",
 "Entités": "Entities",
 "Entités et séparateurs dans l'ordre souhaité. Cliquer une ligne pour la déplier.": "Entities and dividers in the order you want. Click a row to expand it.",
 "Espacement": "Letter spacing",
 "FAIBLE": "LOW",
 "FENETRE": "WINDOW",
 "FERMETURE...": "CLOSING...",
 "FERMÉ": "CLOSED",
 "FUMEE": "SMOKE",
 "FUMÉE": "SMOKE",
 "Flash de la valeur au changement": "Flash value on change",
 "Flou du fond (px)": "Background blur (px)",
 "Fond de la card": "Card background",
 "Gauche": "Left",
 "Glissement (px)": "Slide (px)",
 "Glow du titre": "Title glow",
 "Glow valeurs & statuts": "Value & status glow",
 "HORS LIGNE": "OFFLINE",
 "HUMIDE": "WET",
 "HUMIDITE": "HUMIDITY",
 "Hériter du card-mod thème": "Inherit card-mod theme",
 "INACTIF": "INACTIVE",
 "INCONNU": "UNKNOWN",
 "INDISPO": "N/A",
 "Icône": "Icon",
 "Icône (mdi)": "Icon (mdi)",
 "Info secondaire": "Secondary info",
 "Intensité du halo": "Glow intensity",
 "Inutile dans le cas normal : les teintes ci-dessous sont déduites des deux couleurs ci-dessus. À ne remplir que pour donner aux fonds/bordures une teinte DIFFÉRENTE de la couleur principale.": "Not needed in the normal case: the tints below are derived from the two colours above. Only fill them in to give backgrounds/borders a tint DIFFERENT from the main colour.",
 "Italique": "Italic",
 "JOUR": "DAY",
 "LECTEUR": "PLAYER",
 "LIBRE": "CLEAR",
 "LUMINOSITE": "ILLUMINANCE",
 "LUMIÈRE": "LIGHT",
 "Label (ligne 1)": "Label (line 1)",
 "Largeur mini (px)": "Min width (px)",
 "Lignes en cascade au chargement": "Cascade rows on load",
 "MAISON · NEO ENTITIES CARD": "HOME · NEO ENTITIES CARD",
 "MOUVEMENT": "MOTION",
 "Majuscules": "Uppercase",
 "Mode alerte": "Alert mode",
 "Monter": "Move up",
 "Mêmes réglages que la neon-markdown-card. Text-shadow ci-dessus, si renseigné, remplace le glow.": "Same settings as the neon-markdown-card. The text-shadow above, if set, replaces the glow.",
 "NUIT": "NIGHT",
 "Nom affiché": "Display name",
 "Nom en blanc (sinon couleur d'alerte)": "White name (otherwise alert colour)",
 "OCCUPATION": "OCCUPANCY",
 "OCCUPÉ": "OCCUPIED",
 "OUVERT": "OPEN",
 "OUVERTURE": "OPENING",
 "OUVERTURE...": "OPENING...",
 "Optionnel. Le flou d'arrière-plan peut devenir opaque après navigation entre onglets (limite du backdrop-filter, corrigée par un F5) — laisser vide en cas de doute.": "Optional. The background blur can turn opaque after switching between tabs (backdrop-filter limitation, fixed by an F5) — leave empty if in doubt.",
 "Options d'affichage": "Display options",
 "PORTE": "DOOR",
 "PORTE GARAGE": "GARAGE DOOR",
 "PRECIPITATIONS": "PRECIPITATION",
 "PRESSION": "PRESSURE",
 "PRISE": "PLUG",
 "PRÉSENCE": "PRESENT",
 "PUISSANCE": "POWER",
 "Pas mini entre 2 lignes (ms)": "Min gap between 2 rows (ms)",
 "Pied de page": "Footer",
 "Police": "Font",
 "Pulse du liseré actif": "Active edge pulse",
 "Période du pulse (s)": "Pulse period (s)",
 "REFROID.": "COOLING",
 "SEC": "DRY",
 "Scintillement du titre": "Title flicker",
 "Seuil batterie faible (%)": "Low battery threshold (%)",
 "Statut associé": "Linked status",
 "Supprimer": "Delete",
 "TENSION": "VOLTAGE",
 "Taille de l'icône": "Icon size",
 "Taille du glow": "Glow size",
 "Glow de l'icône": "Icon glow",
 "défaut : taille du glow du titre": "default: title glow size",
 "Taille titre": "Title size",
 "Teinte RGB accent": "Accent RGB tint",
 "Teinte RGB primaire": "Primary RGB tint",
 "Teinte du fond de ligne (0 à 0.3)": "Row background tint (0 to 0.3)",
 "Texte": "Text",
 "Thème & fond": "Theme & background",
 "Titre": "Title",
 "Titre en dégradé": "Gradient title",
 "VALEUR": "VALUE",
 "VEILLE": "IDLE",
 "VENT": "WIND",
 "VENTILATEUR": "FAN",
 "VERR.": "LOCKED",
 "VERROU": "LOCK",
 "VITESSE": "SPEED",
 "VOLET / STORE": "COVER",
 "domain.objet": "domain.object",
 "défaut : 1.2 × la taille du titre": "default: 1.2 × the title size",
 "défaut : accent — ex #00fff9": "default: accent — e.g. #00fff9",
 "défaut : couleur du titre": "default: title colour",
 "défaut : couleur primaire — ex rgb(var(--rgb-lavande))": "default: primary colour — e.g. rgb(var(--rgb-lavande))",
 "défaut : couleur primaire — ex var(--primary-color)": "default: primary colour — e.g. var(--primary-color)",
 "défaut : texte primaire — ex rgb(var(--rgb-lavande))": "default: primary text — e.g. rgb(var(--rgb-lavande))",
 "ex : rgba(4,16,24,0.82) - ignore si Heriter du card-mod theme": "e.g. rgba(4,16,24,0.82) - ignored if Inherit card-mod theme is on",
 "ex: #00fff9 / var(--accent-color)": "e.g. #00fff9 / var(--accent-color)",
 "ex: #6200EA / var(--primary-color)": "e.g. #6200EA / var(--primary-color)",
 "ex: #FF2E4A / var(--error-color)": "e.g. #FF2E4A / var(--error-color)",
 "ex: #FF3366 / rgb(var(--rgb-lavande)) / var(--primary-color)": "e.g. #FF3366 / rgb(var(--rgb-lavande)) / var(--primary-color)",
 "ex: 0,180,255": "e.g. 0,180,255",
 "ex: 20": "e.g. 20",
 "ex: 60": "e.g. 60",
 "ex: Maison": "e.g. Home",
 "on (ou: on, problem)": "on (or: on, problem)",
 "parcourir": "browse",
 "state ou vide": "state or empty",
 "vide = pas de flou": "empty = no blur",
 "Éditer": "Edit",
 "Épaisseur": "Weight",
 "Étalement total (ms)": "Total spread (ms)",
 "— Séparateur —": "— Divider —",
 "— thème HA —": "— HA theme —"
};
const _t = (fr) => {
  if (_lang === 'fr' || fr == null || fr === '') return fr;
  const k = String(fr).replace(/\s+/g, ' ').trim();
  return _EN[k] ?? fr;
};
const _setLang = (h) => {
  const l = /^fr/i.test(String(h?.locale?.language || h?.language || '')) ? 'fr' : 'en';
  if (l === _lang) return false;
  _lang = l; return true;
};

function binaryLabel(deviceClass, on) {
  const map = {
    door:         on ? 'OUVERT'       : 'FERMÉ',
    window:       on ? 'OUVERT'       : 'FERMÉ',
    garage_door:  on ? 'OUVERT'       : 'FERMÉ',
    opening:      on ? 'OUVERT'       : 'FERMÉ',
    lock:         on ? 'DÉVERR.'      : 'VERR.',
    motion:       on ? 'DÉTECTÉ'      : 'LIBRE',
    presence:     on ? 'PRÉSENCE'     : 'ABSENT',
    occupancy:    on ? 'OCCUPÉ'       : 'LIBRE',
    connectivity: on ? 'CONNECTÉ'     : 'HORS LIGNE',
    smoke:        on ? 'FUMÉE'        : 'OK',
    moisture:     on ? 'HUMIDE'       : 'SEC',
    plug:         on ? 'BRANCHÉ'      : 'DÉBRANCHÉ',
    battery:      on ? 'FAIBLE'       : 'OK',
    vibration:    on ? 'VIBRATION'    : 'CALME',
    tamper:       on ? 'ALTÉRÉ'       : 'OK',
  };
  return _t(map[deviceClass] ?? (on ? 'ACTIF' : 'INACTIF'));
}

// Nombre à décimales fixes, écrit dans la langue de l'interface
function _dec(n, d) {
  return n.toLocaleString(_lang, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false });
}

// Teinte d'un climate. hvac_action dit ce que l'appareil fait ; sans elle, seul le mode est connu.
function climMode(st) {
  if (st.state === 'unavailable' || st.state === 'unknown') return 'dead';
  if (st.state === 'off') return 'off';
  const s = st.attributes.hvac_action || st.state;
  return { heating: 'heat', preheating: 'heat', heat: 'heat', cooling: 'cool', cool: 'cool', idle: 'off', off: 'off' }[s] || '';
}

// Réglage par plage (heat_cool) : deux bornes et aucune consigne unique. null sinon.
function climRange(at) {
  const low = _num(at.target_temp_low, null), high = _num(at.target_temp_high, null);
  return _num(at.temperature, null) === null && low !== null && high !== null ? { gap: high - low } : null;
}

function stateLabel(state) {
  const m = {
    open:'OUVERT', closed:'FERMÉ', opening:'OUVERTURE...', closing:'FERMETURE...',
    on:'ON', off:'OFF', heating:'CHAUFFE', cooling:'REFROID.', idle:'VEILLE',
    heat:'CHAUFFE', cool:'REFROID.', auto:'AUTO', heat_cool:'AUTO',
    unavailable:'INDISPO', unknown:'INCONNU', 'above_horizon':'JOUR', 'below_horizon':'NUIT',
  };
  return _t(m[state]) ?? state.toUpperCase();
}

// device_class de binary_sensor qui mettent la ligne en ALERTE quand 'on'.
// tamper volontairement absent : il reste souvent bloqué à 'on' (capteur
// Zigbee ouvert une fois) → fausse alerte permanente. alert_state pour l'ajouter.
const ALERT_BINARY_DC = new Set(['smoke', 'moisture', 'gas', 'carbon_monoxide', 'safety', 'problem', 'battery', 'heat', 'cold']);

// device_class dont l'état 'on' veut dire « ouvert ».
const OPENING_DC = new Set(['door', 'window', 'garage_door', 'opening', 'lock']);

// ─── Card ─────────────────────────────────────────────────────────────────────
function _necEsc(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

class NeonEntitiesCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._hass   = null;
    this._config = {};
    this._ac     = null; // AbortController — cleanup listeners on rebuild/disconnect
    this._pend = new Map(); // valeur visée +/- en attente d'envoi, par entité (cf _step)
    // flicker du titre : desynchronise par card, comme la neon-markdown-card
    const necRnd = (a, b) => a + Math.random() * (b - a);
    this._flickDur = necRnd(3.5, 5.5);
    this._flickOff = necRnd(-2, 0);
  }

  setConfig(config) {
    if (ENT_IS_LOW_POWER) this.classList.add('low-power');  // coupe le décoratif en boucle (×nb entités) sur iPad/mobile
    this._config = {
      entities:       config.entities       || [],
      header:         config.header         !== undefined ? config.header : {},
      footer:         config.footer         !== undefined ? config.footer : {},
      use_theme_card: config.use_theme_card ?? false,
      color_primary:  config.color_primary  || null,
      color_accent:   config.color_accent   || null,
      rgb_primary:    config.rgb_primary    || null,
      rgb_accent:     config.rgb_accent     || null,
      card_bg:        config.card_bg        || null,
      bg_blur:        config.bg_blur        ?? '',
      name_color:     config.name_color     || null,
      value_color:    config.value_color    || null,
      icon_color:     config.icon_color     || null,
      pulse_active:    config.pulse_active    ?? true,
      flash_on_change: config.flash_on_change ?? false,
      show_label:      config.show_label      ?? false,
      row_style:       config.row_style === 'shutter' ? 'shutter' : '',
      value_glow:      config.value_glow      ?? true,
      alerts:            config.alerts            ?? true,
      battery_threshold: _num(config.battery_threshold, 20),
      // Défauts
      ctrl_width:       _num(config.ctrl_width, 12),
      ctrl_align:       config.ctrl_align       || 'center',
      alert_color:      config.alert_color      || '',
      alert_period:     _num(config.alert_period, 2.8),
      alert_glow:       _num(config.alert_glow, 1),
      alert_bg:         _num(config.alert_bg, 0.08),
      alert_name_white: config.alert_name_white ?? false,
      // Cascade d'entrée
      enter_anim:       config.enter_anim ?? true,
      enter_spread:     _num(config.enter_spread, 360),
      enter_min:        _num(config.enter_min, 50),
      enter_dur:        _num(config.enter_dur, 0.38),
      enter_dx:         _num(config.enter_dx, 10),
    };
    this._build();
    this._syncLight();
  }

  static getConfigElement() { return document.createElement('neon-entities-card-editor'); }
  static getStubConfig() {
    return {
      header: { title: 'Home', icon: 'mdi:home' },
      footer: { enabled: true, text: 'HOME · NEO ENTITIES CARD' },
      entities: [
        { entity: 'switch.gate',       name: 'Gate',  icon: 'mdi:gate' },
        { entity: 'binary_sensor.gate_contact', name: 'Gate sensor' },
        { type: 'divider' },
        { entity: 'cover.living_room_shutter', name: 'Living room shutter', secondary_info: 'state' },
      ],
    };
  }

  _haptic(t) { this.dispatchEvent(new CustomEvent('haptic', { detail: t, bubbles: true, composed: true })); }
  // light au geste, failure si HA refuse (rejet relancé : les .catch existants restent servis)
  _call(d, s, data) {
    this._haptic('light');
    return Promise.resolve(this._hass.callService(d, s, data)).catch(e => { this._haptic('failure'); throw e; });
  }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  getCardSize() {
    const n = (this._config.entities || []).filter(e => e.type !== 'divider').length;
    return Math.ceil(n * 0.55) + 2;
  }

  set hass(hass) {
    const _th = this._hass?.themes, _sel = this._hass?.selectedTheme;
    this._hass = hass;
    if (hass?.themes !== _th || hass?.selectedTheme !== _sel) this._syncLight();
    const _chg = _setLang(hass);   // langue changée : reconstruire (les libellés de build sont figés)
    // Rebuild si le shadowRoot a été vidé (ex: reconnexion après mode edit)
    if (_chg || !this.shadowRoot.querySelector('ha-card')) {
      this._build();
      return;
    }
    this._update();
  }

  // Thème clair = texte du thème sombre. Jugé sur la couleur calculée ici, donc valable
  // aussi pour un thème posé sur la vue seule, que hass.themes.darkMode ignore.
  // card_bg choisi = l'utilisateur gère son contraste, on ne touche à rien.
  _syncLight() {
    if (!this.isConnected) return;   // aucun style calculé hors du document
    const probe = document.createElement('i');
    probe.style.cssText = 'display:none;color:var(--primary-text-color, #fff)';
    this.shadowRoot.appendChild(probe);
    const m = getComputedStyle(probe).color.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/);
    probe.remove();
    const lum = m ? (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) : 255;
    this.classList.toggle('light', lum < 110 && !this._config?.card_bg);
  }

  // ── Styles ─────────────────────────────────────────────────────────────────

  _css() {
    const cfg = _necCssCfg(this._config);
    const hdr = (cfg.header && typeof cfg.header === 'object') ? cfg.header : {};

    const colorPrimary = cfg.color_primary || 'var(--primary-color, #00E8FF)';
    const colorAccent  = cfg.color_accent  || 'var(--accent-color, #00fff9)';
    const titleColor  = hdr.color      || 'rgba(var(--rgb-primary-text-color),0.85)';
    // title_size : un nombre nu ("20") = px ; clamp()/cqi/em passent tels quels
    const hdrTitleSize = (hdr.title_size != null && /^\d*\.?\d+$/.test(String(hdr.title_size).trim()))
      ? `${parseFloat(hdr.title_size)}px` : hdr.title_size;
    const nameColorOn  = cfg.name_color  || 'var(--primary-text-color)';
    const valueColor   = cfg.value_color || 'rgba(var(--nec-cy), 0.75)';
    const iconColor    = cfg.icon_color  || colorPrimary;
    // Triplets RGB alimentant les ~40 rgba() de la card (fonds, bordures, boutons,
    // glows). Ce sont les MEMES couleurs que color_primary/color_accent ci-dessus,
    // juste sous la forme "r,g,b" exigee par rgba() — d'ou la derivation automatique :
    // saisir la couleur en haut suffit, les champs RGB ne servent plus qu'a decorreler
    // volontairement les deux (cas rare). Ordre : champ explicite > derive de la
    // couleur si elle est en hex > fallback theme (identique a avant).
    const rgbPrimary   = cfg.rgb_primary || _triplet(cfg.color_primary, 'var(--rgb-primary-color, 98,0,234)') || 'var(--rgb-primary-color, 98,0,234)';
    const rgbAccent    = cfg.rgb_accent  || _triplet(cfg.color_accent, 'var(--rgb-accent-color, 0,255,249)')  || 'var(--rgb-accent-color, 0,255,249)';
    const cardBgColor  = cfg.card_bg     || 'rgba(10,6,30,0.82)';
    // Police du titre : bloc COPIE de neon-markdown-card telle quelle (chaine de
    // fallback purement locale, sans dependance a un chargement externe type Google
    // Fonts pour le filet de secours — contrairement a l'ancien "'Orbitron', " qui
    // retombait sur system-ui si le @import echouait/etait bloque). hdr.font reste
    // prioritaire quand renseigne, exactement comme t.font_family dans nmc.
    const titleFont = hdr.font
      ? `'${hdr.font}', var(--primary-font-family, 'Rajdhani', 'Share Tech Mono', sans-serif)`
      : "var(--primary-font-family, 'Rajdhani', 'Share Tech Mono', sans-serif)";
    // Header : MEME moteur de titre que la neon-markdown-card (glow 4 couches a
    // coeur blanc, degrade, flicker). Defauts identiques a nmc pour un rendu jumeau.
    const _neonGlow = (color, size) => {
      if (!color) return "";
      const sz = parseInt(size) || 10;
      return `text-shadow:0 0 ${Math.round(sz * 0.2)}px #fff,0 0 ${Math.round(sz * 0.4)}px ${color},0 0 ${Math.round(sz * 0.8)}px ${color},0 0 ${sz}px ${color};`;
    };
    const hdrGlowColor = hdr.glow_color || 'var(--primary-color, #00E8FF)';
    const hdrGlowSize  = Math.max(0, _num(hdr.glow_size, 12));   // 0 = aucun halo
    // nmc : text_shadow explicite PRIORITAIRE sur glow (pas de cumul)
    const hdrGlow = hdr.title_shadow
      ? `text-shadow: ${hdr.title_shadow};`
      : hdr.glow && hdrGlowSize > 0
        ? _neonGlow(hdrGlowColor, hdrGlowSize)
        : '';
    const hdrGradFrom = hdr.gradient_from || 'var(--primary-color, #00E8FF)';
    const hdrGradTo   = hdr.gradient_to   || 'var(--accent-color, #FF50A0)';
    const hdrGrad = hdr.gradient
      ? `background:linear-gradient(90deg,${hdrGradFrom},${hdrGradTo});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;`
      : `color: ${titleColor};`;
    // icone du header : couleur et taille propres, comme la neon-markdown-card
    // (nmc : icon_size par defaut = taille du titre x 1.2, icon_color par defaut = couleur du titre)
    const hdrIconColor = hdr.icon_color || titleColor;
    const hdrIconSize  = hdr.icon_size
      ? (/^[\d.]+$/.test(String(hdr.icon_size)) ? `${hdr.icon_size}px` : hdr.icon_size)
      : (hdrTitleSize ? `calc(${hdrTitleSize} * 1.2)` : 'clamp(8px, 3.1cqi, 14px)');
    const hdrFlick = hdr.flicker
      ? `animation:nec-flicker ${this._flickDur}s ease-in-out infinite ${this._flickOff}s;`
      : '';
    // Typo du titre : poids/espacement/casse/italique configurables (défauts
    // identiques au rendu historique — uppercase + letter-spacing en dur).
    const hdrWeight   = hdr.font_weight ?? 700;
    const hdrSpacing  = hdr.letter_spacing || 'clamp(1px, 0.5cqi, 3px)';
    const hdrUpper    = hdr.uppercase === false ? 'none' : 'uppercase';
    const hdrItalic   = hdr.italic ? 'italic' : 'normal';
    // icone du header : MEME glow que le titre nmc — 4 couches de drop-shadow
    // (coeur blanc 0.2 + 3 halos 0.4/0.8/1.0×size), et RIEN si glow desactive
    // (nmc n'a pas de fallback permanent : net par defaut, glow seulement en opt-in).
    // icon_glow_size : halo propre à l'icône (une icône fine se noie sous le halo du titre) ; vide = glow_size
    // Champ vide = glow du titre ; une valeur propre à l'icône l'emporte, même titre sans glow ; 0 = aucun.
    const iconGlow = (h, on, size, color, k = 'icon_glow_') => {
      const own = parseFloat(h[k + 'size']), s = own >= 0 ? own : size, own_c = h[k + 'color'], c = own_c || color;
      if (s === 0) return 'none';
      if (!(on || own > 0 || own_c)) return '';
      return [[.2, '#fff'], [.4, c], [.8, c], [1, c]].map(([f, v]) => `drop-shadow(0 0 ${f === 1 ? s : Math.round(s * f)}px ${v})`).join(' ');
    };
    const hdrIconGlow = (f => f && `filter:${f};`)(iconGlow(hdr, hdr.glow, hdrGlowSize, hdrGlowColor));

    // FIX fond opaque apres navigation entre onglets : backdrop-filter
    // etait applique INCONDITIONNELLEMENT ici. Or il ne floute que ce qui est
    // reellement peint DERRIERE la card ; apres une navigation SPA, HA recompose la
    // vue et le backdrop n'est plus peint sous la card -> Chrome ne rend plus que la
    // couleur de fond, qui parait opaque. Un F5 reconstruit l'arbre de compositing et
    // "repare" -> signature du bug. La neon-markdown-card voisine ne l'a jamais eu
    // parce qu'elle n'active le blur QUE sur opt-in (shared.bg_blur, defaut "" = rien).
    // On aligne : blur uniquement si bg_blur est demande.
    const blurNum = parseFloat(cfg.bg_blur);
    const blurVal = (!isNaN(blurNum) && blurNum > 0) ? `${blurNum}px`
                  : (cfg.bg_blur === true) ? 'var(--blur-strength, 20px)'
                  : '';
    // !important OBLIGATOIRE ici : card-mod (theme neo-tokyo-v5) injecte son <style>
    // APRES le notre DANS le shadow root de la card, donc a specificite egale il gagne
    // par ordre d'apparition -> nos regles ha-card apparaissent BARREES dans DevTools.
    // Le theme pose `ha-card-backdrop-filter: blur(12px) saturate(150%)`, neutralise par
    // le `transform: translateZ(0)` que card-mod met sur :host (contexte d'empilement =>
    // plus rien derriere a flouter) -> fond opaque. Sans `none !important`, retirer NOTRE
    // backdrop-filter ne change RIEN : c'est celui du theme qui s'applique.
    const blurCss = blurVal
      ? `backdrop-filter: blur(${blurVal}) saturate(160%) !important;
      -webkit-backdrop-filter: blur(${blurVal}) saturate(160%) !important;`
      : `backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;`;

    // use_theme_card : recette de neon-dual-gauge-card — ha-card ne pose NI fond,
    // NI bordure, NI ombre, NI backdrop-filter : tout vient du defaut HA + card-mod/theme.
    // Seule exception : bg_blur explicite dans la config.
    const cardBg = cfg.use_theme_card ? `
      ${blurVal ? blurCss : ''}
    ` : `
      /* !important : card-mod du theme repose sinon background/border par-dessus
         (cf commentaire blurCss). Uniquement dans cette branche : avec
         use_theme_card=true, on VEUT au contraire laisser le theme gagner. */
      background: ${cardBgColor} !important;
      border: 1px solid rgba(var(--nec-uv), 0.45) !important;
      ${blurCss}
      box-shadow:
        0 0 0 1px rgba(var(--nec-bl), 0.06),
        0 8px 32px rgba(0,0,0,0.55),
        0 0 40px rgba(var(--nec-uv), 0.10),
        inset 0 1px 0 rgba(255,255,255,0.05);
    `;

    return `
      /* Orbitron : @font-face embarque dans le document (haut du fichier), hors shadow DOM */

      :host {
        display: block;
        font-family: 'Orbitron', var(--primary-font-family, system-ui, sans-serif);
        border-radius: var(--ha-card-border-radius, 18px);
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        --nec-p:  ${colorPrimary};
        --nec-a:  ${colorAccent};
        --nec-val: ${valueColor};
        --nec-ico: ${iconColor};
        --nec-uv: ${rgbPrimary};
        --nec-cy: ${rgbAccent};
        --nec-bl: var(--nec-uv);
        --nec-ctrl-w: ${cfg.ctrl_width}px;
        --nec-ctrl-justify: ${({ right: 'flex-end', left: 'flex-start' })[cfg.ctrl_align] || 'center'};
        --nec-alert-rgb: ${_triplet(cfg.alert_color, '255,46,74') || 'var(--rgb-error-color, 255,46,74)'};
        --nec-alert-period: ${cfg.alert_period}s;
        --nec-alert-glow: ${cfg.alert_glow};
        --nec-alert-bg: ${cfg.alert_bg};
        ${cfg.alert_name_white ? '--nec-alert-name-rgb: 255,255,255;' : ''}
        --nec-enter-spread: ${cfg.enter_spread}ms;
        --nec-enter-min: ${cfg.enter_min}ms;
        --nec-enter-dur: ${cfg.enter_dur}s;
        --nec-enter-dx: ${cfg.enter_dx}px;
      }

      ha-card {
        border-radius: var(--ha-card-border-radius, 18px);
        overflow: hidden;
        position: relative;
        box-sizing: border-box;
        ${cardBg}
      }

      ${!cfg.use_theme_card ? `
      ha-card::after {
        content: '';
        position: absolute;
        top: -50px; left: -50px;
        width: 180px; height: 180px;
        background: radial-gradient(circle, rgba(var(--nec-uv),0.16) 0%, transparent 70%);
        pointer-events: none;
        z-index: 0;
      }` : ''}

      /* Container global : toutes les tailles cqi du corps se calent sur la
         largeur de la CARD (et non du viewport) → correct en iPad paysage,
         colonnes étroites et sections. Le .hdr garde son propre container. */
      .inner { position: relative; z-index: 1; container-type: inline-size; }

      /* ── Header ── */
      .hdr {
        display: flex; align-items: center; gap: 8px;
        padding: 11px 14px 8px;
        container-type: inline-size;
      }
      .hdr-icon { display: flex; align-items: center; flex-shrink: 0; }
      .hdr-icon ha-icon {
        --mdc-icon-size: ${hdrIconSize};
        color: ${hdrIconColor};
        ${hdrIconGlow}
        ${hdrFlick}
      }
      .hdr-title {
        flex: 1 1 auto;
        font-family: ${titleFont};
        font-size: ${hdrTitleSize ? hdrTitleSize : 'clamp(6px, 2.6cqi, 11px)'};
        padding-left: 8px;
        white-space: normal;
        overflow: visible;
        text-overflow: unset;
        min-width: 0;
        ${hdrGrad}
        font-weight: ${hdrWeight};
        font-style: ${hdrItalic};
        letter-spacing: ${hdrSpacing};
        text-transform: ${hdrUpper};
        ${hdrGlow}
        ${hdrFlick}
        line-height: 1.2;
      }

      /* ── Dividers ── */
      .main-div {
        height: 1px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--nec-p) 55%, transparent), color-mix(in srgb, var(--nec-a) 45%, transparent), color-mix(in srgb, var(--nec-p) 55%, transparent));
        background-size: 200% 100%;
        animation: nec-div-flow 7s linear infinite;
        margin: 0 14px;
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
        mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
      }
      @media (prefers-reduced-motion: reduce) { .main-div { animation: none; } }
      .sect-div {
        height: 1px;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--nec-p) 25%, transparent), color-mix(in srgb, var(--nec-a) 10%, transparent), transparent);
        margin: 2px 14px;
      }

      /* ── Row ── */
      .row {
        display: flex; align-items: center; gap: 10px;
        padding: 7px 14px;
        position: relative;
        border-top: 1px solid rgba(var(--nec-uv),0.08);
        transition: background .2s;
      }
      .row:not([data-entity=""]) { cursor: pointer; }
    .row.on::before {
      content: '';
      position: absolute;
      left: 0;
      top: 5%;
      bottom: 5%;
      width: 3px;
      /* Liseré dérivé de la couleur primaire (sombre → vif → très sombre) */
      background: linear-gradient(to bottom,
        color-mix(in srgb, var(--nec-p) 35%, #000),
        var(--nec-p) 50%,
        color-mix(in srgb, var(--nec-p) 20%, #000)
      );
      border-radius: 0 3px 3px 0;
      /* Shadow "Trou Noir" : rayonnement primaire + cœur électrique accent */
      box-shadow:
        0 0 12px color-mix(in srgb, var(--nec-p) 75%, transparent),       /* rayonnement primaire */
        inset -1px 0 2px color-mix(in srgb, var(--nec-a) 70%, #fff);      /* liseré de foudre (accent) */
      opacity: 0.9;
      border-right: 1px solid color-mix(in srgb, var(--nec-p) 70%, transparent);
      z-index: 2;
    }

    /* Fond de la ligne active : transparent au repos, s'opacifie au survol */
    .row.on {
      border-left: 1px solid color-mix(in srgb, var(--nec-p) 35%, #000);
    }
      .row.on:hover { background: rgba(var(--nec-uv), 0.10) !important; /* teinte primaire en transparence */ }
      .row:hover { background: rgba(var(--nec-uv),0.05) !important; }
      @media (hover: hover) and (prefers-reduced-motion: no-preference) {
        .row:hover::after {
          content: '';
          position: absolute; top: 0; bottom: 0; width: 60px;
          background: linear-gradient(100deg, transparent, rgba(var(--nec-cy),0.07), transparent);
          animation: nec-row-sweep .7s ease-out forwards;
          pointer-events: none;
        }
      }
      @keyframes nec-row-sweep { from { left: -70px; } to { left: 110%; } }
      @keyframes nec-flicker { 0%,19%,21%,23%,25%,54%,56%,100%{opacity:1;} 20%,24%,55%{opacity:.6;} }
      @keyframes nec-div-flow  { from { background-position: 0% 0; } to { background-position: 200% 0; } }

      /* ── FX (1) Pulse du liseré actif — opt-in ── */
      ${cfg.pulse_active ? `
      .row.on::before { animation: nec-edge-pulse 2.6s ease-in-out infinite; }
      @keyframes nec-edge-pulse {
        0%,100% { opacity: .72; box-shadow: 0 0 8px  color-mix(in srgb, var(--nec-p) 70%, transparent), inset -1px 0 2px color-mix(in srgb, var(--nec-a) 70%, #fff); }
        50%     { opacity: 1;   box-shadow: 0 0 16px var(--nec-p),                                        inset -1px 0 3px color-mix(in srgb, var(--nec-a) 70%, #fff); }
      }
      @media (prefers-reduced-motion: reduce) { .row.on::before { animation: none; } }
      ` : ''}

      /* ── FX (3) Flash de la valeur au changement — opt-in (classe posée en JS) ── */
      .sensor-val.nec-flash, .num-val.nec-flash { animation: nec-val-flash .55s ease-out; }
      @keyframes nec-val-flash {
        0%   { background: rgba(var(--nec-cy),0.55); color: #eafffe;
               box-shadow: 0 0 14px rgba(var(--nec-cy),0.7); }
        100% { background: rgba(var(--nec-cy),0.06); color: var(--nec-val);
               box-shadow: none; }
      }
      @media (prefers-reduced-motion: reduce) { .nec-flash { animation: none; } }

      /* ── Icon ── */
      .ico {
        width: 28px; height: 28px; border-radius: 7px;
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0; transition: all .3s;
      }
      .row.on  .ico { background: color-mix(in srgb, var(--nec-ico) 18%, transparent); border: 1px solid color-mix(in srgb, var(--nec-ico) 40%, transparent); box-shadow: 0 0 6px color-mix(in srgb, var(--nec-ico) 25%, transparent), inset 0 0 4px color-mix(in srgb, var(--nec-ico) 10%, transparent); }
      .ico ha-icon { --mdc-icon-size: 14px; transition: color .3s, filter .3s; }
      .row.on  .ico ha-icon { color: color-mix(in srgb, var(--nec-ico) 90%, transparent); filter: drop-shadow(0 0 3px color-mix(in srgb, var(--nec-ico) 70%, transparent)) drop-shadow(0 0 6px color-mix(in srgb, var(--nec-ico) 35%, transparent)); }

      /* ── Meta ── */
      .meta { flex: 1; min-width: 0; }
      .meta-label {
        font-size: clamp(6px, 1.5cqi, 7px);
        letter-spacing: 1.8px;
        margin-bottom: 1px;
        text-transform: uppercase;
        ${cfg.show_label ? '' : 'display: none;'}
      }
      .row.on  .meta-label { color: var(--primary-text-color); opacity: 0.7; }
      .meta-name {
        font-size: clamp(9px, 2.5cqi, 11px);
        letter-spacing: 0.8px;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      ${cfg.show_label ? '' : `
      /* Label masqué → le nom prend la place libérée (plus lisible sur petit écran) */
      .meta-name { font-size: clamp(10px, 2.8cqi, 12.5px); line-height: 1.15; }
      `}
      .row.on  .meta-name { color: ${nameColorOn}; }
      .state-label {
        font-size: 6.5px;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        margin-top: 1px;
        color: rgba(var(--nec-cy),0.40);
      }

      /* ── Toggle (switch / light / boolean) ── */
      .tog {
        width: 38px; height: 22px; border-radius: 11px;
        position: relative; cursor: pointer; flex-shrink: 0;
        transition: all .3s;
        -webkit-tap-highlight-color: transparent;
      }
      .tog.on {
        background: linear-gradient(90deg,
          color-mix(in srgb, var(--nec-p) 55%, transparent),
          color-mix(in srgb, var(--nec-a) 30%, transparent),
          color-mix(in srgb, var(--nec-a) 60%, transparent),
          color-mix(in srgb, var(--nec-p) 55%, transparent));
        background-size: 300% 100%;
        animation: nec-plasma 3.5s linear infinite;
        border: 1px solid color-mix(in srgb, var(--nec-p) 85%, transparent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--nec-p) 40%, transparent);
      }
      @keyframes nec-plasma { from { background-position: 0% 0; } to { background-position: 300% 0; } }
      @media (prefers-reduced-motion: reduce) { .tog.on { animation: none; } }
      /* Teinte de la ligne (style Volet) ou des icônes, éclaircie par le texte : reste lisible quand la couleur primaire du thème est sombre */
      .tog.off { --off: color-mix(in srgb, var(--t, var(--nec-ico)) 65%, var(--primary-text-color, #E8E0FF)); background: color-mix(in srgb, var(--off) 10%, transparent); border: 1px solid color-mix(in srgb, var(--off) 65%, transparent); }
      .tog-thumb {
        position: absolute; top: 2px;
        width: 16px; height: 16px; border-radius: 50%;
        transition: all .3s;
        box-sizing: border-box;
      }
      .tog.on  .tog-thumb { right: 2px; background: linear-gradient(135deg, var(--nec-a), var(--nec-p)); box-shadow: 0 0 8px color-mix(in srgb, var(--nec-p) 90%, transparent); }
      .tog.on  .tog-thumb::after {
        content: '';
        position: absolute; inset: 5px; border-radius: 50%;
        background: var(--primary-text-color, #fff); box-shadow: 0 0 6px var(--primary-text-color, #fff); opacity: .9;
      }
      .tog.off .tog-thumb { left: 2px; background: color-mix(in srgb, var(--off) 30%, transparent); border: 2px solid var(--off); }
      .tog.on  .tog-thumb { transform: translateX(0); }
      .tog.active { transform: scale(0.92); filter: brightness(1.25); }

      /* ── Colonne de droite ── */
      .ctrl {
        display: flex; align-items: center; flex-shrink: 0;
        justify-content: var(--nec-ctrl-justify, flex-end);
        min-width: var(--nec-ctrl-w, 0px);
        /* plafond relatif à la ligne : les capteurs texte longs dépassaient l'ancien 110px fixe */
        max-width: 60%;
      }

      /* ── Status fusionné (status_entity) ── */
      .status-slot { display: flex; align-items: center; flex-shrink: 0; }

      /* ── Binary sensor badge ── */
      .badge {
        font-size: clamp(8px, 2cqi, 9.5px);
        font-weight: 600;
        padding: 2px 7px; border-radius: 4px;
        letter-spacing: .8px; text-transform: uppercase;
        flex-shrink: 0; white-space: nowrap;
      }
      .badge.active   { background: rgba(var(--rgb-error-color, 255,60,60),0.10); color: color-mix(in srgb, rgb(var(--rgb-error-color, 255,60,60)) 75%, var(--primary-text-color, #E8E0FF)); border: 1px solid rgba(var(--rgb-error-color, 255,60,60),0.28); }
      .badge.inactive { background: rgba(var(--nec-cy),0.07); color: rgba(var(--nec-cy),0.55);   border: 1px solid rgba(var(--nec-cy),0.20); }
      .badge.dead     { background: transparent; color: color-mix(in srgb, var(--primary-text-color, #E8E0FF) 65%, transparent); border: 1px dashed color-mix(in srgb, var(--primary-text-color, #E8E0FF) 40%, transparent); }

      /* ── Cover ── */
      .cover-wrap { display: flex; align-items: center; gap: 7px; flex-shrink: 0; }
      .pos-pct  { font-size: clamp(10px,2.4cqi,12px); font-weight: 600; color: var(--primary-text-color); opacity: 0.65; min-width: 26px; text-align: right; }
      .pos-bar  { width: 44px; height: 5px; display: flex; gap: 2px; flex-shrink: 0; }
      /* Ecran tactile (iPad, telephone) : barre masquee, le % suffit. */
      @media (pointer: coarse) { .pos-bar { display: none; } }
      .pos-seg  { flex: 1; height: 100%; border-radius: 1px; background: rgba(var(--nec-uv),0.15); transition: background .35s, box-shadow .35s; }
      .pos-seg.lit {
        background: linear-gradient(180deg, var(--nec-a), var(--nec-p));
        box-shadow: 0 0 4px rgba(var(--nec-cy),0.5);
      }
      .cbtn {
        width: 34px; height: 34px; border-radius: 7px;
        display: flex; align-items: center; justify-content: center;
        border: 1px solid color-mix(in srgb, var(--nec-p) 55%, transparent);
        /* Verre sans backdrop-filter : coûteux sur iPad, et perdu après une navigation entre vues */
        --glass: linear-gradient(145deg, color-mix(in srgb, var(--primary-text-color, #E8E0FF) 20%, transparent), transparent 55%);
        background: var(--glass), color-mix(in srgb, color-mix(in srgb, var(--nec-p) 26%, var(--primary-background-color, #0a0518)) 60%, transparent);
        box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color, #E8E0FF) 32%, transparent), 0 0 5px color-mix(in srgb, var(--nec-p) 22%, transparent);
        cursor: pointer; -webkit-tap-highlight-color: transparent;
        transition: background .15s, box-shadow .15s;
      }
      .cbtn:hover  { background: var(--glass), color-mix(in srgb, var(--nec-p) 48%, var(--primary-background-color, #0a0518)); box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color, #E8E0FF) 32%, transparent), 0 0 10px color-mix(in srgb, var(--nec-p) 45%, transparent); }
      .cbtn:active { background: color-mix(in srgb, var(--nec-p) 65%, var(--primary-background-color, #0a0518)); }
      .cbtn svg { width: 16px; height: 16px; stroke: var(--nec-a); filter: drop-shadow(0 0 3px color-mix(in srgb, var(--nec-a) 70%, transparent)); }

      /* ── Sensor value ── */
      .sensor-val {
        font-size: clamp(10px, 2.4cqi, 12px);
        font-weight: 600;
        color: ${valueColor};
        padding: 2px 7px; border-radius: 4px;
        background: rgba(var(--nec-cy),0.06);
        border: 1px solid rgba(var(--nec-cy),0.18);
        letter-spacing: 0.8px;
        max-width: 100%; min-width: 0; flex-shrink: 1;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }

      /* ── More-info (clic sur la valeur) ── */
      .clickable {
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition: filter .15s, text-shadow .15s;
      }
      .clickable:hover {
        filter: brightness(1.25);
        text-shadow: 0 0 6px color-mix(in srgb, currentColor, transparent 30%);
      }
      .clickable:active { filter: brightness(0.9); }

      /* ── Glow « alarm-like » — opt-in (value_glow) ──
         Importé de la sonos-alarm-card : valeur + statuts rayonnent. */
      ${cfg.value_glow ? `
      /* valeur sensor / number / climate / cover% */
      .sensor-val, .num-val, .pos-pct {
        color: var(--nec-val);
        text-shadow: 0 0 12px color-mix(in srgb, var(--nec-p) 80%, transparent),
                     0 0 24px color-mix(in srgb, var(--nec-a) 45%, transparent);
      }
      .sensor-val { background: transparent; border-color: transparent; }
      /* statut : badge binary_sensor */
      .badge.inactive {
        text-shadow: 0 0 8px rgba(var(--nec-cy),0.7), 0 0 16px rgba(var(--nec-cy),0.3);
        box-shadow: 0 0 10px rgba(var(--nec-cy),0.22);
      }
      .badge.active {
        text-shadow: 0 0 8px rgba(var(--rgb-error-color, 255,60,60),0.9), 0 0 16px rgba(var(--rgb-error-color, 255,60,60),0.4);
        box-shadow: 0 0 12px rgba(var(--rgb-error-color, 255,60,60),0.32);
      }
      /* statut : état texte cover (secondary_info: state) */
      .state-label {
        color: color-mix(in srgb, var(--nec-p) 25%, var(--primary-text-color, #E8E0FF));
        text-shadow: 0 0 8px color-mix(in srgb, var(--nec-p) 70%, transparent),
                     0 0 16px color-mix(in srgb, var(--nec-a) 30%, transparent);
      }
      /* statut : toggle ON rayonne plus fort */
      .tog.on {
        box-shadow: 0 0 10px color-mix(in srgb, var(--nec-p) 70%, transparent),
                    0 0 20px color-mix(in srgb, var(--nec-a) 35%, transparent);
      }
      .tog.on .tog-thumb {
        box-shadow: 0 0 10px color-mix(in srgb, var(--nec-p) 95%, transparent),
                    0 0 18px color-mix(in srgb, var(--nec-a) 50%, transparent);
      }
      ` : ''}

      /* ── Number / Climate ── */
      .num-wrap { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
      .num-val {
        font-size: clamp(9px, 2.5cqi, 11px); font-weight: 700;
        min-width: 36px; text-align: center; letter-spacing: 0.8px;
      }
      .num-val.def  { color: var(--primary-text-color); opacity: 0.85; }
      .nbtn {
        width: 20px; height: 20px; border-radius: 4px;
        display: flex; align-items: center; justify-content: center;
        border: 1px solid rgba(var(--nec-uv),0.35);
        background: rgba(var(--nec-uv),0.10);
        cursor: pointer; font-size: 14px; line-height: 1;
        color: rgba(var(--nec-uv),0.95);
        -webkit-tap-highlight-color: transparent;
        transition: background .15s, box-shadow .15s; user-select: none;
        text-shadow: 0 0 5px rgba(var(--nec-uv),0.7);
        position: relative; touch-action: manipulation; -webkit-touch-callout: none;
      }
      /* Zone tactile 28x36 au lieu de 20x20, sans changer le rendu. Débord
         horizontal = le gap de .num-wrap (4px) : ne mord pas sur .num-val. */
      .nbtn::before { content: ''; position: absolute; inset: -8px -4px; }
      .nbtn:hover  { background: rgba(var(--nec-uv),0.22); box-shadow: 0 0 8px rgba(var(--nec-uv),0.30); }
      .nbtn:active { background: rgba(var(--nec-uv),0.36); }

      /* ── Climate : --m = teinte de l'activité (data-m). Les bornes de la jauge sont celles de l'entité ── */
      .row[data-domain=climate] { --m: var(--primary-text-color); }
      .row[data-m=heat] { --m: var(--warning-color, #FFB800); }
      .row[data-m=cool] { --m: var(--nec-a); }
      .row[data-m=off], .row[data-m=dead] { --m: color-mix(in srgb, var(--primary-text-color) 60%, transparent); }
      .row[data-domain=climate] .ctrl { max-width: none; }
      .clim { display: flex; flex-direction: column; gap: 7px; flex-shrink: 0; }
      .clim-set { display: flex; align-items: center; gap: 7px; }
      .clim .cbtn { user-select: none; touch-action: manipulation; -webkit-touch-callout: none; }
      .num-val.temp {
        min-width: 62px; font-size: 19px; line-height: 1; letter-spacing: 0;
        font-variant-numeric: tabular-nums; color: var(--m);
        ${cfg.value_glow ? 'text-shadow: 0 0 10px color-mix(in srgb, var(--m) 55%, transparent);' : ''}
      }
      .num-val.temp.deg::after { content: '°'; font-size: .58em; opacity: .8; margin-left: 1px; vertical-align: .35em; }
      .num-val.temp.range { font-size: 14px; line-height: 19px; }
      .row[data-m=off] .num-val.temp, .row[data-m=dead] .num-val.temp { text-shadow: none; }
      .row[data-m=dead] .cbtn, .row.nostep .clim .cbtn { opacity: .35; pointer-events: none; }
      .gauge { position: relative; height: 5px; margin: 0 3px; border-radius: 3px; background: color-mix(in srgb, var(--primary-text-color) 14%, transparent); }
      .gauge > * { position: absolute; transition: left .3s, width .3s; }
      .gauge > [hidden] { display: none; }
      .g-gap  { top: 0; bottom: 0; border-radius: 3px; background: var(--m); box-shadow: 0 0 8px var(--m); }
      .g-set  { top: -2px; width: 9px; height: 9px; border-radius: 50%; background: var(--m); transform: translateX(-50%); box-shadow: 0 0 8px var(--m); }
      .g-room { top: -3px; width: 3px; height: 11px; border-radius: 2px; background: var(--primary-text-color); transform: translateX(-50%); box-shadow: 0 0 5px var(--primary-text-color); }

      /* ── Footer ── */
      .footer {
        padding: 6px 14px 9px;
        display: flex; align-items: center; gap: 6px;
        border-top: 1px solid rgba(var(--nec-uv),0.10);
        background: rgba(var(--nec-uv),0.03);
        margin-top: 2px;
      }
      .footer-text {
        font-size: clamp(6px, 1.5cqi, 7px);
        color: var(--primary-text-color);
        opacity: 0.28;
        letter-spacing: 1px;
      }

      /* iPad/mobile : coût des anims × nb d'entités. On COUPE le décoratif en boucle
         (divider qui coule, plasma du toggle, pulse du liseré, sweep au survol) mais
         on GARDE le liseré actif affiché (fixe) + les couleurs/glow statiques. */
      :host(.low-power) .main-div { animation: none; }
      :host(.low-power) .tog.on { animation: none; }
      :host(.low-power) .row.on::before { animation: none; }
      :host(.low-power) .row:hover::after { display: none; }

      /* ── Alerte : fumée, fuite, problème, batterie faible (cf _isAlert) ── */
      .row.alert { background: rgba(var(--nec-alert-rgb, 255,45,70), var(--nec-alert-bg, 0.08)); }
      /* !important : les fonds de survol le portent et effaceraient celui de l'alerte. */
      .row.alert:hover { background: rgba(var(--nec-alert-rgb, 255,45,70), calc(var(--nec-alert-bg, 0.08) + 0.05)) !important; }
      .row.alert::before, :host(.low-power) .row.alert::before {
        background: rgb(var(--nec-alert-rgb, 255,45,70));
        border-right-color: rgb(var(--nec-alert-rgb, 255,45,70));
        box-shadow: 0 0 calc(12px * var(--nec-alert-glow, 1)) rgb(var(--nec-alert-rgb, 255,45,70));
        animation: nec-alert-pulse var(--nec-alert-period, 1.4s) ease-in-out infinite;
      }
      @keyframes nec-alert-pulse { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
      .row.alert .meta-name, .row.alert .badge, .row.alert .sensor-val, .row.alert .num-val {
        color: rgb(var(--nec-alert-name-rgb, var(--nec-alert-rgb, 255,45,70)));
        text-shadow: 0 0 1px #fff,
                     0 0 calc(6px  * var(--nec-alert-glow, 1)) rgba(var(--nec-alert-rgb, 255,45,70), .9),
                     0 0 calc(13px * var(--nec-alert-glow, 1)) rgba(var(--nec-alert-rgb, 255,45,70), .6);
      }
      .row.alert .badge { background: transparent; border-color: transparent; }
      .row.alert .ico {
        background: rgba(var(--nec-alert-rgb, 255,45,70), .16);
        border: 1px solid rgba(var(--nec-alert-rgb, 255,45,70), .55);
        box-shadow: 0 0 calc(8px * var(--nec-alert-glow, 1)) rgba(var(--nec-alert-rgb, 255,45,70), .45);
      }
      .row.alert .ico ha-icon {
        color: rgb(var(--nec-alert-rgb, 255,45,70));
        filter: drop-shadow(0 0 1px #fff) drop-shadow(0 0 calc(5px * var(--nec-alert-glow, 1)) rgb(var(--nec-alert-rgb, 255,45,70)));
      }
      @media (prefers-reduced-motion: reduce) { .row.alert::before { animation: none; opacity: 1; } }

      /* ── Entrée en cascade : 1 fois au chargement (classe .enter, cf _build) ──
         fill-mode backwards : rien ne reste sur la ligne une fois l'entrée finie. */
      /* Pas = étalement total / nb d'intervalles, jamais sous le pas mini : une petite
         card s'étale autant qu'une grande au lieu d'être finie en 80 ms. */
      .entities-list {
        --nec-step: max(var(--nec-enter-min, 50ms), calc(var(--nec-enter-spread, 360ms) / var(--nec-n, 1)));
      }
      .entities-list.enter > .row, .entities-list.enter > .sect-div {
        animation: nec-row-in var(--nec-enter-dur, .38s) cubic-bezier(.2,.7,.2,1) backwards;
        animation-delay: calc(var(--nec-i, 0) * var(--nec-step));
      }
      @keyframes nec-row-in { from { opacity: 0; transform: translateX(calc(-1 * var(--nec-enter-dx, 10px))); } }
      @media (prefers-reduced-motion: reduce) { .entities-list.enter > * { animation: none; } }
      ${cfg.row_style === 'shutter' ? this._cssShutter(cfg) : ''}
      ${this._cssLight(cfg, hdr)}
    `;
  }

  // Thème clair (classe posée par _syncLight) : fond du thème, teintes foncées par le
  // texte, halos retirés. Une couleur choisie dans la config reste telle quelle.
  _cssLight(cfg, hdr) {
    const ink = (c, k) => `color-mix(in srgb, ${c} ${k}%, var(--primary-text-color))`;
    return `
      ${cfg.use_theme_card ? '' : `
      :host(.light) ha-card {
        background: var(--ha-card-background, var(--card-background-color, #fff)) !important;
        border-color: rgba(var(--nec-uv), 0.30) !important;
        box-shadow: 0 2px 12px rgba(0,0,0,0.12);
      }`}
      ${cfg.value_color ? '' : `:host(.light) { --nec-val: ${ink('rgb(var(--nec-cy))', 45)}; }
      :host(.light) .sensor-val { color: var(--nec-val); }`}
      :host(.light) .sensor-val, :host(.light) .num-val, :host(.light) .pos-pct,
      :host(.light) .badge, :host(.light) .state-label, :host(.light) .sub b,
      :host(.light) .sub .strong, :host(.light) .nbtn { text-shadow: none; }
      ${hdr.title_shadow ? '' : ':host(.light) .hdr-title { text-shadow: none; }'}
      :host(.light) .badge.inactive, :host(.light) .state-label { color: ${ink('rgb(var(--nec-cy))', 40)}; }
      :host(.light) .badge.active { color: ${ink('rgb(var(--rgb-error-color, 255,60,60))', 65)}; }
      :host(.light) .num-val.temp { color: ${ink('var(--m)', 45)}; }
      :host(.light) .gauge > * { box-shadow: none; }
      :host(.light) .nbtn { color: ${ink('rgb(var(--nec-uv))', 60)}; }
      :host(.light) .sub b, :host(.light) .sub .strong { color: ${ink('var(--t)', 50)}; }
      :host(.light) .footer-text { opacity: 0.6; }
      :host(.light) .cbtn { box-shadow: inset 0 1px 0 rgba(255,255,255,0.7); }
      :host(.light) .cbtn svg { stroke: ${ink('var(--nec-a)', 45)}; filter: none; }
      :host(.light) .row.alert .meta-name, :host(.light) .row.alert .badge,
      :host(.light) .row.alert .sensor-val, :host(.light) .row.alert .num-val {
        color: ${ink('rgb(var(--nec-alert-rgb))', 80)}; text-shadow: none;
      }
    `;
  }

  // row_style: shutter. --t = teinte de la ligne : icône au repos, sinon couleur de l'état.
  // Placé en fin de feuille : à spécificité égale, ces règles l'emportent.
  _cssShutter(cfg) {
    return `
      .row { --t: var(--nec-ico); isolation: isolate; min-height: 54px; box-sizing: border-box; padding: 8px 14px; }
      .row[data-tone=open] { --t: var(--warning-color, #FFB800); }
      .row[data-tone=heat] { --t: var(--warning-color, #FFB800); }
      .row[data-tone=cool] { --t: var(--nec-a); }
      .row[data-tone=on]   { --t: var(--success-color, #00FFAA); }
      .row[data-tone=off]  { --t: color-mix(in srgb, var(--nec-p) 50%, var(--primary-text-color)); }
      .row[data-tone=dead] { --t: color-mix(in srgb, var(--primary-text-color) 58%, transparent); }
      .row.alert           { --t: rgb(var(--nec-alert-rgb)); }
      .sect-div, .state-label, .pos-pct, .pos-bar { display: none; }
      .status-slot:has(.badge), .row[data-domain=binary_sensor] .ctrl { display: none; }
      .row[data-domain=cover] .ctrl { max-width: none; }

      .meta-name { font-size: clamp(11.5px, 3.2cqi, 13px); line-height: 1.25; letter-spacing: .4px; }
      .sub {
        font-size: 10.5px; font-weight: 700; letter-spacing: .4px; line-height: 1.3; margin-top: 3px;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
      }
      .sub span { white-space: nowrap; }
      .sub .sub-sep { white-space: normal; }
      .sub .sub-sep[hidden] { display: none; }
      .sub i { font-style: normal; }
      .sub b, .sub .strong { color: var(--t); font-weight: 700; ${cfg.value_glow ? 'text-shadow: 0 0 8px color-mix(in srgb, var(--t) 60%, transparent);' : ''} }

      .row .ico { width: 32px; height: 32px; }
      .row.on .ico { background: color-mix(in srgb, var(--t) 16%, transparent); border-color: color-mix(in srgb, var(--t) 45%, transparent); }
      .row .ico ha-icon { --mdc-icon-size: 17px; }
      .row.on .ico ha-icon { color: var(--t); filter: drop-shadow(0 0 5px color-mix(in srgb, var(--t) 65%, transparent)); }

      .row.on { border-left: 0; }
      .row.on:not(.alert)::before { background: var(--t); box-shadow: 0 0 10px var(--t); border: 0; animation: none; }
      /* pulse_active : seul ce qui est ouvert pulse */
      ${cfg.pulse_active ? `
      .row.on[data-tone=open]:not(.alert)::before { animation: nec-edge-open 2.6s ease-in-out infinite; }
      @keyframes nec-edge-open { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }
      :host(.low-power) .row.on[data-tone=open]:not(.alert)::before { animation: none; }
      @media (prefers-reduced-motion: reduce) { .row.on[data-tone=open]:not(.alert)::before { animation: none; } }` : ''}

      .fx {
        position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: hidden;
        background: radial-gradient(ellipse 46% 130% at 100% 50%, color-mix(in srgb, var(--t) 30%, transparent), transparent);
      }
      .row[data-tone=off] .fx { opacity: .35; }
      .row[data-domain=cover] .fx { background: linear-gradient(0deg, color-mix(in srgb, var(--t) 34%, transparent), color-mix(in srgb, var(--t) 5%, transparent) 85%); }
      .slats {
        position: absolute; inset: 0;
        transform: translateY(calc(var(--pos, 1) * -100%));
        transition: transform .4s linear;
        background: repeating-linear-gradient(180deg,
          color-mix(in srgb, var(--nec-p) 34%, var(--primary-background-color, #0a0518)) 0 1px,
          color-mix(in srgb, var(--nec-p) 16%, var(--primary-background-color, #0a0518)) 1px 6px,
          var(--primary-background-color, #05020f) 6px 8px);
      }
      /* Barre basse du volet : pleine aux butées, estompée au milieu de la ligne pour ne pas rayer le texte */
      .slats::after {
        content: ''; position: absolute; inset: auto 0 0; height: 2px;
        --k: calc(16% + 84% * clamp(0, (max(var(--pos, 1), 1 - var(--pos, 1)) - .9) * 10, 1));
        --m: color-mix(in srgb, var(--t) var(--k), transparent);
        background: linear-gradient(90deg, var(--t) 0 10px, var(--m) 46px calc(100% - 12px), var(--t));
      }
      @media (prefers-reduced-motion: reduce) { .slats { transition: none; } }
    `;
  }

  // ── Build ──────────────────────────────────────────────────────────────────

  _build() {
    // Annule tous les listeners précédents avant rebuild
    if (this._ac) { this._ac.abort(); this._ac = null; }
    this._ac = new AbortController();
    const sig = this._ac.signal;

    const cfg = this._config;
    const hdr = cfg.header;
    const ftr = cfg.footer;

    const showHeader = hdr !== false && !(typeof hdr === 'object' && hdr.enabled === false);
    const showFooter = ftr !== false && !(typeof ftr === 'object' && ftr.enabled === false);

    this.shadowRoot.innerHTML = `
      <style>${this._css()}</style>
      <ha-card>
        <div class="inner">
          ${showHeader ? this._tplHeader() : ''}
          ${showHeader ? '<div class="main-div"></div>' : ''}
          <div class="entities-list"></div>
          ${showFooter ? `
          <div class="footer">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(var(--nec-uv),0.5)" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span class="footer-text footer-content"></span>
          </div>` : ''}
        </div>
      </ha-card>
    `;

    this._renderEntities(sig);
    const now = performance.now();
    if (this._bornAt === undefined) this._bornAt = now;
    if (this._config.enter_anim !== false && now - this._bornAt < 1000) this.shadowRoot.querySelector('.entities-list')?.classList.add('enter');
    if (this._hass) this._update();
  }

  _tplHeader() {
    const hdr = (this._config.header && typeof this._config.header === 'object') ? this._config.header : {};
    const icon  = hdr.icon  || '';
    const title = hdr.title || '';
    return `
      <div class="hdr">
        ${icon  ? `<div class="hdr-icon"><ha-icon icon="${_necEsc(icon)}"></ha-icon></div>` : ''}
        ${title ? `<span class="hdr-title">${_necEsc(title)}</span>` : ''}
      </div>`;
  }

  // ── Render rows ─────────────────────────────────────────────────────────────

  _renderEntities(sig) {
    const list = this.shadowRoot.querySelector('.entities-list');
    if (!list) return;
    list.innerHTML = '';

    const shutter = this._config.row_style === 'shutter';
    let k = 0;   // rang dans la cascade d'entrée (lignes + séparateurs)
    (this._config.entities || []).forEach((item, i) => {
      if (item.type === 'divider') {
        const d = document.createElement('div');
        d.className = 'sect-div';
        d.style.setProperty('--nec-i', k++);
        list.appendChild(d);
        return;
      }

      const domain = (item.entity || '').split('.')[0];
      const row    = document.createElement('div');
      // La row reste toujours "on" visuellement (ne pas éteindre la ligne quand
      // un switch est off) — comportement voulu partout, pas seulement mobile.
      row.className    = 'row on';
      row.dataset.index  = i;
      row.dataset.entity = item.entity || '';
      row.dataset.domain = domain;
      row.style.setProperty('--nec-i', k++);

      const label = (item.label || this._domainLabel(domain)).toUpperCase();
      const name  = item.name || item.entity || '';
      const icon  = item.icon || DOMAIN_ICONS[domain] || 'mdi:help-circle-outline';

      // status_entity : fusionne une 2e entité (capteur associé) sur la même
      // ligne — badge si binary_sensor, chip valeur sinon. Ex : switch porte
      // de garage + binary_sensor FERMÉ/OUVERT.
      const statusDom = item.status_entity ? item.status_entity.split('.')[0] : '';
      const statusSlot = item.status_entity
        ? `<div class="status-slot">${statusDom === 'binary_sensor'
            ? '<div class="badge inactive"></div>'
            : '<span class="sensor-val clickable status-val"></span>'}</div>`
        : '';

      row.innerHTML = `
        <div class="ico"><ha-icon icon="${_necEsc(icon)}"></ha-icon></div>
        <div class="meta">
          <div class="meta-label">${_necEsc(label)}</div>
          <div class="meta-name">${_necEsc(name)}</div>
          ${item.secondary_info === 'state' ? `<div class="state-label"></div>` : ''}
          ${shutter ? '<div class="sub"><span class="sub-main"><b></b><i></i></span><span class="sub-sep" hidden> · </span><span class="sub-stat clickable"></span></div>' : ''}
        </div>
        ${statusSlot}
        <div class="ctrl"></div>
        ${shutter ? `<div class="fx">${domain === 'cover' ? '<div class="slats"></div>' : ''}</div>` : ''}
      `;
      if (shutter) row.querySelector('.sub-stat').addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.status_entity || item.entity); }, { signal: sig });

      if (item.status_entity) {
        const sv = row.querySelector('.status-val');
        if (sv) sv.addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.status_entity); }, { signal: sig });
        const sb = row.querySelector('.status-slot .badge');
        if (sb) { sb.classList.add('clickable'); sb.addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.status_entity); }, { signal: sig }); }
      }

      this._buildControl(row, item, domain, sig);
      // Clic n'importe où sur la ligne → more-info, comme la card entities native.
      // Tous les contrôles font stopPropagation : ils gardent leur propre action.
      if (item.entity) row.addEventListener('click', () => this._moreInfo(item.entity), { signal: sig });
      list.appendChild(row);
    });
    list.style.setProperty('--nec-n', Math.max(1, k - 1));   // nb d'intervalles de la cascade
  }

  _domainLabel(domain) {
    const m = {
      switch:'SWITCH', input_boolean:'SWITCH', automation:'AUTOMATION',
      light:'LUMIÈRE', binary_sensor:'CAPTEUR', cover:'VOLET / STORE',
      sensor:'CAPTEUR', number:'VALEUR', input_number:'VALEUR',
      climate:'CLIMATE', lock:'VERROU', fan:'VENTILATEUR', media_player:'LECTEUR',
    };
    return _t(m[domain]) || domain.replace('_', ' ');
  }

  _buildControl(row, item, domain, sig) {
    const ctrl = row.querySelector('.ctrl');
    const opts = sig ? { signal: sig } : {};

    switch (domain) {
      case 'switch':
      case 'input_boolean':
      case 'automation':
      case 'light': {
        const tog = document.createElement('div');
        tog.className = 'tog off';
        tog.innerHTML = '<div class="tog-thumb"></div>';
        tog.addEventListener('click', e => {
          e.stopPropagation();
          if (!this._hass || !item.entity) return;
          const st = this._hass.states[item.entity];
          if (!st) return;
          const eDomain   = item.entity.split('.')[0];
          const svcDomain = eDomain === 'light'      ? 'light'
                          : eDomain === 'automation' ? 'automation'
                          : eDomain === 'input_boolean' ? 'input_boolean'
                          : 'switch';
          if (item.tap_action === 'impulse') {
            const delay = item.impulse_duration ?? 500;
            // Feedback visuel : toggle ON pendant la durée de l'impulsion
            tog.classList.remove('off');
            tog.classList.add('on', 'active');
            this._call(svcDomain, 'turn_on', { entity_id: item.entity });
            // Jamais annulé (déconnexion, rebuild) : sans ce turn_off, le relais resterait fermé.
            setTimeout(() => {
              Promise.resolve(this._hass.callService(svcDomain, 'turn_off', { entity_id: item.entity }))
                .catch(e => { this._haptic('failure'); throw e; });
              tog.classList.remove('on', 'active');
              tog.classList.add('off');
            }, delay);
          } else {
            tog.classList.add('active');
            this._call(svcDomain, st.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: item.entity });
            setTimeout(() => tog.classList.remove('active'), 200);
          }
        });
        ctrl.appendChild(tog);
        break;
      }

      case 'binary_sensor': {
        const b = document.createElement('span');
        b.className = 'badge inactive clickable';
        b.textContent = '—';
        b.addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.entity); }, opts);
        ctrl.appendChild(b);
        break;
      }

      case 'cover': {
        const wrap = document.createElement('div');
        wrap.className = 'cover-wrap';
        wrap.innerHTML = `
          <span class="pos-pct clickable">—</span>
          <div class="pos-bar clickable"><div class="pos-seg"></div><div class="pos-seg"></div><div class="pos-seg"></div><div class="pos-seg"></div><div class="pos-seg"></div></div>
          <div class="cbtn cbtn-open">${SVG.up}</div>
          <div class="cbtn cbtn-stop">${SVG.stop}</div>
          <div class="cbtn cbtn-close">${SVG.down}</div>
        `;
        wrap.querySelector('.cbtn-open' ).addEventListener('click', e => { e.stopPropagation(); this._svc('cover', 'open_cover',  item.entity); }, opts);
        wrap.querySelector('.cbtn-stop' ).addEventListener('click', e => { e.stopPropagation(); this._svc('cover', 'stop_cover',  item.entity); }, opts);
        wrap.querySelector('.cbtn-close').addEventListener('click', e => { e.stopPropagation(); this._svc('cover', 'close_cover', item.entity); }, opts);
        wrap.querySelector('.pos-pct').addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.entity); }, opts);
        wrap.querySelector('.pos-bar').addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.entity); }, opts);
        ctrl.appendChild(wrap);
        break;
      }

      case 'sensor': {
        const v = document.createElement('span');
        v.className = 'sensor-val clickable'; v.textContent = '—';
        v.addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.entity); }, opts);
        ctrl.appendChild(v);
        break;
      }

      case 'number':
      case 'input_number': {
        const wrap = document.createElement('div');
        wrap.className = 'num-wrap';
        wrap.innerHTML = `
          <div class="nbtn nbtn-dec">−</div>
          <span class="num-val def clickable">—</span>
          <div class="nbtn nbtn-inc">+</div>
        `;
        this._bindStep(wrap.querySelector('.nbtn-dec'), item.entity, -1, sig);
        this._bindStep(wrap.querySelector('.nbtn-inc'), item.entity, +1, sig);
        wrap.querySelector('.num-val').addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.entity); }, opts);
        ctrl.appendChild(wrap);
        break;
      }

      case 'climate': {
        const wrap = document.createElement('div');
        wrap.className = 'clim';
        wrap.innerHTML = `
          <div class="clim-set">
            <div class="cbtn clim-dec">${SVG.stop}</div>
            <span class="num-val temp clickable">—</span>
            <div class="cbtn clim-inc">${SVG.plus}</div>
          </div>
          <div class="gauge"><i class="g-gap" hidden></i><i class="g-set" hidden></i><i class="g-room" hidden></i></div>
        `;
        this._bindStep(wrap.querySelector('.clim-dec'), item.entity, -1, sig);
        this._bindStep(wrap.querySelector('.clim-inc'), item.entity, +1, sig);
        wrap.querySelector('.num-val').addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.entity); }, opts);
        ctrl.appendChild(wrap);
        break;
      }

      case 'button': {
        // Un bouton n'a pas d'état on/off, mais on veut le confort d'un switch :
        // toggle en mode IMPULSION — s'allume, appelle button.press, se rééteint
        // après impulse_duration (défaut 500ms). Look de switch, geste = pression.
        const tog = document.createElement('div');
        tog.className = 'tog off';
        tog.innerHTML = '<div class="tog-thumb"></div>';
        tog.addEventListener('click', e => {
          e.stopPropagation();
          if (!this._hass || !item.entity) return;
          const delay = item.impulse_duration ?? 500;
          tog.classList.remove('off');
          tog.classList.add('on', 'active');
          this._call('button', 'press', { entity_id: item.entity });
          setTimeout(() => {
            tog.classList.remove('on', 'active');
            tog.classList.add('off');
          }, delay);
        }, opts);
        ctrl.appendChild(tog);
        break;
      }

      default: {
        // Fallback: afficher state brut
        const v = document.createElement('span');
        v.className = 'sensor-val clickable'; v.textContent = '—';
        v.addEventListener('click', e => { e.stopPropagation(); this._moreInfo(item.entity); }, opts);
        ctrl.appendChild(v);
        break;
      }
    }
  }

  // ── Update ─────────────────────────────────────────────────────────────────

  _update() {
    if (!this._hass) return;
    const sr = this.shadowRoot;
    if (!sr.querySelector('.entities-list')) return;

    // footer
    const fc = sr.querySelector('.footer-content');
    if (fc) {
      const ftr = this._config.footer;
      const ftxt = (ftr && typeof ftr === 'object' && ftr.text)
        ? ftr.text
        : ((this._config.header?.title || 'NEO') + ' · NEO ENTITIES CARD').toUpperCase();
      fc.textContent = ftxt;
    }

    sr.querySelectorAll('.row[data-entity]').forEach(row => {
      const entityId = row.dataset.entity;
      const domain   = row.dataset.domain;
      const idx      = parseInt(row.dataset.index);
      const item     = this._config.entities[idx];
      if (!item || !entityId) return;

      const st = this._hass.states[entityId];
      if (!st) return;  // entité absente : laisser la row telle quelle (toujours "on")

      // La row reste toujours allumée (ne pas griser la ligne sur un switch off) —
      // seul le toggle reflète l'état on/off, pas la row entière.
      row.classList.add('on');
      row.classList.remove('off');
      row.classList.toggle('alert', this._isAlert(item, st, domain));

      // secondary_info state label
      const sl = row.querySelector('.state-label');
      if (sl) sl.textContent = stateLabel(st.state);

      // status_entity fusionné sur la ligne
      if (item.status_entity) {
        const sst = this._hass.states[item.status_entity];
        const slot = row.querySelector('.status-slot');
        if (slot && sst) {
          const sdom = item.status_entity.split('.')[0];
          if (sdom === 'binary_sensor') {
            const sb = slot.querySelector('.badge');
            if (sb) {
              this._setBadge(sb, sst);
            }
          } else {
            const sv = slot.querySelector('.status-val');
            if (sv) {
              const unit = sst.attributes.unit_of_measurement || '';
              const raw  = parseFloat(sst.state);
              const disp = isNaN(raw) ? stateLabel(sst.state) : raw.toFixed(Math.min(item.status_decimal_places ?? 1, 6));
              this._setVal(sv, disp + (unit ? '\u202F' + unit : ''));
            }
          }
        }
      }

      // icone: config > attribut HA > device_class > domaine
      if (!item.icon) {
        const haIcon = row.querySelector('.ico ha-icon');
        if (haIcon) {
          const dcIconMap = {
            temperature:'mdi:thermometer', humidity:'mdi:water-percent',
            pressure:'mdi:gauge', illuminance:'mdi:brightness-5',
            battery:'mdi:battery', power:'mdi:flash', energy:'mdi:lightning-bolt',
            voltage:'mdi:sine-wave', current:'mdi:current-ac',
            co2:'mdi:molecule-co2', pm25:'mdi:air-filter', pm10:'mdi:air-filter',
            moisture:'mdi:water-percent', distance:'mdi:ruler',
            speed:'mdi:speedometer', wind_speed:'mdi:weather-windy',
            precipitation:'mdi:weather-rainy', uv_index:'mdi:sun-wireless',
            door:'mdi:door', window:'mdi:window-open', garage_door:'mdi:garage',
            motion:'mdi:motion-sensor', presence:'mdi:account',
            occupancy:'mdi:account', connectivity:'mdi:wifi',
            smoke:'mdi:smoke-detector', lock:'mdi:lock',
          };
          const dc = st.attributes.device_class || '';
          const resolved = st.attributes.icon || dcIconMap[dc] || null;
          if (resolved) haIcon.setAttribute('icon', resolved);
        }
      }

      // label dynamique sensor (device_class)
      if (domain === 'sensor' && !item.label) {
        const ml = row.querySelector('.meta-label');
        if (ml) {
          const dcMap = {
            temperature:'TEMPERATURE', humidity:'HUMIDITE', pressure:'PRESSION',
            illuminance:'LUMINOSITE', battery:'BATTERIE', power:'PUISSANCE',
            energy:'ENERGIE', voltage:'TENSION', current:'COURANT',
            co2:'CO2', pm25:'PM2.5', pm10:'PM10', moisture:'HUMIDITE',
            distance:'DISTANCE', speed:'VITESSE', wind_speed:'VENT',
            precipitation:'PRECIPITATIONS', uv_index:'UV',
          };
          const dc = st.attributes.device_class || '';
          ml.textContent = _t(dcMap[dc]) || dc.replace('_',' ').toUpperCase() || _t('CAPTEUR');
        }
      }

      this._updateControl(row, domain, st, item);
      if (this._config.row_style === 'shutter') this._updateShutter(row, domain, st, item);
    });
  }

  // row_style: shutter — ligne d'état en clair, teinte (data-tone) et position des lames (--pos).
  _updateShutter(row, domain, st, item) {
    const cap  = t => t ? t[0].toUpperCase() + t.slice(1).toLowerCase() : '';
    const gone = s => s === 'unavailable' || s === 'unknown';
    const sst  = item.status_entity?.startsWith('binary_sensor.') ? this._hass.states[item.status_entity] : null;
    const sdc  = sst?.attributes.device_class || '';
    const sOn  = sst?.state === 'on';
    let tone = sst && sOn && OPENING_DC.has(sdc) ? 'open' : '';
    let strong = '', plain = '', stat = '', statStrong = false;

    // [sujet au féminin ?, sujet] : « fenêtre ouverte », « contact fermé »
    if (sst) {
      const [fem, noun] = { window: [1, 'fenêtre'], door: [1, 'porte'], garage_door: [1, 'porte'], opening: [0, 'contact'] }[sdc] || [];
      stat = gone(sst.state) ? (noun ? _t(noun) + ' ' : '') + _t('indisponible')
           : noun ? _t(noun) + ' ' + _t((sOn ? 'ouvert' : 'fermé') + (fem ? 'e' : ''))
           : binaryLabel(sdc, sOn).toLowerCase();
      statStrong = sOn || gone(sst.state);
    }

    if (st.state === 'unavailable') {
      tone = tone || 'dead';
      plain = _t('Indisponible');
    } else switch (domain) {
      case 'cover': {
        const raw = parseFloat(st.attributes.current_position);
        const pos = Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : { open: 100, closed: 0 }[st.state];
        // position inconnue pendant un mouvement : les lames gardent la dernière connue
        if (pos !== undefined) row.style.setProperty('--pos', pos / 100);
        const [fem, noun] = { garage: [1, 'Porte'], door: [1, 'Porte'], window: [1, 'Fenêtre'], gate: [0, 'Portail'],
          curtain: [0, 'Rideau'], awning: [0, 'Store'], blind: [0, 'Store'], shade: [0, 'Store'] }[st.attributes.device_class] || [0, 'Volet'];
        const pct = Number.isFinite(raw) ? Math.round(pos) + '\u202F%' : '';
        if (st.state === 'opening' || st.state === 'closing') { strong = _t(st.state === 'opening' ? 'Ouverture' : 'Fermeture'); plain = pct; }
        else plain = _t(noun) + ' ' + (pos === 0 ? _t('fermé' + (fem ? 'e' : '')) : pct || (pos === 100 ? _t('ouvert' + (fem ? 'e' : '')) : _t('inconnu')));
        break;
      }
      case 'switch': case 'input_boolean': case 'automation': case 'light': {
        const on = st.state === 'on';
        if (sst) {        // l'interrupteur commande, le capteur associé dit l'état
          if (gone(sst.state)) { tone = 'dead'; plain = _t('Indisponible'); }
          else strong = cap(binaryLabel(sdc, sOn));
          stat = '';
          break;
        }
        if (gone(st.state)) { tone = 'dead'; plain = _t('Inconnu'); break; }
        tone = on ? 'on' : 'off';
        if (on) strong = _t(domain === 'light' ? 'Allumé' : 'Activé'); else plain = _t(domain === 'light' ? 'Éteint' : 'Arrêté');
        if (on && domain === 'light' && st.attributes.brightness) plain = Math.round(st.attributes.brightness / 2.55) + '\u202F%';
        break;
      }
      case 'binary_sensor': {
        const on = st.state === 'on', dc = st.attributes.device_class || '';
        if (gone(st.state)) { tone = 'dead'; plain = _t('Inconnu'); break; }
        if (on) tone = OPENING_DC.has(dc) ? 'open' : 'on';
        strong = cap(binaryLabel(dc, on));
        break;
      }
      case 'climate': {
        const m = climMode(st), act = st.attributes.hvac_action, room = _num(st.attributes.current_temperature, null);
        if (gone(st.state)) { tone = tone || 'dead'; plain = _t('Inconnu'); break; }
        tone = tone || m;
        const txt = st.state === 'off' ? _t("À l'arrêt")
          : act ? _t({ heating: 'Chauffe', preheating: 'Chauffe', cooling: 'Refroidit', idle: 'Au repos', off: "À l'arrêt", drying: 'Sèche', fan: 'Ventile', defrosting: 'Dégivre' }[act]) || cap(stateLabel(act))
          : _t({ heat: 'Mode chaud', cool: 'Mode froid' }[st.state]) || cap(stateLabel(st.state));
        if (m === 'heat' || m === 'cool') strong = txt; else plain = txt;
        if (!sst && room !== null) stat = _t('pièce') + ' ' + _dec(room, room % 1 ? 1 : 0) + '°';
        break;
      }
      case 'button': break;
      default:
        if (row.classList.contains('alert')) strong = _t(st.attributes.device_class === 'battery' ? 'Pile faible' : 'Alerte');
        else if (!this._config.show_label) plain = cap(item.label || this._domainLabel(domain));
    }

    const set = (sel, t) => { const el = row.querySelector(sel); if (el.textContent !== t) el.textContent = t; };
    const both = !!stat && !!(strong || plain);
    set('.sub-main b', strong);
    set('.sub-main i', (strong && plain ? ' ' : '') + plain);
    set('.sub-stat', both ? stat : '');
    row.querySelector('.sub-sep').hidden = !both;
    row.querySelector('.sub-stat').classList.toggle('strong', statStrong);
    if (row.dataset.tone !== tone) row.dataset.tone = tone;
  }

  // Ligne en ALERTE. Auto : binary_sensor 'on' d'un device_class de danger
  // (ALERT_BINARY_DC), ou sensor batterie <= battery_threshold. Par entité :
  // alert: false (jamais), alert_state: 'on' | [...] (ces états alertent, pour un
  // capteur sans device_class), alert_below / alert_above (seuils numériques).
  _isAlert(item, st, domain) {
    if (!this._config.alerts || item.alert === false) return false;
    const s = st.state;
    if (s === 'unavailable' || s === 'unknown') return false;
    if (item.alert_state != null && item.alert_state !== '')
      return [].concat(item.alert_state).flatMap(v => String(v).split(',')).map(v => v.trim()).includes(s);
    const n = parseFloat(s);
    const lo = _num(item.alert_below, null), hi = _num(item.alert_above, null);
    if (lo !== null || hi !== null)
      return !isNaN(n) && ((lo !== null && n < lo) || (hi !== null && n > hi));
    const dc = st.attributes.device_class || '';
    if (domain === 'binary_sensor') return s === 'on' && ALERT_BINARY_DC.has(dc);
    if (domain === 'sensor' && dc === 'battery') return !isNaN(n) && n <= this._config.battery_threshold;
    return false;
  }

  // Un capteur sans état connu n'est ni ouvert ni fermé : badge neutre
  _setBadge(b, st) {
    const on = st.state === 'on', dead = st.state === 'unavailable' || st.state === 'unknown';
    b.className   = 'badge clickable ' + (dead ? 'dead' : on ? 'active' : 'inactive');
    b.textContent = dead ? stateLabel(st.state) : binaryLabel(st.attributes.device_class || '', on);
  }

  _updateControl(row, domain, st, item) {
    switch (domain) {
      case 'switch':
      case 'input_boolean':
      case 'automation':
      case 'light': {
        const tog = row.querySelector('.tog');
        if (!tog) return;
        // Ne pas écraser pendant une impulsion en cours
        if (tog.classList.contains('active')) break;
        const on = st.state === 'on';
        tog.classList.toggle('on', on); tog.classList.toggle('off', !on);
        break;
      }
      case 'binary_sensor': {
        const b = row.querySelector('.ctrl .badge');
        if (!b) return;
        this._setBadge(b, st);
        const ml = row.querySelector('.meta-label');
        if (ml && !this._config.entities[parseInt(row.dataset.index)]?.label) {
          const dcMap = {
            door:'PORTE', window:'FENETRE', garage_door:'PORTE GARAGE',
            opening:'OUVERTURE', motion:'MOUVEMENT', presence:'PRESENCE',
            occupancy:'OCCUPATION', connectivity:'CONNEXION', smoke:'FUMEE',
            moisture:'HUMIDITE', vibration:'VIBRATION', lock:'VERROU',
            plug:'PRISE', battery:'BATTERIE', tamper:'ALTERATION',
          };
          const dc = st.attributes.device_class || '';
          ml.textContent = _t(dcMap[dc]) || dc.replace('_',' ').toUpperCase() || _t('CAPTEUR');
        }
        break;
      }
      case 'cover': {
        const pct  = row.querySelector('.pos-pct');
        const segs = row.querySelectorAll('.pos-seg');
        if (!pct || !segs.length) return;
        const pos = st.attributes.current_position ?? null;
        const lit = pos !== null ? Math.round(pos / 100 * segs.length) : 0;
        segs.forEach((sg, k) => sg.classList.toggle('lit', k < lit));
        pct.textContent = pos !== null ? pos + '%' : stateLabel(st.state).replace('...', '');
        row.querySelector('.pos-bar').style.display = pos !== null ? '' : 'none';   // sans position, la barre resterait vide
        break;
      }
      case 'sensor': {
        const v = row.querySelector('.sensor-val');
        if (!v) return;
        const unit = st.attributes.unit_of_measurement || '';
        const raw  = parseFloat(st.state);
        const display = isNaN(raw) ? st.state : raw.toFixed(Math.min(item.decimal_places ?? 1, 6));
        this._setVal(v, display + (unit ? '\u202F' + unit : ''));
        break;
      }
      case 'number':
      case 'input_number': {
        const v = row.querySelector('.num-val');
        if (!v) return;
        const raw  = parseFloat(st.state);
        if (this._pendHold(row.dataset.entity, raw)) break;
        const unit = st.attributes.unit_of_measurement || '';
        const step = parseFloat(st.attributes.step) || 1;
        // display with same decimals as step
        const dec  = (step % 1 !== 0) ? String(step).split('.')[1].length : 0;
        this._setVal(v, (isNaN(raw) ? '—' : raw.toFixed(dec)) + (unit ? '\u202F' + unit : ''));
        break;
      }
      case 'climate': {
        const v = row.querySelector('.num-val');
        if (!v) return;
        const setpt = _num(st.attributes.temperature ?? st.attributes.target_temp_low, null);
        const held  = this._pendHold(row.dataset.entity, setpt);
        this._drawClimate(row, st, held ? this._pend.get(row.dataset.entity).val : setpt, held);
        break;
      }
      case 'button': {
        // Rien \u00E0 mettre \u00E0 jour : le toggle impulse g\u00E8re son propre \u00E9tat visuel
        // (on/off au clic). L'\u00E9tat HA d'un button ('unknown') ne doit pas le toucher.
        break;
      }

      default: {
        const v = row.querySelector('.sensor-val');
        if (!v) return;
        const unit = st.attributes.unit_of_measurement || '';
        this._setVal(v, st.state + (unit ? '\u202F' + unit : ''));
        break;
      }
    }
  }

  // Consigne et jauge. `held` : consigne en cours de réglage, montrée même à l'arrêt.
  // Réglage par plage : `target` = borne basse, et la jauge remplit la plage au lieu de l'écart à la pièce.
  _drawClimate(row, st, target, held) {
    const at = st.attributes, m = climMode(st), v = row.querySelector('.num-val');
    const step = parseFloat(at.target_temp_step) || 1;
    const show = m !== 'dead' && target !== null && (held || st.state !== 'off');
    if (row.dataset.m !== m) row.dataset.m = m;
    row.classList.toggle('nostep', target === null);
    const rg = climRange(at), dec = step % 1 ? String(step).split('.')[1].length : 0;
    v.classList.toggle('deg', show);
    v.classList.toggle('range', show && !!rg);
    this._setVal(v, show ? _dec(target, dec) + (rg ? '–' + _dec(target + rg.gap, dec) : '') : st.state === 'off' ? 'OFF' : '—');

    const min = _num(at.min_temp, 7), max = _num(at.max_temp, 35), room = m === 'dead' ? null : _num(at.current_temperature, null);
    const pc = x => max > min ? Math.max(0, Math.min(100, (x - min) / (max - min) * 100)) : 0;
    const put = (sel, on, left, width) => {
      const el = row.querySelector(sel);
      el.hidden = !on;
      if (on) { el.style.left = left + '%'; if (width !== undefined) el.style.width = width + '%'; }
    };
    const b = pc(target ?? 0), a = pc(room ?? 0), c = rg ? pc(target + rg.gap) : a;
    put('.g-room', room !== null, a);
    put('.g-set', show && !rg, b);
    put('.g-gap', show && (!!rg || room !== null), Math.min(b, c), Math.abs(b - c));
  }

  // ── Service helpers ─────────────────────────────────────────────────────────

  _svc(domain, service, entityId) {
    if (!this._hass || !entityId) return;
    this._call(domain, service, { entity_id: entityId });
  }

  // Ouvre la boîte de dialogue more-info native de HA pour l'entité donnée.
  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent('hass-more-info', {
      detail: { entityId },
      bubbles: true, composed: true,
    }));
  }

  // Met à jour le texte d'un élément valeur ; flash néon si la valeur change
  // réellement (et si flash_on_change est activé). Ignore le 1er rendu (—).
  _setVal(el, text) {
    if (!el) return;
    const prev = el.textContent;
    if (prev === text) return;
    el.textContent = text;
    if (this._config.flash_on_change && prev && prev !== '—') {
      el.classList.remove('nec-flash');
      void el.offsetWidth;            // reflow → relance l'animation
      el.classList.add('nec-flash');
    }
  }

  // Appui court = 1 pas (via click). Appui long (> 400 ms) = pas répétés toutes
  // les 150 ms jusqu'au relâchement ; le click qui suit un appui long est ignoré.
  // pointerdown ne fait JAMAIS de pas lui-même : un doigt qui commence à défiler
  // le dashboard sur un bouton ne doit rien changer (le navigateur envoie alors
  // pointercancel, et aucun click). Butée : 60 pas max, arrêt si détaché.
  _bindStep(btn, entityId, dir, sig) {
    if (!btn) return;
    const opts = sig ? { signal: sig } : {};
    let delay = null, rep = null, held = false;
    const stop = () => { clearTimeout(delay); clearInterval(rep); delay = rep = null; };
    btn.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      stop(); held = false;
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
      delay = setTimeout(() => {
        held = true;
        let n = 0;
        this._step(entityId, dir);
        rep = setInterval(() => {
          if (!btn.isConnected || ++n >= 60) { stop(); return; }
          this._step(entityId, dir);
        }, 150);
      }, 400);
    }, opts);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => btn.addEventListener(ev, stop, opts));
    btn.addEventListener('contextmenu', e => e.preventDefault(), opts);
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (held) { held = false; return; }
      this._step(entityId, dir);
    }, opts);
    if (sig) sig.addEventListener('abort', stop, { once: true });
  }

  // Pas +/- sur number / input_number / climate. La valeur visée est tenue
  // localement (_pend) : hass.states n'a pas encore bougé entre deux pas
  // rapprochés, et repartir de lui donnait +1 pour deux clics. Affichage
  // immédiat, UN seul appel de service 450 ms après le dernier pas.
  _step(entityId, dir) {
    if (!this._hass || !entityId) return;
    const st = this._hass.states[entityId];
    if (!st) return;
    const dom  = entityId.split('.')[0];
    const clim = dom === 'climate';
    const at   = st.attributes;
    const cur  = clim ? parseFloat(at.temperature ?? at.target_temp_low) : parseFloat(st.state);
    const step = parseFloat(clim ? at.target_temp_step : at.step) || 1;
    const min  = parseFloat(clim ? (at.min_temp ?? 7)  : (at.min ?? -Infinity));
    const max  = parseFloat(clim ? (at.max_temp ?? 35) : (at.max ??  Infinity));
    const dec  = (step % 1 !== 0) ? String(step).split('.')[1].length : 0;
    const p    = this._pend.get(entityId);
    const base = (p && Date.now() < p.until) ? p.val : cur;
    if (isNaN(base)) return;   // consigne inconnue : rien à décaler, ne pas en inventer une
    const rg   = clim ? climRange(at) : null;   // les deux bornes glissent ensemble, l'écart est gardé
    const val  = parseFloat(Math.min(max - (rg ? rg.gap : 0), Math.max(min, base + dir * step)).toFixed(dec));
    if (p) clearTimeout(p.timer);
    this._haptic('selection');
    const e = { val, dom, high: rg ? parseFloat((val + rg.gap).toFixed(dec)) : null, sent: false, until: Date.now() + 3000 };
    e.timer = setTimeout(() => this._flushStep(entityId), 450);
    this._pend.set(entityId, e);
    const unit = at.unit_of_measurement ? '\u202F' + at.unit_of_measurement : '';
    this.shadowRoot.querySelectorAll('.row[data-entity] .num-val').forEach(v => {
      const row = v.closest('.row');
      if (row.dataset.entity !== entityId) return;
      if (clim) this._drawClimate(row, st, val, true); else this._setVal(v, val.toFixed(dec) + unit);
    });
  }

  _flushStep(entityId) {
    const p = this._pend.get(entityId);
    if (!p || p.sent || !this._hass) return;
    clearTimeout(p.timer);
    p.sent  = true;
    p.until = Date.now() + 5000;   // laisse à HA (PAC, cloud) le temps de répercuter
    const r = p.dom === 'climate'
      ? this._hass.callService('climate', 'set_temperature', p.high === null
        ? { entity_id: entityId, temperature: p.val }
        : { entity_id: entityId, target_temp_low: p.val, target_temp_high: p.high })
      // domaine de l'entité : input_number.set_value ≠ number.set_value
      : this._hass.callService(p.dom, 'set_value', { entity_id: entityId, value: p.val });
    Promise.resolve(r).catch(() => this._haptic('failure'));
  }

  // true = garder l'affichage de la valeur visée (HA ne l'a pas encore rejointe).
  _pendHold(entityId, cur) {
    const p = this._pend.get(entityId);
    if (!p) return false;
    if (Date.now() < p.until && cur !== p.val) return true;
    clearTimeout(p.timer);
    this._pend.delete(entityId);
    return false;
  }

  disconnectedCallback() {
    this._pend.forEach((p, id) => { if (!p.sent) this._flushStep(id); });  // envoyer, pas perdre
    this._pend.clear();
    // Listeners GARDES : tous poses sur des elements internes (aucun sur window/document),
    // donc sans fuite. Cycle de vie COPIE de neon-watering-card : l'ancien rebuild
    // complet au (re)branchement recreait le ha-card, card-mod devait s'y raccrocher ->
    // flou du theme present ou absent selon le chargement / le retour d'onglet.
  }

  connectedCallback() {
    this._syncLight();
    if (this.shadowRoot.querySelector('ha-card') && this._hass) this._update();
  }
}

// ─── Editor ───────────────────────────────────────────────────────────────────
// Template unifié — STRATÉGIE B (liste dynamique) — cf CARDS-EDITOR-TEMPLATE.md.
// Cycle de vie B (hash/_lastEmitted/_isEditing) car la liste d'entités est
// add/remove. Réutilise les helpers de champ du template (icône+preview, couleur
// libre, dimensions). Champs statiques via data-key + _set ; champs des blocs
// entité via _entField (index → _setEnt).
const NEON_FONTS = [
  'Orbitron','Rajdhani','Share Tech Mono','Exo 2','Roboto','Montserrat',
  'Oswald','Bebas Neue','Inter','Poppins','Space Grotesk','Syne',
  'DM Sans','Playfair Display','Cinzel',
];
class NeonEntitiesCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = {};
    this._hass = null;
    this._built = false;
    this._lastEmitted = null;
    this._lastSeen    = null;
    this._openIdx = null; // index de l'entité actuellement dépliée dans l'éditeur compact
  }

  setConfig(c) {
    this._config = { ...c, entities: c.entities ? [...c.entities] : [] };
    if (!this._built) { this._render(); this._lastSeen = this._hash(this._config); return; }
    const h = this._hash(this._config);
    if (h === this._lastEmitted) { this._lastSeen = h; return; }   // notre propre écho
    if (h === this._lastSeen) return;                              // déjà affiché
    if (this._isEditing()) { this._lastSeen = h; return; }         // frappe en cours
    this._render(); this._lastSeen = h;                            // changement externe
  }

  set hass(h) { this._hass = h; if (_setLang(h) && this._built) this._render(); if (!this._built) this._render(); else this._fillDatalists(); }
  disconnectedCallback() { this.innerHTML = ''; this._built = false; }

  _hash(o) { try { return JSON.stringify(o); } catch { return String(Math.random()); } }
  _isEditing() {
    const a = this.querySelector(':focus') || document.activeElement;
    return !!a && this.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);
  }

  // ── Écriture config (champs statiques racine OU header.x/footer.x imbriqués) ──
  _read(key) {
    return key.includes('.')
      ? key.split('.').reduce((o, p) => (o && o[p] !== undefined ? o[p] : undefined), this._config)
      : this._config[key];
  }
  _set(key, value) {
    const empty = (value === undefined || value === '' || value === null);
    if (key.includes('.')) {
      const parts = key.split('.');
      let o = this._config;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!o[parts[i]] || typeof o[parts[i]] !== 'object') o[parts[i]] = {};
        o = o[parts[i]];
      }
      const last = parts[parts.length - 1];
      if (empty) delete o[last]; else o[last] = value;
    } else if (empty) { delete this._config[key]; }
    else { this._config[key] = value; }
    this._dispatch();
  }
  // toggles enabled (header/footer) : stockent false explicite, pas de suppression.
  _setFlag(parent, value) { this._config[parent] = { ...(this._config[parent] || {}), enabled: value }; this._dispatch(); }

  _dispatch() {
    const config = { ...this._config };
    this._lastEmitted = this._hash(config);
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  // ── Helpers de champ (template) ──────────────────────────────────────────────
  // Titre de section fixe (non repliable) — repère visuel plat, comme sur les autres cards néon.
  _section(t) {
    this._target = null; // les sections top-level reviennent s'ancrer directement sur `this`
    const d = document.createElement('div'); d.className = 'sec'; d.textContent = _t(t); this.appendChild(d); return d;
  }
  // Sous-groupe repliable (pattern neon-solar-production-card.js / neon-climate-card-webgl.js) —
  // ha-expansion-panel natif HA. buildFn() ré-ancre les helpers dessus via _target, puis restaure
  // l'ancrage précédent (permet d'imbriquer).
  _group(title, expanded, buildFn) {
    const panel = document.createElement('ha-expansion-panel');
    panel.outlined = true;
    panel.header = _t(title);
    if (expanded) panel.expanded = true;
    (this._target || this).appendChild(panel);
    const prevTarget = this._target;
    this._target = panel;
    buildFn();
    this._target = prevTarget;
    return panel;
  }
  _hint(t) { const d = document.createElement('div'); d.className = 'hint'; d.textContent = _t(t); (this._target || this).appendChild(d); return d; }

  _text(key, label, ph = '') {
    const w = this._row(label).wrap;
    const inp = document.createElement('input'); inp.type = 'text'; inp.placeholder = _t(ph); inp.dataset.key = key; inp.value = this._read(key) ?? '';
    inp.addEventListener('change', () => this._set(key, inp.value || undefined));
    w.appendChild(inp); return inp;
  }

  // cssDefault = couleur CSS appliquée par la card quand le champ est vide (peut
  // être une variable). Si le champ est vide, le picker affiche cette couleur RÉSOLUE
  // (getComputedStyle), sans rien écrire dans le YAML.
  _color(key, label, cssDefault = null, ph = 'ex: #FF3366 / rgb(var(--rgb-lavande)) / var(--primary-color)') {
    const w = this._row(label).wrap;
    const box = document.createElement('div'); box.className = 'color-row';
    const txt = document.createElement('input'); txt.type = 'text'; txt.placeholder = _t(ph); txt.value = this._read(key) ?? '';
    const pick = document.createElement('input'); pick.type = 'color';
    const refresh = () => {
      const explicit = this._toHex(txt.value);
      pick.value = explicit || (cssDefault ? this._resolveColor(cssDefault) : null) || '#6200EA';
    };
    txt.addEventListener('change', () => { this._set(key, txt.value || undefined); refresh(); });
    pick.addEventListener('input', () => { txt.value = pick.value; this._set(key, pick.value); });
    box.appendChild(txt); box.appendChild(pick); w.appendChild(box);
    refresh();
    return txt;
  }

  // Variante de _color pour les champs qui attendent un TRIPLET RGB NU (ex "0,180,255")
  // et non une couleur CSS : la valeur est injectée dans rgba(<triplet>, alpha), donc un
  // "#00b4ff" y produirait du CSS invalide. Le picker convertit donc hex -> triplet à
  // l'écriture, et triplet -> hex à la relecture. Le champ texte reste libre : on peut
  // toujours y taper "var(--rgb-lavande)" à la main, le picker retombe alors sur la
  // valeur RÉSOLUE du défaut sans rien écraser.
  _rgbColor(key, label, cssDefault = null, ph = 'ex: 0,180,255') {
    const w = this._row(label).wrap;
    const box = document.createElement('div'); box.className = 'color-row';
    const txt = document.createElement('input'); txt.type = 'text'; txt.placeholder = _t(ph); txt.value = this._read(key) ?? '';
    const pick = document.createElement('input'); pick.type = 'color';
    // "12, 34, 56" -> "#0c2238" ; tout le reste (var(), vide, %) -> null
    const tripletToHex = (v) => {
      const m = (v || '').trim().match(/^(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})$/);
      if (!m) return null;
      const n = [m[1], m[2], m[3]].map(Number);
      if (n.some(x => x > 255)) return null;
      return '#' + n.map(x => x.toString(16).padStart(2, '0')).join('');
    };
    const refresh = () => {
      const explicit = tripletToHex(txt.value);
      // champ vide ou expression CSS : on montre la couleur réellement appliquée
      pick.value = explicit || (cssDefault ? this._resolveColor(cssDefault) : null) || '#6200EA';
      // le picker ne peut pas représenter une expression var() : on le grise pour
      // signaler qu'il ne reflète pas la valeur tapée (même geste que la card sœur).
      pick.style.opacity = (explicit || !txt.value.trim()) ? '1' : '0.4';
    };
    txt.addEventListener('change', () => { this._set(key, txt.value || undefined); refresh(); });
    pick.addEventListener('input', () => {
      const h = pick.value; // toujours #rrggbb
      const triplet = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)).join(',');
      txt.value = triplet; this._set(key, triplet); pick.style.opacity = '1';
    });
    box.appendChild(txt); box.appendChild(pick); w.appendChild(box);
    refresh();
    return txt;
  }

  // Résout une couleur CSS (hex, rgb, ou var(--…)) en #rrggbb via un témoin appliqué
  // sur la CARD réelle (pour que les variables du thème/card soient dans le scope).
  _resolveColor(css) {
    if (!css || /défaut|default|ex:/i.test(css)) return null;
    try {
      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;left:-9999px;top:-9999px';
      probe.style.color = css;
      this.appendChild(probe);
      const rgb = getComputedStyle(probe).color;
      probe.remove();
      const m = rgb.match(/(\d+),\s*(\d+),\s*(\d+)/);
      return m ? '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join('') : null;
    } catch { return null; }
  }

  _toggle(key, label, defaultOn = false, parent = null) {
    const w = this._row(label).wrap;
    const cb = document.createElement('input'); cb.type = 'checkbox';
    const v = parent ? (this._config[parent]?.enabled) : this._read(key);
    cb.checked = defaultOn ? (v !== false) : !!v;
    cb.style.cssText = 'width:38px;height:20px;cursor:pointer;accent-color:var(--primary-color);flex:none;';
    cb.addEventListener('change', () => parent ? this._setFlag(parent, cb.checked) : this._set(key, cb.checked));
    w.appendChild(cb); return cb;
  }

  _select(key, label, options, emptyLabel = null) {
    const w = this._row(label).wrap;
    const sel = document.createElement('select');
    if (emptyLabel !== null) { const o = document.createElement('option'); o.value = ''; o.textContent = _t(emptyLabel); sel.appendChild(o); }
    options.forEach(opt => {
      // accepte une string nue (ex: NEON_FONTS) ou un tuple [valeur, libellé]
      const [v, lbl] = Array.isArray(opt) ? opt : [opt, opt];
      const o = document.createElement('option'); o.value = v; o.textContent = _t(lbl); sel.appendChild(o);
    });
    sel.value = this._read(key) ?? '';
    sel.addEventListener('change', () => this._set(key, sel.value || undefined));
    w.appendChild(sel); return sel;
  }

  _row(labelHtml, isHtml = false) {
    const row = document.createElement('div'); row.className = 'row';
    const lbl = document.createElement('label');
    if (isHtml) lbl.innerHTML = labelHtml; else lbl.textContent = _t(labelHtml);
    const wrap = document.createElement('div'); wrap.className = 'field-wrap';
    row.appendChild(lbl); row.appendChild(wrap); (this._target || this).appendChild(row);
    return { row, wrap };
  }

  _toHex(c) {
    if (!c) return null;
    if (/^#[0-9a-f]{6}$/i.test(c)) return c;
    const m = c.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/i);
    return m ? '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join('') : null;
  }

  // ── Champs DANS un bloc entité (index → _setEnt) ─────────────────────────────
  _entField(parent, idx, field, label, value, { entity = false, ph = '' } = {}) {
    const row = document.createElement('div'); row.className = 'row';
    const lbl = document.createElement('label'); lbl.textContent = _t(label);
    const wrap = document.createElement('div'); wrap.className = 'field-wrap';
    const inp = document.createElement('input'); inp.type = 'text'; inp.value = value ?? '';
    if (entity) { inp.setAttribute('list', 'neon-ent-list'); inp.autocomplete = 'off'; }
    inp.placeholder = _t(ph); inp.dataset.key = `entities.${idx}.${field}`;
    inp.addEventListener('change', () => this._setEnt(idx, field, inp.value || undefined));
    wrap.appendChild(inp); row.appendChild(lbl); row.appendChild(wrap); parent.appendChild(row);
    return inp;
  }

  // Champ ICÔNE d'un bloc entité : input + lien MDI + preview live (clé indexée).
  _entIcon(parent, idx, value) {
    const row = document.createElement('div'); row.className = 'row';
    const lbl = document.createElement('label'); lbl.innerHTML = `${_t('Icône')} — <a href="https://pictogrammers.com/library/mdi/" target="_blank" rel="noopener" class="mdi-link">↗</a>`;
    const wrap = document.createElement('div'); wrap.className = 'field-wrap';
    const box = document.createElement('div'); box.className = 'icon-row';
    const inp = document.createElement('input'); inp.type = 'text'; inp.placeholder = 'mdi:home'; inp.value = value ?? '';
    const prev = document.createElement('div'); prev.className = 'icon-preview';
    const upd = () => {
      const val = inp.value.trim(); prev.innerHTML = '';
      if (/^mdi:[a-zA-Z0-9_-]+$/.test(val)) {
        const ico = document.createElement('ha-icon'); ico.setAttribute('icon', val); ico.style.cssText = '--mdc-icon-size:20px'; prev.appendChild(ico);
      }
    };
    inp.addEventListener('input', upd);
    inp.addEventListener('change', () => this._setEnt(idx, 'icon', inp.value || undefined));
    box.appendChild(inp); box.appendChild(prev); wrap.appendChild(box); row.appendChild(lbl); row.appendChild(wrap); parent.appendChild(row);
    upd();
  }

  _fillDatalists() {
    if (!this._hass) return;
    let dl = this.querySelector('#neon-ent-list');
    if (!dl) { dl = document.createElement('datalist'); dl.id = 'neon-ent-list'; this.appendChild(dl); }
    const ids = Object.keys(this._hass.states).sort();
    const cle = ids.join();
    if (dl._cle === cle) return;
    dl._cle = cle;
    dl.textContent = '';
    const frag = document.createDocumentFragment();
    ids.forEach(id => { const o = document.createElement('option'); o.value = id;
      const fn = this._hass.states[id].attributes?.friendly_name; if (fn && fn !== id) o.label = fn; frag.appendChild(o); });
    dl.appendChild(frag);
  }

  _css() {
    return `
      :host { display:block; padding:14px; font-family:var(--primary-font-family,Roboto,sans-serif); }
      neon-entities-card-editor { --ned-label:color-mix(in srgb,var(--primary-text-color) 82%,transparent); --ned-dim:color-mix(in srgb,var(--primary-text-color) 60%,transparent);
        --ned-accent:color-mix(in srgb,var(--primary-color) 55%,var(--primary-text-color)); --ned-line:color-mix(in srgb,var(--primary-color) 55%,transparent); }
      neon-entities-card-editor ha-expansion-panel { --outline-color:var(--ned-line); --expansion-panel-summary-padding:0 12px; color:var(--primary-text-color); }
      .sec { font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--ned-accent);margin:16px 0 6px;padding-bottom:4px;border-bottom:1px solid var(--ned-line); }
      .sec:first-child { margin-top:0; }
      ha-expansion-panel { display:block; margin:8px 0; --expansion-panel-content-padding:8px 12px 12px; }
      ha-expansion-panel .row:first-child { margin-top:2px; }
      .row { display:flex;align-items:center;gap:8px;margin-bottom:6px; }
      .row label { flex:0 0 150px;font-size:12px;color:var(--ned-label); }
      .row label .mdi-link { color:var(--ned-accent);font-size:9px;text-transform:none;letter-spacing:0; }
      .field-wrap { flex:1;min-width:0;display:flex; }
      input[type=number]::-webkit-inner-spin-button { opacity:1; }
      input[type=text],input[type=number],select { flex:1;width:100%;padding:4px 8px;border:1px solid var(--ned-line);border-radius:4px;background:var(--card-background-color);color:var(--primary-text-color);font-size:12px;outline:none;box-sizing:border-box; }
      select { cursor:pointer; }
      input:focus,select:focus { box-shadow:0 0 0 1px var(--primary-color); }
      .color-row { display:flex;gap:8px;flex:1; }
      .color-row input[type=text] { flex:1; }
      .color-row input[type=color] { width:36px;height:28px;flex:none;padding:0;border:none;background:none;border-radius:4px;cursor:pointer; }
      .icon-row { display:flex;gap:8px;flex:1;align-items:center; }
      .icon-row input { flex:1; }
      .icon-preview { width:30px;height:28px;flex:none;display:flex;align-items:center;justify-content:center;border:1px solid var(--ned-line);border-radius:4px;color:var(--primary-text-color); }
      .hint { font-size:11px;color:var(--ned-dim);font-style:italic;margin:-2px 0 8px; }
      .block { border:1px solid var(--ned-line);border-radius:8px;padding:10px 12px;margin-bottom:8px;position:relative; }
      .block-title { font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ned-label);margin-bottom:8px; }
      .del-btn { position:absolute;top:8px;right:8px;background:none;border:none;color:var(--error-color,#e53935);cursor:pointer;font-size:18px;padding:0;line-height:1; }
      .add-btn { font-size:12px;padding:6px 12px;border:1px dashed var(--primary-color);border-radius:6px;cursor:pointer;background:none;color:var(--primary-color);margin-right:6px;margin-top:4px; }
      .divider-block { border:1px dashed var(--ned-line);border-radius:6px;padding:6px 12px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;color:var(--ned-label);font-size:12px; }
      .entity-row { display:flex;align-items:center;gap:4px;border:1px solid var(--ned-line);border-radius:6px;padding:4px 8px;margin-bottom:4px; }
      .row-btn { display:inline-flex;align-items:center;justify-content:center;min-width:24px;min-height:24px;background:none;border:none;cursor:pointer;font-size:14px;line-height:1;padding:2px 6px;color:var(--ned-label); }
      .row-btn:disabled { opacity:.25;cursor:default; }
      .row-btn.edit-btn { color:var(--ned-accent); }
      .row-btn.row-del-btn { position:static;color:var(--error-color,#e53935);font-size:18px; }
      .row-btn ha-icon { display:inline-flex;--mdc-icon-size:16px; }
      .row-label { flex:1;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 4px; }
      .block-inline { margin-top:-2px; }
    `;
  }

  _render() {
    this._built = true;
    this.innerHTML = '';
    this._target = null;
    const st = document.createElement('style'); st.textContent = this._css(); this.appendChild(st);
    this._schema();
    this._fillDatalists();
  }

  // ╔════════════════════════════════════════════════════════════════╗
  // ║  SCHÉMA                                                          ║
  // ╚════════════════════════════════════════════════════════════════╝
  _schema() {
    this._section('Entités');
    this._hint("Entités et séparateurs dans l'ordre souhaité. Cliquer une ligne pour la déplier.");
    this._renderEntityBlocks();
    const addEnt = document.createElement('button'); addEnt.className = 'add-btn'; addEnt.textContent = _t('+ Entité');
    addEnt.addEventListener('click', () => {
      this._config.entities.push({ entity: '' });
      this._openIdx = this._config.entities.length - 1; // la nouvelle entrée s'ouvre directement
      this._dispatch(); this._render();
    });
    const addDiv = document.createElement('button'); addDiv.className = 'add-btn'; addDiv.textContent = _t('+ Séparateur');
    addDiv.addEventListener('click', () => { this._config.entities.push({ type: 'divider' }); this._dispatch(); this._render(); });
    (this._target || this).appendChild(addEnt); (this._target || this).appendChild(addDiv);

    this._group('En-tête', false, () => {
      this._toggle(null, 'Afficher en-tête', true, 'header');
      this._text('header.title', 'Titre', 'ex: Maison');
      this._icon('header.icon', 'Icône (mdi)');
      this._text('header.title_size', 'Taille titre', 'clamp(7px,2.6cqi,11px)');
      this._color('header.color', 'Couleur titre', 'rgba(var(--rgb-primary-text-color),0.85)', 'défaut : texte du thème — ex rgb(var(--rgb-lavande))');
      this._select('header.font', 'Police', NEON_FONTS, '— thème HA —');
      this._toggle('header.uppercase', 'Majuscules', true);
      this._group('Effets avancés du titre', false, () => {
        this._text('header.font_weight', 'Épaisseur', '700');
        this._text('header.letter_spacing', 'Espacement', 'clamp(1px, 0.5cqi, 3px)');
        this._toggle('header.italic', 'Italique', false);
        this._text('header.title_shadow', 'Text-shadow');
        this._toggle('header.gradient', 'Titre en dégradé');
        this._color('header.gradient_from', 'Dégradé — départ', 'var(--primary-color)');
        this._color('header.gradient_to', 'Dégradé — arrivée', 'var(--accent-color)');
        this._toggle('header.glow', 'Glow du titre');
        this._text('header.glow_size', 'Taille du glow', '12');
        this._color('header.glow_color', 'Couleur du glow', 'var(--primary-color)');
        this._toggle('header.flicker', 'Scintillement du titre');
        this._color('header.icon_color', "Couleur de l'icône", this._read('header.color') || 'rgba(var(--rgb-primary-text-color),0.85)', 'défaut : couleur du titre');
        this._text('header.icon_size', "Taille de l'icône", 'défaut : 1.2 × la taille du titre');
        this._text('header.icon_glow_size', "Taille du glow de l'icône", '');
        this._color('header.icon_glow_color', "Couleur du glow de l'icône", this._read('header.glow_color') || 'var(--primary-color, #00E8FF)', 'défaut : comme le titre');
        this._hint('Mêmes réglages que la neon-markdown-card. Text-shadow ci-dessus, si renseigné, remplace le glow.');
      });
    });

    this._group('Pied de page', false, () => {
      this._toggle(null, 'Afficher pied', true, 'footer');
      this._text('footer.text', 'Texte', 'MAISON · NEO ENTITIES CARD');
    });

    this._group('Affichage', false, () => {
      this._select('row_style', 'Style des lignes', [['shutter', 'Volet : lames et état en clair']], 'Classique (défaut)');
      this._toggle('show_label', "Afficher le type d'entité");
      this._group('Colonne de droite', false, () => {
        this._select('ctrl_align', 'Alignement', [['right', 'Droite'], ['left', 'Gauche']], 'Centre (défaut)');
        this._text('ctrl_width', 'Largeur mini (px)', '12');
      });
    });

    this._group('Seuils et alertes', false, () => {
      this._toggle('alerts', 'Activer (fumée, fuite, gaz, problème, batterie)', true);
      this._text('battery_threshold', 'Seuil batterie faible (%)', '20');
      this._color('alert_color', "Couleur d'alerte", 'rgb(var(--rgb-error-color, 255,46,74))', 'ex: #FF2E4A / var(--error-color)');
      this._text('alert_period', 'Période du pulse (s)', '2.8');
      this._text('alert_glow', 'Intensité du halo', '1');
      this._text('alert_bg', 'Teinte du fond de ligne (0 à 0.3)', '0.08');
      this._toggle('alert_name_white', 'Nom en blanc (sinon couleur d\'alerte)');
    });

    this._group('Apparence', false, () => {
      this._toggle('use_theme_card', 'Hériter du card-mod thème');
      this._group('Couleurs texte & icônes', false, () => {
        this._color('name_color', 'Couleur des noms',     'rgba(var(--rgb-primary-text-color),0.75)', 'défaut : texte primaire — ex rgb(var(--rgb-lavande))');
        this._color('value_color', 'Couleur des valeurs', 'rgba(var(--rgb-accent-color),0.75)',       'défaut : accent — ex #00fff9');
        this._color('icon_color', 'Couleur des icônes',   'var(--primary-color)',                     'défaut : couleur primaire — ex var(--primary-color)');
      });
      this._group('Thème & fond', false, () => {
        this._color('color_primary', 'Couleur primaire',  'var(--primary-color)',                     'ex: #6200EA / var(--primary-color)');
        this._color('color_accent', 'Couleur accent',     'var(--accent-color)',                      'ex: #00fff9 / var(--accent-color)');
        this._hint('Ces deux couleurs pilotent toute la card : fonds, bordures, boutons, valeurs, badges et jauges en héritent automatiquement.');
        this._color('card_bg', 'Fond de la card',          'rgba(10,6,30,0.82)',                       'ex : rgba(4,16,24,0.82) - ignore si Heriter du card-mod theme');
        this._text('bg_blur', 'Flou du fond (px)', 'vide = pas de flou');
        this._hint('Optionnel. Le flou d\'arrière-plan peut devenir opaque après navigation entre onglets (limite du backdrop-filter, corrigée par un F5) — laisser vide en cas de doute.');
        // Replié et en second : depuis la dérivation auto des triplets, ces champs ne
        // servent QUE si on veut décorréler les rgba() de la couleur principale.
        this._group('Décorréler les teintes RGB (avancé)', false, () => {
          this._hint('Inutile dans le cas normal : les teintes ci-dessous sont déduites des deux couleurs ci-dessus. À ne remplir que pour donner aux fonds/bordures une teinte DIFFÉRENTE de la couleur principale.');
          // Défaut passé en rgb(var(--…)) pour être RÉSOLVABLE par _resolveColor : le
          // triplet nu stocké dans le YAML n'est pas une couleur CSS à lui seul.
          this._rgbColor('rgb_primary', 'Teinte RGB primaire', 'rgb(var(--rgb-primary-color, 98,0,234))');
          this._rgbColor('rgb_accent', 'Teinte RGB accent',    'rgb(var(--rgb-accent-color, 0,255,249))');
        });
      });
    });

    this._group('Effets', false, () => {
      this._toggle('pulse_active', 'Pulse du liseré actif', true);
      this._toggle('flash_on_change', 'Flash de la valeur au changement');
      this._toggle('value_glow', 'Glow valeurs & statuts', true);
      this._group("Animation d'entrée", false, () => {
        this._toggle('enter_anim', 'Lignes en cascade au chargement', true);
        this._text('enter_spread', 'Étalement total (ms)', '360');
        this._text('enter_min', 'Pas mini entre 2 lignes (ms)', '50');
        this._text('enter_dur', "Durée d'entrée d'une ligne (s)", '0.38');
        this._text('enter_dx', 'Glissement (px)', '10');
      });
    });
  }

  // Champ icône statique (header) — même rendu que _entIcon mais via _set.
  _icon(key, label) {
    const w = this._row(`${_t(label)} — <a href="https://pictogrammers.com/library/mdi/" target="_blank" rel="noopener" class="mdi-link">${_t('parcourir')} ↗</a>`, true).wrap;
    const box = document.createElement('div'); box.className = 'icon-row';
    const inp = document.createElement('input'); inp.type = 'text'; inp.placeholder = 'mdi:home'; inp.value = this._read(key) ?? '';
    const prev = document.createElement('div'); prev.className = 'icon-preview';
    const upd = () => { const val = inp.value.trim(); prev.innerHTML = ''; if (/^mdi:[a-zA-Z0-9_-]+$/.test(val)) { const ico = document.createElement('ha-icon'); ico.setAttribute('icon', val); ico.style.cssText = '--mdc-icon-size:20px'; prev.appendChild(ico); } };
    inp.addEventListener('input', upd);
    inp.addEventListener('change', () => this._set(key, inp.value || undefined));
    box.appendChild(inp); box.appendChild(prev); w.appendChild(box); upd();
  }

  _renderEntityBlocks() {
    const ents = this._config.entities || [];
    const moveEnt = (i, dir) => {
      const j = i + dir;
      if (j < 0 || j >= ents.length) return;
      [ents[i], ents[j]] = [ents[j], ents[i]];
      if (this._openIdx === i) this._openIdx = j;
      else if (this._openIdx === j) this._openIdx = i;
      this._dispatch(); this._render();
    };
    const removeEnt = (i) => {
      ents.splice(i, 1);
      if (this._openIdx === i) this._openIdx = null;
      else if (this._openIdx != null && i < this._openIdx) this._openIdx -= 1;
      this._dispatch(); this._render();
    };

    ents.forEach((item, i) => {
      // --- ligne compacte : nom + réordonner + éditer + supprimer ---
      const row = document.createElement('div'); row.className = 'entity-row';

      const up = document.createElement('button'); up.className = 'row-btn'; up.title = _t('Monter'); up.innerHTML = '↑';
      up.disabled = (i === 0);
      up.addEventListener('click', (e) => { e.stopPropagation(); moveEnt(i, -1); });
      const down = document.createElement('button'); down.className = 'row-btn'; down.title = _t('Descendre'); down.innerHTML = '↓';
      down.disabled = (i === ents.length - 1);
      down.addEventListener('click', (e) => { e.stopPropagation(); moveEnt(i, 1); });

      const label = document.createElement('span'); label.className = 'row-label';
      label.textContent = (item.type === 'divider')
        ? _t('— Séparateur —')
        : (item.name || this._hass?.states?.[item.entity]?.attributes?.friendly_name || item.entity || _t('(vide)'));

      const del = document.createElement('button'); del.className = 'row-btn row-del-btn'; del.title = _t('Supprimer');
      del.innerHTML = '<ha-icon icon="mdi:trash-can-outline" style="--mdc-icon-size:16px"></ha-icon>';
      del.addEventListener('click', (e) => { e.stopPropagation(); removeEnt(i); });

      row.appendChild(up); row.appendChild(down); row.appendChild(label);

      if (item.type !== 'divider') {
        const edit = document.createElement('button'); edit.className = 'row-btn edit-btn'; edit.title = _t('Éditer'); edit.innerHTML = '✎';
        edit.addEventListener('click', (e) => { e.stopPropagation(); this._openIdx = (this._openIdx === i) ? null : i; this._render(); });
        row.appendChild(edit);
      }
      row.appendChild(del);
      (this._target || this).appendChild(row);

      // --- détail déplié : seulement l'entrée ouverte ---
      if (item.type !== 'divider' && this._openIdx === i) {
        const block = document.createElement('div'); block.className = 'block block-inline';
        this._entField(block, i, 'entity',        'Entité *',       item.entity,        { entity: true, ph: 'domain.objet' });
        this._entField(block, i, 'status_entity', 'Statut associé', item.status_entity, { entity: true, ph: 'binary_sensor.garage_door' });
        this._entField(block, i, 'name',          'Nom affiché',    item.name,          { ph: 'friendly name' });
        this._entIcon (block, i, item.icon);
        this._entField(block, i, 'label',         'Label (ligne 1)',item.label,         { ph: 'SWITCH' });
        this._entField(block, i, 'secondary_info','Info secondaire',item.secondary_info,{ ph: 'state ou vide' });
        this._entField(block, i, 'decimal_places','Décimales',      item.decimal_places,{ ph: '1' });
        this._entField(block, i, 'alert_state',   'Alerte si état', item.alert_state,   { ph: 'on  (ou: on, problem)' });
        this._entField(block, i, 'alert_below',   'Alerte si <',    item.alert_below,   { ph: 'ex: 20' });
        this._entField(block, i, 'alert_above',   'Alerte si >',    item.alert_above,   { ph: 'ex: 60' });
        (this._target || this).appendChild(block);
      }
    });
  }

  _setEnt(idx, field, value) {
    const ents = [...(this._config.entities || [])];
    let v = value;
    if (field === 'decimal_places' && v !== undefined) { const n = parseInt(v); v = isNaN(n) ? undefined : n; }
    ents[idx] = { ...(ents[idx] || {}), [field]: v };
    if (v === undefined || v === '') delete ents[idx][field];
    this._config = { ...this._config, entities: ents };
    this._dispatch();
  }
}

// ─── Registration ─────────────────────────────────────────────────────────────
// Champs numériques à flèches : clé → { base, pas, min, max, px }.
// base = valeur réelle quand le champ est vide (nombre, ou fonction de n(clé) pour un défaut qui dépend d'un autre champ).
// px = CSS posé tel quel par la card : un nombre nu reçoit l'unité.
// Une valeur en em, rem ou clamp() garde un champ texte : un type=number l'afficherait vide.
((Editor, table) => {
  const P = Editor.prototype, NB = /^\s*(-?(?:\d+\.?\d*|\.\d+))\s*(?:px)?\s*$/;
  const nb = v => { const m = NB.exec(v ?? ''); return m ? +m[1] : null; };
  const cle = el => (el.dataset.section ? el.dataset.section + '.' : '') + (el.dataset.key || el.dataset.k || '');
  const def = k => table[k] || table[k.replace(/\.\d+\./, '.*.')];
  const champs = ed => [...(ed.shadowRoot || ed).querySelectorAll('input')].filter(el => /^(text|number)$/.test(el.type) && def(cle(el)));
  const libre = el => el.getRootNode().activeElement !== el;
  const base = (ed, k) => {
    const b = def(k)?.base;
    return typeof b === 'function' ? b(q => nb(champs(ed).find(el => cle(el) === q)?.value) ?? base(ed, q), ed) : b;
  };
  const montre = ed => champs(ed).filter(libre).forEach(el => {
    const k = cle(el), d = def(k), v = String(el.value).trim(), n = nb(v);
    el.type = v && n === null ? 'text' : 'number';
    if (d.pas != null) el.step = d.pas;
    if (d.min != null) el.min = d.min;
    if (d.max != null) el.max = d.max;
    el.value = n ?? v;
    if (d.base != null) el.placeholder = base(ed, k);
  });
  // champ vide : les flèches partent du défaut affiché, pas de zéro
  const amorce = (ed, el) => {
    if (el?.type !== 'number' || el.value !== '' || el.validity.badInput) return;
    const b = base(ed, cle(el)) ?? nb(el.placeholder);
    if (b != null) { el.value = b; el._amorce = true; }
  };
  const branche = ed => {
    if (ed._fleches) return;
    ed._fleches = true;
    const r = ed.shadowRoot || ed;
    r.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.offsetX > e.target.offsetWidth - 28) amorce(ed, e.target); }, true);
    r.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') amorce(ed, e.target); }, true);
    r.addEventListener('input', e => { e.target._amorce = false; }, true);
    const annule = e => { if (e.target._amorce) { e.target.value = ''; e.target._amorce = false; } };
    r.addEventListener('pointerup', annule, true);
    r.addEventListener('focusout', e => { annule(e); setTimeout(() => montre(ed)); });
  };
  for (const m of ['_render', '_renderEditor', '_build', '_syncValues', '_sync', '_buildEditor', '_syncEditor']) {
    const f = P[m];
    if (f) P[m] = function (...a) {
      champs(this).filter(libre).forEach(el => { el.type = 'text'; });
      const r = f.apply(this, a);
      branche(this); montre(this);
      return r;
    };
  }
  if (Object.values(table).some(d => d.px)) {
    const f = P._set;
    P._set = function (k, v, ...a) { return f.call(this, k, def(k)?.px && v !== '' && nb(v) !== null ? nb(v) + 'px' : v, ...a); };
  }
})(NeonEntitiesCardEditor, {
  'header.title_size': { base: 11, pas: 1, min: 6 },
  'header.font_weight': { base: 700, pas: 100, min: 100, max: 900 },
  'header.letter_spacing': { base: 2, pas: 0.5, min: -20, px: 1 },
  'header.glow_size': { base: 12, pas: 1, min: 0 },
  'header.icon_size': { base: n => Math.round(n('header.title_size') * 1.2), pas: 1, min: 6 },
  'header.icon_glow_size': { base: n => n('header.glow_size'), pas: 1, min: 0 },
  ctrl_width: { base: 12, pas: 1, min: 0 },
  battery_threshold: { base: 20, pas: 1, min: 0, max: 100 },
  alert_period: { base: 2.8, pas: 0.1, min: 0.1 },
  alert_glow: { base: 1, pas: 0.1, min: 0 },
  alert_bg: { base: 0.08, pas: 0.01, min: 0, max: 0.3 },
  bg_blur: { base: 0, pas: 1, min: 0 },
  enter_spread: { base: 360, pas: 20, min: 0 },
  enter_min: { base: 50, pas: 5, min: 0 },
  enter_dur: { base: 0.38, pas: 0.02, min: 0 },
  enter_dx: { base: 10, pas: 1 },
  'entities.*.alert_below': { pas: 1 },
  'entities.*.alert_above': { pas: 1 },
  'entities.*.decimal_places': { base: 1, pas: 1, min: 0, max: 6 },
});
customElements.define('neon-entities-card-editor', NeonEntitiesCardEditor);
// Valeurs de config interpolées dans les déclarations du <style> : une valeur invalide pour sa
// propriété (`red;}:host{…}` créerait une règle) est retirée, le défaut de _css() s'applique.
const _NEC_CSS_KEYS = {
  color_primary: 'color', color_accent: 'color', name_color: 'color', value_color: 'color',
  icon_color: 'color', alert_color: 'color', card_bg: 'background',
};
const _NEC_CSS_HDR = {
  color: 'color', glow_color: 'color', icon_glow_color: 'color', gradient_from: 'color', gradient_to: 'color', icon_color: 'color',
  title_size: 'font-size', icon_size: 'width', font_weight: 'font-weight',
  letter_spacing: 'letter-spacing', title_shadow: 'text-shadow',
};
function _necCssOk(prop, v) {
  if (typeof v === 'number') return true;
  if (typeof v !== 'string' || /[<>{};]|\/\*|\*\//.test(v)) return false;
  // nombre nu (« 20 ») : _css() le convertit en px
  return /^\s*\d*\.?\d+\s*$/.test(v) || !!globalThis.CSS?.supports?.(prop, v);
}
function _necCssCfg(cfg) {
  const out = { ...cfg };
  for (const [k, prop] of Object.entries(_NEC_CSS_KEYS)) if (out[k] != null && out[k] !== '' && !_necCssOk(prop, out[k])) delete out[k];
  // triplets « r,g,b » glissés dans rgba(...)
  for (const k of ['rgb_primary', 'rgb_accent']) if (out[k] && !/^\s*(\d{1,3}\s*,\s*){2}\d{1,3}\s*$|^var\(--[\w-]+(,\s*[\d\s,]+)?\)$/.test(String(out[k]))) delete out[k];
  if (out.header && typeof out.header === 'object') {
    const h = { ...out.header };
    for (const [k, prop] of Object.entries(_NEC_CSS_HDR)) if (h[k] != null && h[k] !== '' && !_necCssOk(prop, h[k])) delete h[k];
    // nom de police : une apostrophe fermerait la chaîne CSS
    if (h.font && !/^[\w \-]+$/.test(h.font)) delete h.font;
    out.header = h;
  }
  return out;
}

// Une valeur de config interpolée dans un <style> ne doit pas pouvoir le refermer.
function _necCfgSafe(v, path) {
  if (typeof v === 'string') return v.replace(/<\/(style)/gi, '<\\/$1');
  if (!v || typeof v !== 'object') return v;
  const isArr = Array.isArray(v);
  let out = v;
  for (const k of Object.keys(v)) {
    const p = isArr ? path : (path ? path + '.' + k : k);
    const nv = _necCfgSafe(v[k], p);
    if (nv !== v[k]) {
      if (out === v) out = isArr ? v.slice() : { ...v };
      out[k] = nv;
    }
  }
  return out;
}
{
  const _setCfg = NeonEntitiesCard.prototype.setConfig;
  NeonEntitiesCard.prototype.setConfig = function (c) { return _setCfg.call(this, _necCfgSafe(c, '')); };
}
customElements.define('neon-entities-card',        NeonEntitiesCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type:        'neon-entities-card',
  name:        'Neon Entities Card',
  description: 'Multi-entités Neo Tokyo UV — switch, binary_sensor, cover, sensor, number, climate',
  preview:     true,
});

console.info('%c NEON-ENTITIES-CARD %c v1.22.2 ', 'color:#6200EA;font-weight:bold;background:#040816', 'color:#fff;background:#444');

console.info(
  '%c 📋 neon-entities-card v1.22.2 %c Neo Tokyo ',
  'background:#6200EA;color:#000;padding:2px 4px;border-radius:3px 0 0 3px;font-weight:bold;',
  'background:#040811;color:#BB86FC;padding:2px 4px;border-radius:0 3px 3px 0;'
);
