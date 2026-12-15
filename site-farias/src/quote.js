import { waLink } from './contact.js';

const $ = (id) => document.getElementById(id);

export function initQuote() {
  const form = $('quoteForm');
  if (!form) return;
  const preview = $('qPreview');
  const groups = form.querySelectorAll('.chips');

  groups.forEach((g) => {
    g.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      const on = chip.getAttribute('aria-pressed') !== 'true';
      if (g.hasAttribute('data-single')) g.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', String(on));
      if (g.dataset.name === 'servico') setErr('servico', '');
      render();
    });
    g.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
  });

  const picked = (name) => [...form.querySelectorAll(`.chips[data-name="${name}"] .chip[aria-pressed="true"]`)].map((c) => c.textContent.trim());

  // Só dígitos no ano; milhar com ponto na quilometragem
  $('qAno').addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); });
  $('qKm').addEventListener('input', (e) => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 7);
    e.target.value = d ? Number(d).toLocaleString('pt-BR') : '';
  });

  function data() {
    return {
      nome: $('qNome').value.trim(),
      modelo: $('qModelo').value.trim(),
      ano: $('qAno').value.trim(),
      km: $('qKm').value.trim(),
      obs: $('qObs').value.trim(),
      tipo: picked('tipo')[0] || '',
      servicos: picked('servico'),
    };
  }

  function message(d) {
    const veic = [d.modelo || '(modelo não informado)', d.ano, d.tipo && `(${d.tipo})`].filter(Boolean).join(' ');
    const lines = [
      'Olá! Vim pelo site da Auto Elétrica Farias e quero um orçamento.',
      '',
      `Nome: ${d.nome || '(não informado)'}`,
      `Veículo: ${veic}`,
    ];
    if (d.km) lines.push(`Quilometragem: ${d.km} km`);
    lines.push(`Serviço: ${d.servicos.length ? d.servicos.join(', ') : '(não informado)'}`);
    if (d.obs) lines.push(`O que está acontecendo: ${d.obs}`);
    return lines.join('\n');
  }

  function render() { preview.textContent = message(data()); }

  function setErr(key, msg) {
    const el = form.querySelector(`.err[data-for="${key}"]`);
    if (el) el.textContent = msg;
    const input = $(key);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate(d) {
    let first = null;
    const check = (key, ok, msg) => { setErr(key, ok ? '' : msg); if (!ok && !first) first = key; };
    check('qNome', d.nome.length >= 2, 'Escreva seu nome para a Farias saber com quem está falando.');
    check('qModelo', d.modelo.length >= 2, 'Escreva a marca e o modelo do veículo.');
    const y = Number(d.ano);
    const maxY = new Date().getFullYear() + 1;
    check('qAno', !d.ano || (d.ano.length === 4 && y >= 1950 && y <= maxY), `Use um ano entre 1950 e ${maxY}.`);
    check('servico', d.servicos.length > 0, 'Escolha pelo menos um serviço, ou "Não sei, quero uma avaliação".');
    return first;
  }

  form.addEventListener('input', render);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = data();
    const first = validate(d);
    if (first) {
      const el = $(first) || form.querySelector('.chips[data-name="servico"] .chip');
      el.focus({ preventScroll: false });
      return;
    }
    const url = waLink(message(d));
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  });

  render();
}
