(() => {
  'use strict';

  const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const CATEGORIES = {
    Work: { icon: '💼', varName: '--work' },
    Gym: { icon: '🏋️', varName: '--gym' },
    German: { icon: '📘', varName: '--german' },
    Piano: { icon: '🎹', varName: '--piano' },
    Meal: { icon: '🍽️', varName: '--meal' },
    Rest: { icon: '🌙', varName: '--rest' }
  };

  const DEFAULT_COLORS = {
    accent: '#347DFF', cyan: '#30D1F5', violet: '#9457FF', mint: '#30E6B8',
    lightStart: '#EFFAFF', lightMiddle: '#FAF5FF', lightEnd: '#EBFFF9',
    darkStart: '#090C17', darkMiddle: '#141026', darkEnd: '#091A21',
    Work: '#3B63ED', Gym: '#F55C7A', German: '#12A8AD', Piano: '#9C6BF0', Meal: '#F29C36', Rest: '#6B7A9C'
  };

  const PRESETS = {
    Aurora: { accent: '#347DFF', cyan: '#30D1F5', violet: '#9457FF', mint: '#30E6B8', lightStart: '#EFFAFF', lightMiddle: '#FAF5FF', lightEnd: '#EBFFF9', darkStart: '#090C17', darkMiddle: '#141026', darkEnd: '#091A21', Work: '#3B63ED', Gym: '#F55C7A', German: '#12A8AD', Piano: '#9C6BF0', Meal: '#F29C36', Rest: '#6B7A9C' },
    Sakura: { accent: '#FF6FAE', cyan: '#FFB8D3', violet: '#B987FF', mint: '#84E8D4', lightStart: '#FFF2F8', lightMiddle: '#F7F0FF', lightEnd: '#FFF8ED', darkStart: '#170812', darkMiddle: '#251325', darkEnd: '#161021', Work: '#A970FF', Gym: '#FF5C8A', German: '#D86BD2', Piano: '#8A7CFF', Meal: '#FF9B6A', Rest: '#8B8EA8' },
    Ocean: { accent: '#0984E3', cyan: '#00CEC9', violet: '#6C5CE7', mint: '#55EFC4', lightStart: '#EAF8FF', lightMiddle: '#F1FFFE', lightEnd: '#EEF1FF', darkStart: '#06111F', darkMiddle: '#071B2D', darkEnd: '#061E22', Work: '#0984E3', Gym: '#00B894', German: '#00CEC9', Piano: '#6C5CE7', Meal: '#FDCB6E', Rest: '#74B9FF' },
    Emerald: { accent: '#12B886', cyan: '#38D9A9', violet: '#845EF7', mint: '#69DB7C', lightStart: '#EEFFF6', lightMiddle: '#F3FFF0', lightEnd: '#F5F1FF', darkStart: '#07180F', darkMiddle: '#0A2118', darkEnd: '#10172D', Work: '#2F80ED', Gym: '#EB5757', German: '#12B886', Piano: '#845EF7', Meal: '#F2994A', Rest: '#8A94A6' },
    Sunset: { accent: '#FF7A59', cyan: '#FFD166', violet: '#9B5DE5', mint: '#00F5D4', lightStart: '#FFF4EA', lightMiddle: '#FFF8D8', lightEnd: '#F7ECFF', darkStart: '#1B0D0A', darkMiddle: '#29140C', darkEnd: '#170E28', Work: '#F15BB5', Gym: '#FF595E', German: '#00BBF9', Piano: '#9B5DE5', Meal: '#FFCA3A', Rest: '#8D99AE' },
    Mono: { accent: '#111827', cyan: '#6B7280', violet: '#374151', mint: '#9CA3AF', lightStart: '#F8FAFC', lightMiddle: '#EEF2F7', lightEnd: '#FFFFFF', darkStart: '#070707', darkMiddle: '#111111', darkEnd: '#1B1B1B', Work: '#111827', Gym: '#4B5563', German: '#374151', Piano: '#6B7280', Meal: '#9CA3AF', Rest: '#D1D5DB' }
  };

  const SCHEDULE = {
    Monday: [
      block('Monday', 0, '06:45', '07:00', 'Wake up / quick reset', 'Rest'),
      block('Monday', 1, '07:00', '07:30', 'German listening + vocab', 'German'),
      block('Monday', 2, '07:30', '08:00', 'Breakfast / get ready', 'Meal'),
      block('Monday', 3, '08:00', '16:00', 'Work', 'Work'),
      block('Monday', 4, '16:00', '17:00', 'Dinner / rest', 'Meal'),
      block('Monday', 5, '17:00', '19:00', 'Work', 'Work'),
      block('Monday', 6, '19:30', '21:00', 'Gym — Push day', 'Gym'),
      block('Monday', 7, '21:00', '21:30', 'Shower + protein meal', 'Meal'),
      block('Monday', 8, '21:30', '22:15', 'Light German review', 'German'),
      block('Monday', 9, '22:45', null, 'Sleep target', 'Rest')
    ],
    Tuesday: [
      block('Tuesday', 0, '06:45', '07:00', 'Wake up', 'Rest'),
      block('Tuesday', 1, '07:00', '07:30', 'German listening', 'German'),
      block('Tuesday', 2, '07:30', '08:00', 'Breakfast / get ready', 'Meal'),
      block('Tuesday', 3, '08:00', '16:00', 'Work', 'Work'),
      block('Tuesday', 4, '16:00', '17:00', 'Dinner / rest', 'Meal'),
      block('Tuesday', 5, '17:00', '19:00', 'Work', 'Work'),
      block('Tuesday', 6, '19:30', '20:30', 'German active study', 'German'),
      block('Tuesday', 7, '20:30', '21:15', 'Piano — pop songs/chords', 'Piano'),
      block('Tuesday', 8, '21:15', '22:00', 'Relax', 'Rest'),
      block('Tuesday', 9, '22:45', null, 'Sleep target', 'Rest')
    ],
    Wednesday: [
      block('Wednesday', 0, '06:45', '07:00', 'Wake up', 'Rest'),
      block('Wednesday', 1, '07:00', '07:30', 'German listening', 'German'),
      block('Wednesday', 2, '07:30', '08:00', 'Breakfast / get ready', 'Meal'),
      block('Wednesday', 3, '08:00', '16:00', 'Work', 'Work'),
      block('Wednesday', 4, '16:00', '17:00', 'Dinner / rest', 'Meal'),
      block('Wednesday', 5, '17:00', '19:00', 'Work', 'Work'),
      block('Wednesday', 6, '19:30', '21:00', 'Gym — Pull / back focus', 'Gym'),
      block('Wednesday', 7, '21:15', '22:00', 'Relax / light German immersion', 'German'),
      block('Wednesday', 8, '22:45', null, 'Sleep target', 'Rest')
    ],
    Thursday: [
      block('Thursday', 0, '06:45', '07:00', 'Wake up', 'Rest'),
      block('Thursday', 1, '07:00', '07:30', 'German listening', 'German'),
      block('Thursday', 2, '07:30', '08:00', 'Breakfast / get ready', 'Meal'),
      block('Thursday', 3, '08:00', '16:00', 'Work', 'Work'),
      block('Thursday', 4, '16:00', '17:00', 'Dinner / rest', 'Meal'),
      block('Thursday', 5, '17:00', '19:00', 'Work', 'Work'),
      block('Thursday', 6, '19:30', '20:30', 'German grammar / speaking', 'German'),
      block('Thursday', 7, '20:30', '21:15', 'Piano — pop songs/chords', 'Piano'),
      block('Thursday', 8, '21:15', '22:00', 'Free time', 'Rest'),
      block('Thursday', 9, '22:45', null, 'Sleep target', 'Rest')
    ],
    Friday: [
      block('Friday', 0, '06:45', '07:00', 'Wake up', 'Rest'),
      block('Friday', 1, '07:00', '07:30', 'German immersion', 'German'),
      block('Friday', 2, '07:30', '08:00', 'Breakfast / get ready', 'Meal'),
      block('Friday', 3, '08:00', '16:00', 'Work', 'Work'),
      block('Friday', 4, '16:00', '17:00', 'Dinner / rest', 'Meal'),
      block('Friday', 5, '17:00', '19:00', 'Work', 'Work'),
      block('Friday', 6, '19:30', '21:00', 'Gym — Legs + shoulders + abs', 'Gym'),
      block('Friday', 7, '21:15', '22:15', 'Relax / social', 'Rest'),
      block('Friday', 8, '23:00', null, 'Sleep target', 'Rest')
    ],
    Saturday: [
      block('Saturday', 0, '07:30', '08:00', 'Wake up / breakfast', 'Meal'),
      block('Saturday', 1, '08:00', '08:30', 'German review', 'German'),
      block('Saturday', 2, '09:00', '19:00', 'Work', 'Work'),
      block('Saturday', 3, '19:30', '20:45', 'Gym — Upper aesthetic focus', 'Gym'),
      block('Saturday', 4, '21:00', '22:00', 'Relax', 'Rest'),
      block('Saturday', 5, '23:00', null, 'Sleep target', 'Rest')
    ],
    Sunday: [
      block('Sunday', 0, '08:00', '08:30', 'Wake up / breakfast', 'Meal'),
      block('Sunday', 1, '08:30', '09:15', 'Piano — easy song practice', 'Piano'),
      block('Sunday', 2, '09:00', '19:00', 'Work', 'Work'),
      block('Sunday', 3, '19:30', '20:30', 'German media / study', 'German'),
      block('Sunday', 4, '20:30', '21:30', 'Meal prep / life admin', 'Meal'),
      block('Sunday', 5, '22:30', null, 'Sleep target', 'Rest')
    ]
  };

  const RULES = {
    Monday: 'Train hard, avoid junk volume. Main goal: progressive overload + recovery.',
    Tuesday: 'German first, piano second. Keep piano enjoyable so it stays consistent.',
    Wednesday: 'Train hard, avoid junk volume. Main goal: progressive overload + recovery.',
    Thursday: 'German first, piano second. Keep piano enjoyable so it stays consistent.',
    Friday: 'Train hard, avoid junk volume. Main goal: progressive overload + recovery.',
    Saturday: 'Shorter evening load. Keep the routine clean and repeatable.',
    Sunday: 'Maintenance mode: piano, German, meal prep, and recovery.'
  };



  const MED_INTERVIEW_TASKS = [
    { id: 'format', group: 'Admin', title: 'Confirm each university interview format', detail: 'Know whether it is MMI, panel, online asynchronous, group task, role play or calculation/data station. Make a one-page note for each medical school.' },
    { id: 'why-medicine', group: 'Core answers', title: 'Build your why medicine answer', detail: 'Use evidence: GP shadowing, patient contact, teamwork, academic curiosity, resilience and realistic understanding of the NHS.' },
    { id: 'why-school', group: 'Core answers', title: 'Prepare why this medical school', detail: 'Link teaching style, placements, location, support, societies and course structure to how you learn best. Avoid generic praise.' },
    { id: 'work-exp', group: 'Reflection', title: 'Create 6 work-experience stories', detail: 'For each story: situation, what you noticed, what it taught you about medicine, how it changed your behaviour.' },
    { id: 'gmc-values', group: 'Professionalism', title: 'Revise GMC/NHS values', detail: 'Patient first, communication, partnership, honesty, confidentiality, teamwork, respect, compassion, speaking up and patient safety.' },
    { id: 'ethics', group: 'Ethics', title: 'Practise ethical scenarios', detail: 'Use autonomy, beneficence, non-maleficence and justice, then add capacity, consent, confidentiality, safeguarding and escalation.' },
    { id: 'hot-topics', group: 'NHS', title: 'Prepare current NHS issues', detail: 'Know balanced points on workforce pressure, waiting lists, public health, health inequalities, social care, AI, strikes and prevention.' },
    { id: 'communication', group: 'Skills', title: 'Practise communication stations', detail: 'Explain clearly, check understanding, respond to emotion, avoid jargon, summarise next steps and show empathy.' },
    { id: 'mocks', group: 'Practice', title: 'Do timed mock stations', detail: 'Use 1 minute to plan and 5–7 minutes to answer. Record yourself. Mark clarity, structure, empathy and reflection.' },
    { id: 'online-setup', group: 'Admin', title: 'Prepare online interview setup', detail: 'Test camera, microphone, lighting, internet, charging, ID, quiet room, browser, login details and backup device.' },
    { id: 'question-bank', group: 'Practice', title: 'Build a personal question bank', detail: 'Keep questions you struggled with, your improved answer plan and one better phrase for next time.' },
    { id: 'final-24h', group: 'Final week', title: 'Final 24-hour plan', detail: 'Light review only: examples, values, university notes, camera test, sleep, clothes and documents. Do not cram random facts.' }
  ];

  const MED_STATIONS = [
    { title: 'Motivation for medicine', points: ['Why medicine rather than another caring/science career?', 'What have you done to test this decision?', 'What will be hard about the career and how will you cope?'] },
    { title: 'Work experience reflection', points: ['Describe what happened briefly.', 'Explain what you observed about patient dignity, safety or communication.', 'Say how it changed your view of being a doctor.'] },
    { title: 'Ethics and judgement', points: ['Identify the conflict and stakeholders.', 'Apply autonomy, beneficence, non-maleficence and justice.', 'Consider consent/capacity/confidentiality, then escalate if needed.'] },
    { title: 'Communication / role play', points: ['Open warmly and clarify the task.', 'Listen, acknowledge emotion, use plain English.', 'Check understanding and agree the next step.'] },
    { title: 'NHS and wider healthcare', points: ['Give a balanced answer, not a political rant.', 'Mention patient impact, staff impact and system constraints.', 'Offer realistic solutions and trade-offs.'] },
    { title: 'Teamwork and leadership', points: ['Use a concrete example.', 'Show listening, delegation, accountability and conflict resolution.', 'Reflect on what you would improve.'] }
  ];

  const SUPER_CURRICULAR = {
    books: {
      label: 'Books', icon: '📚',
      items: [
        ['This is Going to Hurt', 'What does humour reveal about stress, burnout and patient safety?'],
        ['Do No Harm', 'How should doctors balance confidence, uncertainty and honesty?'],
        ['Being Mortal', 'What does good care mean when cure is not realistic?'],
        ['When Breath Becomes Air', 'How does illness change identity, autonomy and dignity?'],
        ['The Immortal Life of Henrietta Lacks', 'What does this teach about consent, trust and research ethics?']
      ]
    },
    articles: {
      label: 'Articles', icon: '📰',
      items: [
        ['NHS explainers', 'What is the problem, who is affected, and what trade-offs would a doctor see?'],
        ['BMJ / student BMJ articles', 'What evidence is being used, and what would be a fair counterargument?'],
        ['GMC guidance pages', 'Which professional duty does this link to?'],
        ['Public health stories', 'How do prevention, inequality and behaviour change connect?'],
        ['Medical ethics commentary', 'Which principle is in tension: autonomy, safety, fairness or confidentiality?']
      ]
    },
    podcasts: {
      label: 'Podcasts & talks', icon: '🎧',
      items: [
        ['The King’s Fund / health policy podcasts', 'Can you explain the issue simply without sounding partisan?'],
        ['Royal Society of Medicine / university talks', 'What new question did it make you ask about medicine?'],
        ['BBC Inside Health-style listening', 'What did you learn about patient experience or public communication?'],
        ['Medical student webinars', 'What surprised you about medical school life?'],
        ['Ethics talks', 'How would the same case look from the patient, doctor and family viewpoint?']
      ]
    },
    research: {
      label: 'Research & guidelines', icon: '🔬',
      items: [
        ['NICE guideline summaries', 'What counts as evidence-based care here?'],
        ['Cochrane plain-language summaries', 'How strong is the evidence and what are the limitations?'],
        ['Clinical trial news', 'Who benefits, who might be excluded, and what are the risks?'],
        ['AI in medicine reports', 'Where could AI help, and where must human judgement remain central?'],
        ['Public health data', 'What does the data show, and what might it hide?']
      ]
    },
    experience: {
      label: 'Experience', icon: '🩺',
      items: [
        ['GP shadowing', 'What did you learn about continuity, uncertainty and communication?'],
        ['Hospital volunteering', 'What did you learn about teamwork and patient dignity?'],
        ['Care home / community work', 'What did it show about ageing, social care and compassion?'],
        ['Customer-service examples', 'How did you handle pressure, emotion or conflict?'],
        ['Teaching / mentoring', 'How did you adapt communication to the learner?']
      ]
    }
  };

  const MED_LINKS = [
    ['Medical Schools Council interviews guidance', 'https://www.medschools.ac.uk/for-students/applying-to-medical-school/interviews/'],
    ['GMC Good medical practice', 'https://www.gmc-uk.org/professional-standards/the-professional-standards/good-medical-practice'],
    ['NHS values', 'https://www.england.nhs.uk/about/our-values/']
  ];

  const memory = new Map();
  let deferredInstallPrompt = null;

  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (_) {
        return memory.has(key) ? memory.get(key) : fallback;
      }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); }
      catch (_) { memory.set(key, value); }
    },
    remove(key) {
      try { localStorage.removeItem(key); }
      catch (_) { memory.delete(key); }
    }
  };

  const state = {
    tab: storage.get('weeklyflow.web.tab', 'today'),
    selectedDate: new Date(),
    weekOffset: 0,
    search: '',
    category: 'All',
    theme: storage.get('weeklyflow.web.theme', 'system'),
    colors: { ...DEFAULT_COLORS, ...storage.get('weeklyflow.web.colors', {}) },
    wallpaper: storage.get('weeklyflow.web.wallpaper', { dataUrl: '', opacity: 0.28, blur: 0, overlay: 0.18 }),
    videoWallpaper: storage.get('weeklyflow.web.videoWallpaper', { enabled: false, name: '', opacity: 0.28, blur: 0, hasVideo: false }),
    videoObjectUrl: '',
    ui: storage.get('weeklyflow.web.ui', { transparency: 0.26 }),
    medTab: storage.get('weeklyflow.web.medTab', 'prep'),
    superTab: storage.get('weeklyflow.web.superTab', 'books')
  };

  const els = {
    root: document.documentElement,
    content: document.getElementById('content'),
    dateStrip: document.getElementById('dateStrip'),
    statsGrid: document.getElementById('statsGrid'),
    headlineDate: document.getElementById('headlineDate'),
    headlineSub: document.getElementById('headlineSub'),
    focusDialog: document.getElementById('focusDialog'),
    focusContent: document.getElementById('focusContent'),
    toast: document.getElementById('toast'),
    sidebarFocusTitle: document.getElementById('sidebarFocusTitle'),
    sidebarFocusMeta: document.getElementById('sidebarFocusMeta'),
    wallpaperLayer: document.getElementById('wallpaperLayer'),
    videoWallpaperLayer: document.getElementById('videoWallpaperLayer'),
    liveClockTime: document.getElementById('liveClockTime'),
    liveClockSeconds: document.getElementById('liveClockSeconds'),
    liveClockDate: document.getElementById('liveClockDate'),
    liveClockZone: document.getElementById('liveClockZone')
  };

  function block(day, index, start, end, title, category) {
    return { id: `${day.toLowerCase()}-${index}`, day, start, end, title, category };
  }
  function esc(value) {
    return String(value ?? '').replace(/[&<>'"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch]));
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function minutes(time) {
    if (!time) return null;
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  }
  function duration(block) {
    if (!block.end) return 0;
    return Math.max(0, minutes(block.end) - minutes(block.start));
  }
  function durationText(mins) {
    if (!mins) return 'Target';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h && m) return `${h}h ${m}m`;
    if (h) return `${h}h`;
    return `${m}m`;
  }
  function dateKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }
  function weekdayName(date) {
    return WEEKDAYS[(date.getDay() + 6) % 7];
  }
  function startOfWeek(date) {
    const d = new Date(date);
    d.setHours(0,0,0,0);
    const day = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - day + state.weekOffset * 7);
    return d;
  }
  function addDays(date, count) {
    const d = new Date(date);
    d.setDate(d.getDate() + count);
    return d;
  }
  function formatDate(date, format = 'long') {
    if (format === 'short') return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(date);
    if (format === 'weekday') return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'short' }).format(date);
    return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  }
  function isSameDay(a, b) { return dateKey(a) === dateKey(b); }
  function currentMinutes() {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  }
  function cssVarForCategory(category) {
    return `var(${CATEGORIES[category]?.varName || '--accent'})`;
  }
  function iconForCategory(category) { return CATEGORIES[category]?.icon || '•'; }
  function isValidHex(value) { return /^#?[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(String(value).trim()); }
  function normalizedHex(value) {
    const v = String(value).trim().replace('#', '').toUpperCase();
    return `#${v}`;
  }
  function storageBase(date = state.selectedDate) { return `weeklyflow.web.${dateKey(date)}`; }
  function getCompleted(date = state.selectedDate) { return new Set(storage.get(`${storageBase(date)}.completions`, [])); }
  function setCompleted(set, date = state.selectedDate) { storage.set(`${storageBase(date)}.completions`, [...set].sort()); }
  function getNotes(date = state.selectedDate) { return storage.get(`${storageBase(date)}.notes`, {}); }
  function setNotes(notes, date = state.selectedDate) { storage.set(`${storageBase(date)}.notes`, notes); }
  function getExtraTasks(date = state.selectedDate) { return storage.get(`${storageBase(date)}.extraTasks`, []); }
  function setExtraTasks(tasks, date = state.selectedDate) { storage.set(`${storageBase(date)}.extraTasks`, tasks); }
  function getExtraDone(date = state.selectedDate) { return new Set(storage.get(`${storageBase(date)}.extraDone`, [])); }
  function setExtraDone(done, date = state.selectedDate) { storage.set(`${storageBase(date)}.extraDone`, [...done].sort()); }
  function getReflection(date = state.selectedDate) { return storage.get(`${storageBase(date)}.reflection`, { mood: 3, energy: 3, note: '' }); }
  function setReflection(reflection, date = state.selectedDate) { storage.set(`${storageBase(date)}.reflection`, reflection); }

  function isStandaloneApp() {
    return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function pwaStatusText() {
    if (isStandaloneApp()) return 'Installed — running from your Home Screen.';
    if (!('serviceWorker' in navigator)) return 'Installable features are limited in this browser.';
    if (location.protocol === 'file:') return 'Open from a hosted HTTPS link to enable install and offline mode.';
    return navigator.onLine ? 'Ready to install once hosted. Offline mode will activate after first load.' : 'Offline — showing cached app if previously installed.';
  }

  function collectBackupData() {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && key.startsWith('weeklyflow.web.')) data[key] = localStorage.getItem(key);
      }
    } catch (_) {}
    try {
      memory.forEach((value, key) => {
        if (key && key.startsWith('weeklyflow.web.') && data[key] == null) data[key] = JSON.stringify(value);
      });
    } catch (_) {}
    return {
      app: 'Weekly Flow',
      backupVersion: 1,
      exportedAt: new Date().toISOString(),
      selectedDate: dateKey(state.selectedDate),
      data
    };
  }

  function downloadTextFile(filename, text, type = 'application/json') {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportBackup() {
    const payload = collectBackupData();
    const filename = `weekly-flow-backup-${dateKey(new Date())}.json`;
    downloadTextFile(filename, JSON.stringify(payload, null, 2));
    toast('Backup exported');
  }

  function importBackupFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const payload = JSON.parse(String(reader.result || '{}'));
        const data = payload.data || payload;
        if (!data || typeof data !== 'object') throw new Error('Invalid backup');
        Object.entries(data).forEach(([key, raw]) => {
          if (!key.startsWith('weeklyflow.web.')) return;
          const value = typeof raw === 'string' ? raw : JSON.stringify(raw);
          try { localStorage.setItem(key, value); }
          catch (_) {
            try { memory.set(key, JSON.parse(value)); }
            catch { memory.set(key, value); }
          }
        });
        state.tab = storage.get('weeklyflow.web.tab', 'today');
        state.theme = storage.get('weeklyflow.web.theme', 'system');
        state.colors = { ...DEFAULT_COLORS, ...storage.get('weeklyflow.web.colors', {}) };
        state.wallpaper = storage.get('weeklyflow.web.wallpaper', { dataUrl: '', opacity: 0.28, blur: 0, overlay: 0.18 });
        state.videoWallpaper = storage.get('weeklyflow.web.videoWallpaper', { enabled: false, name: '', opacity: 0.28, blur: 0, hasVideo: false });
        state.ui = storage.get('weeklyflow.web.ui', { transparency: 0.26 });
        applyWallpaper();
        loadVideoWallpaper().then(() => applyVideoWallpaper());
        applyUISettings();
        if (payload.selectedDate) selectDateFromKey(payload.selectedDate);
        render();
        toast('Backup imported');
      } catch (error) {
        toast('Import failed');
      }
    };
    reader.readAsText(file);
  }

  function showInstallInstructions() {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const body = ios
      ? 'In Safari, tap Share, then Add to Home Screen. The app will open full-screen with its icon and cached offline shell.'
      : 'Use your browser menu and choose Install app / Add to Home screen. On Chrome, the install prompt may appear automatically after hosting.';
    els.focusContent.innerHTML = `<div class="focus-hero">
      <div class="focus-icon">↗</div>
      <p class="eyebrow">Install Weekly Flow</p>
      <h2>Home Screen setup</h2>
      <p class="muted">${esc(body)}</p>
      <ol class="install-steps">
        <li>Upload this folder to Netlify, Vercel, GitHub Pages, or another HTTPS host.</li>
        <li>Open the hosted link in Safari or Chrome.</li>
        <li>Add it to your Home Screen.</li>
        <li>Open it once online so offline caching can finish.</li>
      </ol>
    </div>`;
    if (typeof els.focusDialog.showModal === 'function') els.focusDialog.showModal();
    else els.focusDialog.setAttribute('open', '');
  }

  async function installApp() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice.catch(() => null);
      deferredInstallPrompt = null;
      return;
    }
    showInstallInstructions();
  }

  async function checkOfflineReadiness() {
    if (location.protocol === 'file:') return toast('Host online to enable offline mode');
    if (!('serviceWorker' in navigator)) return toast('Offline mode unsupported here');
    try {
      await navigator.serviceWorker.ready;
      toast('Offline mode ready');
    } catch (_) {
      toast('Offline mode still activating');
    }
  }

  function applyThemeAndColors() {
    els.root.dataset.theme = state.theme;
    storage.set('weeklyflow.web.theme', state.theme);
    const rootStyle = els.root.style;
    const map = {
      accent: '--accent', cyan: '--cyan', violet: '--violet', mint: '--mint',
      lightStart: '--light-start', lightMiddle: '--light-middle', lightEnd: '--light-end',
      darkStart: '--dark-start', darkMiddle: '--dark-middle', darkEnd: '--dark-end',
      Work: '--work', Gym: '--gym', German: '--german', Piano: '--piano', Meal: '--meal', Rest: '--rest'
    };
    Object.entries(map).forEach(([key, cssName]) => rootStyle.setProperty(cssName, state.colors[key] || DEFAULT_COLORS[key]));
    storage.set('weeklyflow.web.colors', state.colors);
  }

  function applyWallpaper() {
    const wp = state.wallpaper || {};
    els.root.style.setProperty('--wallpaper-opacity', String(Number(wp.opacity ?? 0.28)));
    els.root.style.setProperty('--wallpaper-blur', `${Number(wp.blur ?? 0)}px`);
    els.root.style.setProperty('--wallpaper-overlay', String(Number(wp.overlay ?? 0.18)));
    if (els.wallpaperLayer && wp.dataUrl) {
      els.wallpaperLayer.style.backgroundImage = `url("${wp.dataUrl}")`;
      document.body.classList.add('has-wallpaper');
    } else if (els.wallpaperLayer) {
      els.wallpaperLayer.style.backgroundImage = '';
      document.body.classList.remove('has-wallpaper');
    }
    storage.set('weeklyflow.web.wallpaper', state.wallpaper);
  }

  function openMediaDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('IndexedDB unavailable'));
      const request = indexedDB.open('weeklyflow-media', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('media');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('IndexedDB failed'));
    });
  }

  async function saveMediaBlob(key, blob) {
    const db = await openMediaDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('media', 'readwrite');
      tx.objectStore('media').put(blob, key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error('Save failed'));
    });
    db.close();
  }

  async function getMediaBlob(key) {
    const db = await openMediaDB();
    const blob = await new Promise((resolve, reject) => {
      const tx = db.transaction('media', 'readonly');
      const request = tx.objectStore('media').get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error('Read failed'));
    });
    db.close();
    return blob;
  }

  async function deleteMediaBlob(key) {
    const db = await openMediaDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('media', 'readwrite');
      tx.objectStore('media').delete(key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error('Delete failed'));
    });
    db.close();
  }

  async function loadVideoWallpaper() {
    const vw = state.videoWallpaper || {};
    if (!vw.hasVideo) return;
    try {
      const blob = await getMediaBlob('wallpaperVideo');
      if (!blob) {
        state.videoWallpaper = { ...vw, enabled: false, hasVideo: false, name: '' };
        storage.set('weeklyflow.web.videoWallpaper', state.videoWallpaper);
        return;
      }
      if (state.videoObjectUrl) URL.revokeObjectURL(state.videoObjectUrl);
      state.videoObjectUrl = URL.createObjectURL(blob);
    } catch (_) {
      state.videoWallpaper = { ...vw, enabled: false };
      storage.set('weeklyflow.web.videoWallpaper', state.videoWallpaper);
    }
  }

  function applyVideoWallpaper() {
    const vw = state.videoWallpaper || {};
    const video = els.videoWallpaperLayer;
    els.root.style.setProperty('--video-wallpaper-opacity', String(Number(vw.opacity ?? 0.28)));
    els.root.style.setProperty('--video-wallpaper-blur', `${Number(vw.blur ?? 0)}px`);
    if (!video) return;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;
    if (vw.enabled && state.videoObjectUrl) {
      if (video.src !== state.videoObjectUrl) video.src = state.videoObjectUrl;
      document.body.classList.add('has-video-wallpaper');
      video.play().catch(() => null);
    } else {
      video.pause();
      video.removeAttribute('src');
      video.load();
      document.body.classList.remove('has-video-wallpaper');
    }
    storage.set('weeklyflow.web.videoWallpaper', state.videoWallpaper);
  }

  async function processVideoWallpaperFile(file) {
    if (!file || !file.type.startsWith('video/')) return toast('Choose a video file');
    const maxMB = 85;
    if (file.size > maxMB * 1024 * 1024) {
      return toast(`Video is too large. Try under ${maxMB} MB.`);
    }
    try {
      toast('Saving video wallpaper…');
      await saveMediaBlob('wallpaperVideo', file);
      if (state.videoObjectUrl) URL.revokeObjectURL(state.videoObjectUrl);
      state.videoObjectUrl = URL.createObjectURL(file);
      state.videoWallpaper = {
        ...(state.videoWallpaper || {}),
        enabled: true,
        hasVideo: true,
        name: file.name || 'Video wallpaper',
        opacity: state.videoWallpaper?.opacity ?? 0.28,
        blur: state.videoWallpaper?.blur ?? 0
      };
      applyVideoWallpaper();
      renderSettings();
      toast('Video wallpaper applied');
    } catch (_) {
      toast('Video wallpaper failed');
    }
  }

  async function resetVideoWallpaper() {
    try { await deleteMediaBlob('wallpaperVideo'); } catch (_) {}
    if (state.videoObjectUrl) URL.revokeObjectURL(state.videoObjectUrl);
    state.videoObjectUrl = '';
    state.videoWallpaper = { enabled: false, name: '', opacity: 0.28, blur: 0, hasVideo: false };
    applyVideoWallpaper();
    renderSettings();
    toast('Video wallpaper removed');
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, Number(value)));
  }

  function applyUISettings() {
    // 0 = readable/solid, 1 = very see-through. Keep the maths here
    // deliberately simple so the setting is visibly obvious on iPhone/Safari.
    const transparency = clamp(state.ui?.transparency ?? 0.26, 0, 0.92);
    const rootStyle = els.root.style;

    // Standard surface colours used by controls, cards, task rows and inputs.
    rootStyle.setProperty('--ui-alpha', String((0.58 - transparency * 0.50).toFixed(3)));
    rootStyle.setProperty('--ui-alpha-strong', String((0.76 - transparency * 0.58).toFixed(3)));
    rootStyle.setProperty('--ui-alpha-soft', String((0.34 - transparency * 0.28).toFixed(3)));

    // Main glass panels. These values now go much lower than before so the
    // video/image wallpaper is actually visible through the UI.
    rootStyle.setProperty('--glass-a', String((0.76 - transparency * 0.68).toFixed(3)));
    rootStyle.setProperty('--glass-b', String((0.34 - transparency * 0.30).toFixed(3)));
    rootStyle.setProperty('--glass-dark-a', String((0.70 - transparency * 0.54).toFixed(3)));
    rootStyle.setProperty('--glass-dark-b', String((0.42 - transparency * 0.34).toFixed(3)));

    // Reduce blur as transparency increases; otherwise the UI is technically
    // transparent but the wallpaper is still smeared and looks opaque.
    rootStyle.setProperty('--glass-blur', `${(26 - transparency * 18).toFixed(1)}px`);
    rootStyle.setProperty('--glass-saturation', `${Math.round(145 - transparency * 35)}%`);

    // Clock has its own glass tint, so make it obey the same transparency setting.
    rootStyle.setProperty('--clock-glass-a', String((0.72 - transparency * 0.54).toFixed(3)));
    rootStyle.setProperty('--clock-glass-b', String((0.28 - transparency * 0.22).toFixed(3)));

    storage.set('weeklyflow.web.ui', { transparency });
  }

  function updateLiveClock() {
    const now = new Date();
    if (els.liveClockTime) {
      els.liveClockTime.textContent = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', hour12: false
      }).format(now);
    }
    if (els.liveClockSeconds) {
      els.liveClockSeconds.textContent = new Intl.DateTimeFormat('en-GB', {
        second: '2-digit'
      }).format(now);
    }
    if (els.liveClockDate) {
      els.liveClockDate.textContent = new Intl.DateTimeFormat('en-GB', {
        weekday: 'short', day: 'numeric', month: 'short'
      }).format(now);
    }
    if (els.liveClockZone) els.liveClockZone.textContent = 'London';
  }

  function processWallpaperFile(file) {
    if (!file || !file.type.startsWith('image/')) return toast('Choose an image file');
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      try {
        const targetW = 1200;
        const targetH = 900; // 4:3
        const sourceRatio = img.width / img.height;
        const targetRatio = targetW / targetH;
        let sx = 0, sy = 0, sw = img.width, sh = img.height;
        if (sourceRatio > targetRatio) {
          sw = img.height * targetRatio;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / targetRatio;
          sy = (img.height - sh) / 2;
        }
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d', { alpha: false });
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
        state.wallpaper = { ...(state.wallpaper || {}), dataUrl: canvas.toDataURL('image/jpeg', 0.72) };
        applyWallpaper();
        renderSettings();
        toast('Wallpaper applied');
      } catch (_) {
        toast('Wallpaper failed');
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(objectUrl); toast('Image could not load'); };
    img.src = objectUrl;
  }

  function selectedBlocks() { return SCHEDULE[weekdayName(state.selectedDate)] || []; }
  function filteredBlocks() {
    const q = state.search.toLowerCase().trim();
    return selectedBlocks().filter(block => {
      const matchesCategory = state.category === 'All' || block.category === state.category;
      const matchesSearch = !q || block.title.toLowerCase().includes(q) || block.category.toLowerCase().includes(q) || block.start.includes(q) || (block.end || '').includes(q);
      return matchesCategory && matchesSearch;
    });
  }
  function dayProgress(date) {
    const day = weekdayName(date);
    const blocks = SCHEDULE[day] || [];
    const completed = getCompleted(date);
    const extras = getExtraTasks(date);
    const extraDone = getExtraDone(date);
    const done = blocks.filter(b => completed.has(b.id)).length + extras.filter(t => extraDone.has(t.id)).length;
    const total = blocks.length + extras.length;
    return { done, total, fraction: total ? done / total : 0, percent: total ? Math.round((done / total) * 100) : 0 };
  }
  function plannedMinutes(date = state.selectedDate) {
    return (SCHEDULE[weekdayName(date)] || []).reduce((sum, b) => sum + duration(b), 0);
  }
  function activeStatus(block) {
    if (!isSameDay(state.selectedDate, new Date())) return '';
    const now = currentMinutes();
    const start = minutes(block.start);
    const end = block.end ? minutes(block.end) : start + 1;
    if (now >= start && now < end) return 'now';
    if (now < start) return 'upcoming';
    return 'past';
  }
  function nextBlock(date = state.selectedDate, incompleteOnly = false) {
    const blocks = SCHEDULE[weekdayName(date)] || [];
    const completed = getCompleted(date);
    const now = isSameDay(date, new Date()) ? currentMinutes() : -1;
    let upcoming = blocks.find(b => (minutes(b.end || b.start) >= now) && (!incompleteOnly || !completed.has(b.id)));
    if (!upcoming && incompleteOnly) upcoming = blocks.find(b => !completed.has(b.id));
    return upcoming || blocks[0] || null;
  }

  function render() {
    applyThemeAndColors();
    updateNav();
    renderHeader();
    renderDateStrip();
    renderStats();
    updateSidebarFocus();
    if (state.tab === 'today') renderToday();
    else if (state.tab === 'week') renderWeek();
    else if (state.tab === 'insights') renderInsights();
    else if (state.tab === 'plan') renderPlan();
    else if (state.tab === 'med') renderMedInterview();
    else renderSettings();
  }

  function updateNav() {
    document.querySelectorAll('[data-action="tab"]').forEach(button => {
      const isActive = button.dataset.tab === state.tab;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }
  function renderHeader() {
    els.headlineDate.textContent = formatDate(state.selectedDate, 'weekday');
    const day = weekdayName(state.selectedDate);
    const todayMarker = isSameDay(state.selectedDate, new Date()) ? 'Today • ' : '';
    els.headlineSub.textContent = `${todayMarker}${day} plan. ${RULES[day] || 'Your calm, structured day.'}`;
  }
  function renderDateStrip() {
    const start = startOfWeek(new Date());
    els.dateStrip.innerHTML = WEEKDAYS.map((day, index) => {
      const date = addDays(start, index);
      const progress = dayProgress(date);
      const active = isSameDay(date, state.selectedDate);
      const today = isSameDay(date, new Date());
      return `<button class="date-card ${active ? 'active' : ''} ${today ? 'today' : ''}" data-action="select-date" data-date="${dateKey(date)}">
        <span class="day-name">${day.slice(0,3)}</span>
        <span class="day-num">${date.getDate()}</span>
        <span class="day-progress"><span style="width:${progress.percent}%"></span></span>
        <small>${progress.done}/${progress.total}</small>
      </button>`;
    }).join('');
  }
  function renderStats() {
    const progress = dayProgress(state.selectedDate);
    const blocks = selectedBlocks();
    const mins = plannedMinutes(state.selectedDate);
    const next = nextBlock(state.selectedDate, true);
    els.statsGrid.innerHTML = `
      <article class="stat-card"><small>Completion</small><strong>${progress.percent}%</strong><small>${progress.done}/${progress.total} blocks complete</small></article>
      <article class="stat-card"><small>Blocks</small><strong>${blocks.length}</strong><small>${getExtraTasks().length} extra task${getExtraTasks().length === 1 ? '' : 's'}</small></article>
      <article class="stat-card"><small>Planned time</small><strong>${durationText(mins)}</strong><small>scheduled focus time</small></article>
      <article class="stat-card"><small>Next</small><strong style="font-size:1.25rem">${next ? esc(next.title) : '—'}</strong><small>${next ? `${next.start}${next.end ? '–' + next.end : ''}` : 'No block'}</small></article>`;
  }
  function updateSidebarFocus() {
    const block = nextBlock(state.selectedDate, true);
    els.sidebarFocusTitle.textContent = block ? block.title : 'All done';
    els.sidebarFocusMeta.textContent = block ? `${block.start}${block.end ? '–' + block.end : ''} • ${block.category}` : 'No incomplete blocks';
  }

  function renderToday() {
    const blocks = filteredBlocks();
    const categoryOptions = ['All', ...Object.keys(CATEGORIES)].map(c => `<option value="${c}" ${state.category === c ? 'selected' : ''}>${c}</option>`).join('');
    els.content.innerHTML = `<div class="view">
      <div class="toolbar">
        <label><span class="eyebrow">Search</span><input type="search" value="${esc(state.search)}" placeholder="Search blocks, times, categories…" data-field="search" /></label>
        <label><span class="eyebrow">Category</span><select data-field="category">${categoryOptions}</select></label>
        <button class="primary-button" data-action="open-focus">Focus next block</button>
      </div>
      <div class="timeline">${blocks.length ? blocks.map(renderTimelineCard).join('') : '<div class="empty">No blocks match this search/filter.</div>'}</div>
    </div>`;
  }

  function renderTimelineCard(block) {
    const completed = getCompleted().has(block.id);
    const notes = getNotes();
    const status = activeStatus(block);
    const badge = status === 'now' ? '<span class="badge">Live now</span>' : status === 'upcoming' ? '<span class="badge">Upcoming</span>' : '';
    return `<article class="timeline-card ${completed ? 'complete' : ''} ${status === 'now' ? 'now' : ''}" style="--cat-color:${cssVarForCategory(block.category)}" data-block-id="${block.id}">
      <span class="timeline-dot"></span>
      <div class="time-block"><strong>${esc(block.start)}</strong><span>${block.end ? esc(block.end) : 'Target'}</span></div>
      <div>
        <div class="title-row"><h3 class="block-title">${esc(block.title)}</h3>${badge}</div>
        <span class="category-pill">${iconForCategory(block.category)} ${esc(block.category)}</span>
        <small> ${durationText(duration(block))}</small>
        <details class="note-box">
          <summary class="muted">Notes</summary>
          <textarea data-field="note" data-block-id="${block.id}" placeholder="Add a note for this block…">${esc(notes[block.id] || '')}</textarea>
        </details>
      </div>
      <button class="check-button ${completed ? 'done' : ''}" data-action="toggle-block" data-block-id="${block.id}" aria-label="Toggle ${esc(block.title)}">${completed ? '✓' : ''}</button>
    </article>`;
  }

  function renderWeek() {
    const start = startOfWeek(new Date());
    const weekCards = WEEKDAYS.map((day, i) => {
      const date = addDays(start, i);
      const p = dayProgress(date);
      const mins = plannedMinutes(date);
      return `<button class="glass-card week-card" data-action="select-date-tab" data-date="${dateKey(date)}" style="text-align:left">
        <div style="display:flex;justify-content:space-between;gap:12px;align-items:center">
          <div><p class="eyebrow">${esc(day)}</p><h3>${formatDate(date, 'short')}</h3><small>${durationText(mins)} planned</small></div>
          <div class="progress-ring" style="--value:${p.percent}"><span>${p.percent}%</span></div>
        </div>
        <small>${p.done}/${p.total} completed</small>
      </button>`;
    }).join('');
    els.content.innerHTML = `<div class="view">
      <div style="display:flex;justify-content:space-between;gap:14px;align-items:flex-start;flex-wrap:wrap">
        <div><p class="eyebrow">Weekly overview</p><h2>Your current week</h2><p class="muted">Tap a day to open its timetable.</p></div>
        <button class="danger-button" data-action="reset-week">Reset this week</button>
      </div>
      <div class="card-grid">${weekCards}</div>
    </div>`;
  }

  function renderInsights() {
    const start = startOfWeek(new Date());
    const weekDates = WEEKDAYS.map((_, i) => addDays(start, i));
    const progress = weekDates.map(dayProgress);
    const weekDone = progress.reduce((s, p) => s + p.done, 0);
    const weekTotal = progress.reduce((s, p) => s + p.total, 0);
    const weekPercent = weekTotal ? Math.round(weekDone / weekTotal * 100) : 0;
    const categoryMins = Object.keys(CATEGORIES).map(cat => ({ cat, minutes: Object.values(SCHEDULE).flat().filter(b => b.category === cat).reduce((s, b) => s + duration(b), 0) }));
    const maxMins = Math.max(...categoryMins.map(x => x.minutes), 1);
    const bars = categoryMins.map(({ cat, minutes: mins }) => `<div class="bar-row" style="--cat-color:${cssVarForCategory(cat)}">
      <strong>${iconForCategory(cat)} ${cat}</strong><div class="bar-track"><div class="bar-fill" style="width:${Math.round(mins / maxMins * 100)}%"></div></div><small>${durationText(mins)}</small>
    </div>`).join('');
    const dayBars = progress.map((p, i) => `<div class="bar-row"><strong>${WEEKDAYS[i].slice(0,3)}</strong><div class="bar-track"><div class="bar-fill" style="width:${p.percent}%"></div></div><small>${p.percent}%</small></div>`).join('');
    els.content.innerHTML = `<div class="view two-col">
      <section class="glass-card">
        <p class="eyebrow">Insights</p><h2>${weekPercent}% weekly completion</h2>
        <p class="muted">${weekDone}/${weekTotal} scheduled and extra tasks completed this week.</p>
        <div class="bars">${dayBars}</div>
      </section>
      <section class="glass-card">
        <p class="eyebrow">Time allocation</p><h2>Category balance</h2>
        <div class="bars">${bars}</div>
      </section>
    </div>`;
  }

  function renderPlan() {
    const tasks = getExtraTasks();
    const done = getExtraDone();
    const reflection = getReflection();
    const taskRows = tasks.length ? tasks.map(task => `<div class="task-item" style="--cat-color:${cssVarForCategory(task.category)}">
      <button class="check-button ${done.has(task.id) ? 'done' : ''}" data-action="toggle-extra" data-task-id="${task.id}">${done.has(task.id) ? '✓' : ''}</button>
      <div><strong>${esc(task.title)}</strong><br><small>${iconForCategory(task.category)} ${esc(task.category)}${task.dueTime ? ' • ' + esc(task.dueTime) : ''}</small></div>
      <button class="icon-button" data-action="delete-extra" data-task-id="${task.id}">×</button>
    </div>`).join('') : '<div class="empty">No extra tasks added for this date.</div>';
    const categoryOptions = Object.keys(CATEGORIES).map(c => `<option value="${c}">${c}</option>`).join('');
    els.content.innerHTML = `<div class="view two-col">
      <section class="glass-card">
        <p class="eyebrow">Plan</p><h2>Add extra task</h2>
        <div class="form-grid">
          <label><span>Task</span><input id="extraTitle" placeholder="e.g. Finish German Anki" /></label>
          <label><span>Category</span><select id="extraCategory">${categoryOptions}</select></label>
          <label><span>Due time</span><input id="extraTime" type="time" /></label>
          <button class="primary-button" data-action="add-extra">Add</button>
        </div>
        <div class="task-list">${taskRows}</div>
      </section>
      <section class="glass-card">
        <p class="eyebrow">Daily reflection</p><h2>How did the day feel?</h2>
        <label><span>Mood</span><div class="mood-grid">${[1,2,3,4,5].map(n => `<button class="rating-button ${reflection.mood === n ? 'active' : ''}" data-action="set-rating" data-kind="mood" data-value="${n}">${n}</button>`).join('')}</div></label>
        <br>
        <label><span>Energy</span><div class="mood-grid">${[1,2,3,4,5].map(n => `<button class="rating-button ${reflection.energy === n ? 'active' : ''}" data-action="set-rating" data-kind="energy" data-value="${n}">${n}</button>`).join('')}</div></label>
        <br>
        <label><span>Notes</span><textarea data-field="reflection-note" placeholder="What went well? What needs changing?">${esc(reflection.note || '')}</textarea></label>
        <button class="soft-button full" data-action="copy-summary">Copy daily summary</button>
      </section>
    </div>`;
  }


  function getMedChecklistDone() { return new Set(storage.get('weeklyflow.web.medChecklistDone', [])); }
  function setMedChecklistDone(set) { storage.set('weeklyflow.web.medChecklistDone', [...set].sort()); }
  function renderMedTabs() {
    const tabs = [
      ['prep', 'Prep board'], ['stations', 'Stations'], ['ethics', 'Ethics'], ['nhs', 'NHS'], ['stories', 'Stories'], ['super', 'Supercurriculars']
    ];
    return `<div class="med-tabs">${tabs.map(([id, label]) => `<button class="pill-tab ${state.medTab === id ? 'active' : ''}" data-action="med-subtab" data-med-tab="${id}">${label}</button>`).join('')}</div>`;
  }
  function renderMedInterview() {
    const done = getMedChecklistDone();
    const completed = MED_INTERVIEW_TASKS.filter(task => done.has(task.id)).length;
    const medBody = state.medTab === 'stations' ? renderMedStations()
      : state.medTab === 'ethics' ? renderMedEthics()
      : state.medTab === 'nhs' ? renderMedNHS()
      : state.medTab === 'stories' ? renderMedStories()
      : state.medTab === 'super' ? renderSupercurriculars()
      : renderMedPrepBoard(done);
    els.content.innerHTML = `<div class="view med-view">
      <section class="med-hero glass-card">
        <div>
          <p class="eyebrow">UK medicine interview hub</p>
          <h2>Prepare evidence, judgement and reflection</h2>
          <p class="muted">A focused board for MMIs, panel interviews, online stations, ethics, NHS awareness and supercurricular reflection.</p>
        </div>
        <div class="med-score">
          <span>${completed}/${MED_INTERVIEW_TASKS.length}</span>
          <small>prep tasks complete</small>
        </div>
      </section>
      ${renderMedTabs()}
      ${medBody}
    </div>`;
  }
  function renderMedPrepBoard(done) {
    const grouped = MED_INTERVIEW_TASKS.reduce((acc, task) => {
      (acc[task.group] ||= []).push(task);
      return acc;
    }, {});
    const groups = Object.entries(grouped).map(([group, tasks]) => `<section class="glass-card med-section">
      <p class="eyebrow">${esc(group)}</p>
      <div class="med-checklist">${tasks.map(task => `<article class="med-task ${done.has(task.id) ? 'done' : ''}">
        <button class="check-button ${done.has(task.id) ? 'done' : ''}" data-action="toggle-med-task" data-task-id="${esc(task.id)}">${done.has(task.id) ? '✓' : ''}</button>
        <div><strong>${esc(task.title)}</strong><p class="muted">${esc(task.detail)}</p></div>
      </article>`).join('')}</div>
    </section>`).join('');
    return `<div class="med-grid">${groups}</div>`;
  }
  function renderMedStations() {
    const stationCards = MED_STATIONS.map(station => `<article class="glass-card station-card">
      <h3>${esc(station.title)}</h3>
      <ul>${station.points.map(point => `<li>${esc(point)}</li>`).join('')}</ul>
      <div class="answer-strip"><span>Structure</span><span>Evidence</span><span>Reflection</span></div>
    </article>`).join('');
    return `<div class="med-grid two">
      <section class="glass-card med-section wide">
        <p class="eyebrow">How to answer</p><h3>Use this 5-part station method</h3>
        <div class="method-steps">
          <span><strong>1</strong> Clarify the question</span><span><strong>2</strong> Name the issue</span><span><strong>3</strong> Consider stakeholders</span><span><strong>4</strong> Give a balanced judgement</span><span><strong>5</strong> Reflect personally</span>
        </div>
      </section>
      ${stationCards}
    </div>`;
  }
  function renderMedEthics() {
    const pillars = [
      ['Autonomy', 'Respect informed patient choice, capacity and consent.'],
      ['Beneficence', 'Act for the patient’s benefit, using evidence and compassion.'],
      ['Non-maleficence', 'Avoid harm, recognise risk and work within competence.'],
      ['Justice', 'Be fair with resources, access, prioritisation and discrimination.']
    ];
    const traps = ['Do not jump straight to a dramatic answer.', 'Do not break confidentiality unless there is a clear safety/legal reason.', 'Do not pretend doctors act alone: escalate, document and seek senior help.', 'Do not ignore capacity, consent, safeguarding or the patient’s voice.'];
    return `<div class="med-grid two">
      <section class="glass-card med-section wide"><p class="eyebrow">Ethics framework</p><h3>Start with the four pillars, then add UK professional judgement</h3><div class="pillar-grid">${pillars.map(([name, text]) => `<div><strong>${esc(name)}</strong><p>${esc(text)}</p></div>`).join('')}</div></section>
      <section class="glass-card med-section"><h3>Scenario checklist</h3><ol><li>What is the dilemma?</li><li>Who is affected?</li><li>What information is missing?</li><li>Does the patient have capacity?</li><li>What are the safety/confidentiality limits?</li><li>What would you do next, and who would you involve?</li></ol></section>
      <section class="glass-card med-section"><h3>Common traps</h3><ul>${traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>
    </div>`;
  }
  function renderMedNHS() {
    const issues = [
      ['Workforce pressure', 'Balance staff wellbeing, patient safety, training and service capacity.'],
      ['Waiting lists', 'Think triage, prioritisation, prevention and communication with patients.'],
      ['Health inequalities', 'Discuss social determinants, language, access, deprivation and trust.'],
      ['AI and digital health', 'Benefits: speed and decision support. Risks: bias, privacy, accountability and over-reliance.'],
      ['Public health', 'Prevention, vaccination, screening, smoking, obesity and mental health.'],
      ['Ageing population/social care', 'Joined-up care, dignity, discharge delays and community support.']
    ];
    const links = MED_LINKS.map(([label, url]) => `<a class="resource-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('');
    return `<div class="med-grid two">
      <section class="glass-card med-section wide"><p class="eyebrow">NHS awareness</p><h3>Show balance: patient, staff and system</h3><p class="muted">For every topic, give both the human impact and the system trade-off. Avoid memorised speeches.</p><div class="issue-grid">${issues.map(([title, text]) => `<article><strong>${esc(title)}</strong><p>${esc(text)}</p></article>`).join('')}</div></section>
      <section class="glass-card med-section"><h3>Official anchors</h3><p class="muted">Use these to keep answers grounded in UK professionalism and values.</p><div class="link-list">${links}</div></section>
      <section class="glass-card med-section"><h3>One-line answer test</h3><p>Can you explain the issue in one sentence, then give a fair argument on both sides?</p></section>
    </div>`;
  }
  function renderMedStories() {
    const prompts = [
      ['Empathy', 'A time you noticed someone was distressed and adapted your communication.'],
      ['Teamwork', 'A time a group task worked because you listened or delegated.'],
      ['Conflict', 'A disagreement where you stayed calm and found a practical next step.'],
      ['Resilience', 'A setback, what you changed, and how you know it worked.'],
      ['Leadership', 'A time you took responsibility without dominating.'],
      ['Learning moment', 'Something you misunderstood about medicine before work experience.']
    ];
    return `<div class="med-grid two">
      <section class="glass-card med-section wide"><p class="eyebrow">Personal evidence bank</p><h3>Prepare stories, not scripts</h3><p class="muted">Write bullet points only. The goal is to sound reflective and flexible, not memorised.</p><div class="story-grid">${prompts.map(([title, text]) => `<article><strong>${esc(title)}</strong><p>${esc(text)}</p></article>`).join('')}</div></section>
      <section class="glass-card med-section"><h3>Story structure</h3><ol><li>Situation in one sentence.</li><li>Your action.</li><li>Impact on another person/team.</li><li>What it taught you about medicine.</li><li>What you would do better now.</li></ol></section>
      <section class="glass-card med-section"><h3>Your GP example angle</h3><p class="muted">Use your Newham GP shadowing carefully: patient dignity, reception pressure, multidisciplinary work, continuity of care and safety escalation.</p></section>
    </div>`;
  }
  function renderSuperTabs() {
    return `<div class="super-tabs">${Object.entries(SUPER_CURRICULAR).map(([id, data]) => `<button class="pill-tab ${state.superTab === id ? 'active' : ''}" data-action="super-subtab" data-super-tab="${id}">${data.icon} ${data.label}</button>`).join('')}</div>`;
  }
  function renderSupercurriculars() {
    const current = SUPER_CURRICULAR[state.superTab] || SUPER_CURRICULAR.books;
    const rows = current.items.map(([title, prompt]) => `<article class="resource-card">
      <div><strong>${esc(title)}</strong><p class="muted">Think: ${esc(prompt)}</p></div>
      <span>${esc(current.icon)}</span>
    </article>`).join('');
    return `<div class="med-grid">
      <section class="glass-card med-section wide">
        <p class="eyebrow">Medical supercurriculars</p><h3>Do less, reflect better</h3>
        <p class="muted">A good supercurricular is not just something you consumed. It should produce a sharper interview example, a better question, or a more mature view of medicine.</p>
        ${renderSuperTabs()}
        <div class="resource-grid">${rows}</div>
      </section>
      <section class="glass-card med-section wide">
        <p class="eyebrow">Reflection method</p><h3>The 3–2–1 rule</h3>
        <div class="method-steps"><span><strong>3</strong> things you learned</span><span><strong>2</strong> links to patient care or the NHS</span><span><strong>1</strong> interview sentence you can actually say</span></div>
      </section>
    </div>`;
  }

  function renderSettings() {
    const paletteKeys = [
      ['accent', 'Accent'], ['cyan', 'Glow cyan'], ['violet', 'Glow violet'], ['mint', 'Glow mint'],
      ['lightStart', 'Light background 1'], ['lightMiddle', 'Light background 2'], ['lightEnd', 'Light background 3'],
      ['darkStart', 'Dark background 1'], ['darkMiddle', 'Dark background 2'], ['darkEnd', 'Dark background 3'],
      ['Work', 'Work'], ['Gym', 'Gym'], ['German', 'German'], ['Piano', 'Piano'], ['Meal', 'Meal'], ['Rest', 'Rest']
    ];
    const colorControls = paletteKeys.map(([key, label]) => `<label class="color-control">
      <span class="color-swatch" style="background:${state.colors[key] || DEFAULT_COLORS[key]}"></span>
      <span><span>${label}</span><input data-field="color" data-color-key="${key}" value="${esc(state.colors[key] || DEFAULT_COLORS[key])}" placeholder="#347DFF" /></span>
    </label>`).join('');
    const presets = Object.keys(PRESETS).map(name => `<button class="soft-button" data-action="apply-preset" data-preset="${name}">${name}</button>`).join('');
    els.content.innerHTML = `<div class="view settings-grid">
      <section class="glass-card">
        <p class="eyebrow">Appearance</p><h2>Theme and glass</h2>
        <label><span>Mode</span><select data-field="theme"><option ${state.theme === 'system' ? 'selected' : ''}>system</option><option ${state.theme === 'light' ? 'selected' : ''}>light</option><option ${state.theme === 'dark' ? 'selected' : ''}>dark</option></select></label>
        <br>
        <label class="range-control"><span>UI transparency <strong class="range-value" id="uiTransparencyValue">${Math.round((state.ui?.transparency ?? 0.26) * 100)}%</strong></span><input type="range" min="0" max="0.92" step="0.01" data-field="ui-transparency" value="${esc(state.ui?.transparency ?? 0.26)}" /></label>
        <p class="muted">Higher transparency now affects the real panels, cards, navigation, task rows and clock — not just the background.</p>
        <div class="preset-row">
          <button class="soft-button" data-action="set-ui-transparency" data-value="0.10">Clearer</button>
          <button class="soft-button" data-action="set-ui-transparency" data-value="0.34">Balanced</button>
          <button class="soft-button" data-action="set-ui-transparency" data-value="0.70">Glassy</button>
          <button class="soft-button" data-action="set-ui-transparency" data-value="0.88">Ultra glass</button>
        </div>
        <br><p class="muted">Colours, notes and progress are saved locally on this browser.</p>
        <button class="danger-button full" data-action="reset-day">Reset selected day</button>
      </section>
      <section class="glass-card">
        <p class="eyebrow">Wallpaper</p><h2>4:3 background image</h2>
        <div class="wallpaper-preview" style="${state.wallpaper?.dataUrl ? `background-image:url('${state.wallpaper.dataUrl}')` : ''}"></div>
        <br>
        <div class="preset-row">
          <button class="primary-button" data-action="choose-wallpaper">Upload image</button>
          <button class="soft-button" data-action="reset-wallpaper">Remove image</button>
        </div>
        <input id="wallpaperFile" type="file" accept="image/*" data-field="wallpaper-file" hidden />
        <div class="range-grid">
          <label class="range-control"><span>Image strength</span><input type="range" min="0" max="0.75" step="0.01" data-field="wallpaper-opacity" value="${esc(state.wallpaper?.opacity ?? 0.28)}" /></label>
          <label class="range-control"><span>Image blur</span><input type="range" min="0" max="12" step="1" data-field="wallpaper-blur" value="${esc(state.wallpaper?.blur ?? 0)}" /></label>
          <label class="range-control"><span>Dark overlay</span><input type="range" min="0" max="0.65" step="0.01" data-field="wallpaper-overlay" value="${esc(state.wallpaper?.overlay ?? 0.18)}" /></label>
        </div>
      </section>
      <section class="glass-card">
        <p class="eyebrow">Video wallpaper</p><h2>Looping background video</h2>
        <div class="video-wallpaper-preview ${state.videoWallpaper?.enabled && state.videoWallpaper?.hasVideo ? 'is-on' : ''}">
          <span>${state.videoWallpaper?.hasVideo ? esc(state.videoWallpaper.name || 'Video selected') : 'No video selected'}</span>
          <small>${state.videoWallpaper?.enabled ? 'Playing on loop behind the app' : 'Off'}</small>
        </div>
        <br>
        <div class="preset-row">
          <button class="primary-button" data-action="choose-video-wallpaper">Upload video</button>
          <button class="soft-button" data-action="toggle-video-wallpaper">${state.videoWallpaper?.enabled ? 'Turn off' : 'Turn on'}</button>
          <button class="soft-button" data-action="reset-video-wallpaper">Remove</button>
        </div>
        <input id="videoWallpaperFile" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" data-field="video-wallpaper-file" hidden />
        <p class="muted">Best results: short muted MP4/MOV, under 85 MB. It loops silently so iPhone/Safari can autoplay it.</p>
        <div class="range-grid two">
          <label class="range-control"><span>Video strength</span><input type="range" min="0" max="0.65" step="0.01" data-field="video-wallpaper-opacity" value="${esc(state.videoWallpaper?.opacity ?? 0.28)}" /></label>
          <label class="range-control"><span>Video blur</span><input type="range" min="0" max="8" step="1" data-field="video-wallpaper-blur" value="${esc(state.videoWallpaper?.blur ?? 0)}" /></label>
        </div>
      </section>
      <section class="glass-card">
        <p class="eyebrow">Home Screen</p><h2>Installable app</h2>
        <p class="status-pill">${esc(pwaStatusText())}</p>
        <p class="muted">When hosted on HTTPS, this version can be added to your Home Screen and run in standalone app mode.</p>
        <div class="preset-row">
          <button class="primary-button" data-action="install-app">Install / instructions</button>
          <button class="soft-button" data-action="check-offline">Check offline</button>
        </div>
      </section>
      <section class="glass-card">
        <p class="eyebrow">Backup</p><h2>Export / import</h2>
        <p class="muted">Export a JSON backup of your progress, notes, tasks, reflections, theme and custom colours. Import it later to restore everything.</p>
        <div class="preset-row">
          <button class="primary-button" data-action="export-backup">Export backup</button>
          <button class="soft-button" data-action="import-backup">Import backup</button>
        </div>
        <input id="backupFile" type="file" accept="application/json,.json" data-field="backup-file" hidden />
      </section>
      <section class="glass-card">
        <p class="eyebrow">Presets</p><h2>Colour combinations</h2>
        <div class="preset-row">${presets}</div>
      </section>
      <section class="glass-card" style="grid-column:1/-1">
        <p class="eyebrow">Custom colours</p><h2>Enter any hex colour code</h2>
        <p class="muted">Use six-digit hex like <strong>#347DFF</strong>. Eight-digit alpha hex like <strong>#347DFFCC</strong> also works in modern browsers.</p>
        <div class="color-grid">${colorControls}</div>
        <button class="soft-button full" data-action="reset-colors">Reset colours</button>
      </section>
    </div>`;
  }

  function toggleBlock(id) {
    const completed = getCompleted();
    completed.has(id) ? completed.delete(id) : completed.add(id);
    setCompleted(completed);
    toast(completed.has(id) ? 'Marked complete' : 'Marked incomplete');
    render();
  }
  function selectDateFromKey(key) {
    const [y,m,d] = key.split('-').map(Number);
    state.selectedDate = new Date(y, m - 1, d);
  }
  function exportSummary() {
    const blocks = selectedBlocks();
    const completed = getCompleted();
    const extras = getExtraTasks();
    const extraDone = getExtraDone();
    const lines = [`Weekly Flow — ${formatDate(state.selectedDate)}`, `Progress: ${dayProgress(state.selectedDate).done}/${dayProgress(state.selectedDate).total} complete`, '', 'Schedule'];
    blocks.forEach(b => lines.push(`${completed.has(b.id) ? '✓' : '○'} ${b.start}${b.end ? '–' + b.end : ''} — ${b.title}`));
    if (extras.length) {
      lines.push('', 'Extra tasks');
      extras.forEach(t => lines.push(`${extraDone.has(t.id) ? '✓' : '○'} ${t.title}${t.dueTime ? ' at ' + t.dueTime : ''}`));
    }
    const reflection = getReflection();
    lines.push('', `Mood: ${reflection.mood}/5`, `Energy: ${reflection.energy}/5`, reflection.note ? `Note: ${reflection.note}` : '');
    return lines.join('\n').trim();
  }
  async function copySummary() {
    const text = exportSummary();
    try { await navigator.clipboard.writeText(text); toast('Summary copied'); }
    catch (_) { prompt('Copy your summary:', text); }
  }
  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => els.toast.classList.remove('show'), 1600);
  }
  function openFocus() {
    const block = nextBlock(state.selectedDate, true);
    const p = dayProgress(state.selectedDate);
    if (!block) {
      els.focusContent.innerHTML = `<div class="focus-hero"><div class="focus-icon">✓</div><h2>All done</h2><p class="muted">Every scheduled block for this day is complete.</p></div>`;
    } else {
      els.focusContent.innerHTML = `<div class="focus-hero" style="--cat-color:${cssVarForCategory(block.category)}">
        <div class="focus-icon" style="background:linear-gradient(135deg, var(--cat-color), var(--accent))">${iconForCategory(block.category)}</div>
        <p class="eyebrow">Focus next block</p>
        <h2>${esc(block.title)}</h2>
        <p class="muted">${esc(block.start)}${block.end ? '–' + esc(block.end) : ''} • ${esc(block.category)} • ${durationText(duration(block))}</p>
        <p>${esc(RULES[block.day] || '')}</p>
        <button class="primary-button full" data-action="toggle-block" data-block-id="${block.id}">Mark complete</button>
        <small>${p.percent}% complete for ${formatDate(state.selectedDate, 'short')}</small>
      </div>`;
    }
    if (typeof els.focusDialog.showModal === 'function') els.focusDialog.showModal();
    else els.focusDialog.setAttribute('open', '');
  }

  function handleClick(event) {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'tab') {
      state.tab = button.dataset.tab;
      storage.set('weeklyflow.web.tab', state.tab);
      if (history.replaceState) history.replaceState(null, '', `#${state.tab}`);
      render();
    } else if (action === 'select-date') {
      selectDateFromKey(button.dataset.date);
      render();
    } else if (action === 'select-date-tab') {
      selectDateFromKey(button.dataset.date);
      state.tab = 'today';
      storage.set('weeklyflow.web.tab', state.tab);
      if (history.replaceState) history.replaceState(null, '', '#today');
      render();
    } else if (action === 'go-today') {
      state.weekOffset = 0;
      state.selectedDate = new Date();
      render();
    } else if (action === 'prev-week' || action === 'next-week') {
      state.weekOffset += action === 'next-week' ? 1 : -1;
      state.selectedDate = addDays(state.selectedDate, action === 'next-week' ? 7 : -7);
      render();
    } else if (action === 'toggle-theme') {
      state.theme = state.theme === 'dark' ? 'light' : state.theme === 'light' ? 'system' : 'dark';
      render();
      toast(`Theme: ${state.theme}`);
    } else if (action === 'toggle-block') {
      toggleBlock(button.dataset.blockId);
    } else if (action === 'open-focus') {
      openFocus();
    } else if (action === 'close-focus') {
      els.focusDialog.close?.();
      els.focusDialog.removeAttribute('open');
    } else if (action === 'add-extra') {
      const title = document.getElementById('extraTitle')?.value || '';
      const category = document.getElementById('extraCategory')?.value || 'Work';
      const dueTime = document.getElementById('extraTime')?.value || '';
      if (!title.trim()) return toast('Enter a task title');
      const tasks = getExtraTasks();
      tasks.push({ id: globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function' ? globalThis.crypto.randomUUID() : String(Date.now()), title: title.trim(), category, dueTime });
      setExtraTasks(tasks);
      toast('Task added');
      render();
    } else if (action === 'toggle-extra') {
      const done = getExtraDone();
      done.has(button.dataset.taskId) ? done.delete(button.dataset.taskId) : done.add(button.dataset.taskId);
      setExtraDone(done);
      render();
    } else if (action === 'delete-extra') {
      setExtraTasks(getExtraTasks().filter(t => t.id !== button.dataset.taskId));
      const done = getExtraDone();
      done.delete(button.dataset.taskId);
      setExtraDone(done);
      render();
    } else if (action === 'set-rating') {
      const reflection = getReflection();
      reflection[button.dataset.kind] = Number(button.dataset.value);
      setReflection(reflection);
      render();
    } else if (action === 'copy-summary') {
      copySummary();
    } else if (action === 'apply-preset') {
      state.colors = { ...state.colors, ...PRESETS[button.dataset.preset] };
      render();
      toast(`${button.dataset.preset} applied`);
    } else if (action === 'reset-colors') {
      state.colors = { ...DEFAULT_COLORS };
      render();
      toast('Colours reset');
    } else if (action === 'set-ui-transparency') {
      state.ui = { ...(state.ui || {}), transparency: Number(button.dataset.value) };
      applyUISettings();
      renderSettings();
      toast('Transparency updated');
    } else if (action === 'med-subtab') {
      state.medTab = button.dataset.medTab || 'prep';
      storage.set('weeklyflow.web.medTab', state.medTab);
      renderMedInterview();
    } else if (action === 'super-subtab') {
      state.superTab = button.dataset.superTab || 'books';
      storage.set('weeklyflow.web.superTab', state.superTab);
      renderMedInterview();
    } else if (action === 'toggle-med-task') {
      const done = getMedChecklistDone();
      const id = button.dataset.taskId;
      done.has(id) ? done.delete(id) : done.add(id);
      setMedChecklistDone(done);
      renderMedInterview();
      toast(done.has(id) ? 'Interview task complete' : 'Interview task reopened');
    } else if (action === 'choose-wallpaper') {
      document.getElementById('wallpaperFile')?.click();
    } else if (action === 'reset-wallpaper') {
      state.wallpaper = { dataUrl: '', opacity: 0.28, blur: 0, overlay: 0.18 };
      applyWallpaper();
      renderSettings();
      toast('Wallpaper removed');
    } else if (action === 'choose-video-wallpaper') {
      document.getElementById('videoWallpaperFile')?.click();
    } else if (action === 'toggle-video-wallpaper') {
      state.videoWallpaper = { ...(state.videoWallpaper || {}), enabled: !state.videoWallpaper?.enabled };
      applyVideoWallpaper();
      renderSettings();
      toast(state.videoWallpaper.enabled ? 'Video wallpaper on' : 'Video wallpaper off');
    } else if (action === 'reset-video-wallpaper') {
      resetVideoWallpaper();
    } else if (action === 'export-backup') {
      exportBackup();
    } else if (action === 'import-backup') {
      document.getElementById('backupFile')?.click();
    } else if (action === 'install-app') {
      installApp();
    } else if (action === 'check-offline') {
      checkOfflineReadiness();
    } else if (action === 'reset-day') {
      ['completions', 'notes', 'extraTasks', 'extraDone', 'reflection'].forEach(s => storage.remove(`${storageBase()}.${s}`));
      render();
      toast('Day reset');
    } else if (action === 'reset-week') {
      WEEKDAYS.forEach((_, i) => {
        const d = addDays(startOfWeek(new Date()), i);
        ['completions', 'notes', 'extraTasks', 'extraDone', 'reflection'].forEach(s => storage.remove(`${storageBase(d)}.${s}`));
      });
      render();
      toast('Week reset');
    }
  }

  function handleInput(event) {
    const input = event.target;
    const field = input.dataset.field;
    if (!field) return;
    if (field === 'search') { state.search = input.value; renderToday(); }
    if (field === 'category') { state.category = input.value; renderToday(); }
    if (field === 'note') {
      const notes = getNotes();
      notes[input.dataset.blockId] = input.value;
      setNotes(notes);
    }
    if (field === 'reflection-note') {
      const reflection = getReflection();
      reflection.note = input.value;
      setReflection(reflection);
    }
    if (field === 'theme') {
      state.theme = input.value;
      render();
    }
    if (field === 'wallpaper-opacity' || field === 'wallpaper-blur' || field === 'wallpaper-overlay') {
      const key = field.replace('wallpaper-', '');
      state.wallpaper = { ...(state.wallpaper || {}), [key]: Number(input.value) };
      applyWallpaper();
    }
    if (field === 'video-wallpaper-opacity' || field === 'video-wallpaper-blur') {
      const key = field.replace('video-wallpaper-', '');
      state.videoWallpaper = { ...(state.videoWallpaper || {}), [key]: Number(input.value) };
      applyVideoWallpaper();
    }
    if (field === 'ui-transparency') {
      state.ui = { ...(state.ui || {}), transparency: Number(input.value) };
      const valueEl = document.getElementById('uiTransparencyValue');
      if (valueEl) valueEl.textContent = `${Math.round(Number(input.value) * 100)}%`;
      applyUISettings();
    }
    if (field === 'color') {
      const key = input.dataset.colorKey;
      const value = input.value.trim();
      if (isValidHex(value)) {
        state.colors[key] = normalizedHex(value);
        applyThemeAndColors();
        input.closest('.color-control')?.querySelector('.color-swatch')?.style.setProperty('background', state.colors[key]);
      }
    }
  }

  function handleChange(event) {
    const input = event.target;
    if (input.dataset.field === 'backup-file') {
      importBackupFile(input.files?.[0]);
      input.value = '';
    }
    if (input.dataset.field === 'wallpaper-file') {
      processWallpaperFile(input.files?.[0]);
      input.value = '';
    }
    if (input.dataset.field === 'video-wallpaper-file') {
      processVideoWallpaperFile(input.files?.[0]);
      input.value = '';
    }
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => null);
    });
  }

  function init() {
    const hashTab = location.hash.replace('#', '');
    if (['today', 'week', 'insights', 'plan', 'med', 'settings'].includes(hashTab)) {
      state.tab = hashTab;
      storage.set('weeklyflow.web.tab', state.tab);
    }
    applyThemeAndColors();
    applyWallpaper();
    loadVideoWallpaper().then(() => applyVideoWallpaper());
    applyUISettings();
    updateLiveClock();
    setInterval(updateLiveClock, 1000);
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      deferredInstallPrompt = event;
      toast('Install option ready');
    });
    window.addEventListener('appinstalled', () => toast('Installed'));
    registerServiceWorker();
    document.addEventListener('click', handleClick);
    document.addEventListener('input', handleInput);
    document.addEventListener('change', handleChange);
    render();
    setInterval(() => {
      if (state.tab === 'today' && isSameDay(state.selectedDate, new Date())) render();
    }, 60_000);
  }

  init();
})();
