// Horário: seg a sex 7h30–17h30. Sábado 7h30–11h só até 31/12/2026;
// a partir de 01/01/2027 não abre aos sábados (informado pelo cliente).
const SAT_LAST_DAY = '2026-12-31';
const DAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

function nowInMantena() {
  // Mantena/MG usa o horário de Brasília
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short',
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { date: `${get('year')}-${get('month')}-${get('day')}`, wd, min: (+get('hour')) * 60 + (+get('minute')) };
}

function addDays(iso, n) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function openingFor(iso, wd) {
  if (wd >= 1 && wd <= 5) return [450, 1050];
  if (wd === 6 && iso <= SAT_LAST_DAY) return [450, 660];
  return null;
}

const fmt = (m) => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`.replace('h00', 'h');

export function initHours() {
  const n = nowInMantena();
  const satActive = n.date <= SAT_LAST_DAY;

  const list = document.getElementById('hours');
  if (list) {
    list.innerHTML = '<li><span>Segunda a sexta</span><b>7h30 às 17h30</b></li>'
      + (satActive ? '<li><span>Sábado (até 31/12)</span><b>7h30 às 11h</b></li><li><span>Domingo</span><b>Fechado</b></li>'
        : '<li><span>Sábado e domingo</span><b>Fechado</b></li>');
  }

  const today = openingFor(n.date, n.wd);
  let text; let open = false;
  if (today && n.min >= today[0] && n.min < today[1]) {
    open = true;
    text = `Aberto agora, fecha às ${fmt(today[1])}`;
  } else {
    for (let i = 0; i < 8; i++) {
      const iso = addDays(n.date, i);
      const wd = (n.wd + i) % 7;
      const o = openingFor(iso, wd);
      if (!o) continue;
      if (i === 0 && n.min >= o[0]) continue;
      const when = i === 0 ? 'hoje' : i === 1 ? 'amanhã' : DAYS[wd];
      text = `Fechado agora, abre ${when} às ${fmt(o[0])}`;
      break;
    }
  }
  document.querySelectorAll('[data-status]').forEach((el) => {
    el.classList.toggle('is-open', open);
    el.innerHTML = `<span class="status-dot"></span>${text}`;
  });
}
