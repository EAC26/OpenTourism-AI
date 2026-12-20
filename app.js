'use strict';

// Columns follow the same order as the language menu.
const strings = {
  eyebrow: ['Simulador de viagens', 'Simulador de viajes', 'Trip planner'],
  title: ['Nova cotação', 'Nueva cotización', 'New quote'],
  reset: ['Restaurar exemplo', 'Restaurar ejemplo', 'Reset example'],
  details: ['Dados do passeio', 'Datos del tour', 'Tour details'],
  match: [
    'Sugerir passeio pela mensagem',
    'Sugerir tour por mensaje',
    'Suggest a tour from an inquiry',
  ],
  explain: [
    'Cole só o pedido, sem dados pessoais. A sugestão não altera valores.',
    'Pega solo la solicitud, sin datos personales. La sugerencia no cambia los precios.',
    'Paste the request without personal data. Suggestions do not change prices.',
  ],
  suggest: ['Analisar', 'Analizar', 'Analyze'],
  apply: ['Usar nome', 'Usar nombre', 'Use name'],
  unknown: [
    'Sem sugestão clara. Digite o nome do passeio.',
    'Sin sugerencia clara. Escribe el nombre del tour.',
    'No clear match. Enter the tour name manually.',
  ],
  sail: ['Catamarã em Isla Mujeres', 'Catamarán en Isla Mujeres', 'Isla Mujeres catamaran'],
  cave: ['Passeio pelos cenotes', 'Tour de cenotes', 'Cenote tour'],
  ruins: ['Sítio arqueológico maia', 'Zona arqueológica maya', 'Maya archaeological site'],
  ride: ['Traslado do aeroporto', 'Traslado del aeropuerto', 'Airport transfer'],
  service: ['Passeio ou serviço', 'Tour o servicio', 'Tour or service'],
  people: ['Pessoas', 'Personas', 'Guests'],
  price: ['USD por pessoa', 'USD por persona', 'USD per guest'],
  fee: ['Taxas por pessoa (USD)', 'Cargos por persona (USD)', 'Fees per guest (USD)'],
  discount: ['Desconto no passeio (%)', 'Descuento en el tour (%)', 'Tour discount (%)'],
  currency: ['Moeda de referência', 'Moneda de referencia', 'Reference currency'],
  rates: [
    'Valores de exemplo. Confira a tarifa e informe o câmbio manualmente.',
    'Valores de ejemplo. Verifica la tarifa e ingresa el tipo de cambio manualmente.',
    'Sample prices. Verify the price and enter your own exchange rate.',
  ],
  internal: ['Uso interno', 'Uso interno', 'Internal only'],
  cost: ['Custo total do grupo (USD)', 'Costo total del grupo (USD)', 'Total group cost (USD)'],
  commission: ['Comissão (%)', 'Comisión (%)', 'Commission (%)'],
  payout: ['Comissão estimada', 'Comisión estimada', 'Estimated commission'],
  balance: [
    'Saldo após custos e comissão',
    'Saldo tras costos y comisión',
    'After costs and commission',
  ],
  basis: [
    'Inclua todas as despesas no custo, exceto a comissão. Ela incide sobre o total com taxas.',
    'Incluye todos los gastos excepto la comisión. Se calcula sobre el total con cargos.',
    'Include all expenses except commission in group cost. Commission applies to the total including fees.',
  ],
  preview: ['Prévia do cliente', 'Vista del cliente', 'Customer preview'],
  base: ['Passeio', 'Tour', 'Tour'],
  saved: ['Desconto', 'Descuento', 'Discount'],
  fees: ['Taxas', 'Cargos', 'Fees'],
  total: ['Total do grupo', 'Total del grupo', 'Group total'],
  terms: [
    'Estimativa sujeita à disponibilidade e à confirmação da tarifa. Reserva ainda não efetuada.',
    'Cotización sujeta a disponibilidad y confirmación de tarifa. Reserva aún sin confirmar.',
    'Estimate subject to availability and rate confirmation. No booking has been made.',
  ],
  copy: ['Copiar cotação', 'Copiar cotización', 'Copy quote'],
  copied: ['Cotação copiada.', 'Cotización copiada.', 'Quote copied.'],
  manual: [
    'Selecione e copie o texto abaixo.',
    'Selecciona y copia el texto.',
    'Select and copy the text below.',
  ],
  privacy: [
    'Cálculo local · Custos e comissão ficam fora da mensagem.',
    'Cálculo local · El mensaje omite costos y comisión.',
    'Calculated locally · Costs and commission stay out of the message.',
  ],
  invalid: [
    'Revise os campos. Use 1 a 999 pessoas, valores positivos ou zero, percentuais de 0 a 100 e câmbio maior que zero. Total mínimo de USD 0,01.',
    'Revisa los datos. Usa de 1 a 999 personas, importes no negativos, porcentajes de 0 a 100 y tipo de cambio positivo. Total mínimo de USD 0.01.',
    'Check the fields. Use 1–999 guests, nonnegative amounts, percentages from 0 to 100 and a positive rate. Minimum total USD 0.01.',
  ],
};
const el = (id) => document.getElementById(id);
const t = (key) => strings[key][el('lang').selectedIndex];
const amounts = ['base', 'savings', 'fees', 'total', 'converted', 'payout', 'balance'];
let suggested = null;
let currentMessage = '';
let autoName = 'sail';

function render() {
  currentMessage = '';
  el('copy').disabled = true;
  el('feedback').textContent = '';
  el('fallback').hidden = true;
  el('fallback').value = '';
  const name = el('service').value.trim();
  const currency = el('currency').value;
  const lang = el('lang').value;
  const value = (id) => el(id).value;
  const usd = (n) => TourQuote.format(n, lang, 'USD');
  el('rateText').textContent = '1 USD → ' + currency;
  el('tour').textContent = name;
  el('party').textContent = t('people') + ' · ' + value('people');
  el('balance').classList.remove('negative');
  let q;
  try {
    if (!name) throw new RangeError();
    q = TourQuote.calculate(
      Object.fromEntries(
        ['price', 'people', 'fee', 'discount', 'commission', 'cost', 'rate'].map((k) => [
          k,
          value(k),
        ]),
      ),
    );
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    el('error').hidden = false;
    amounts.forEach((k) => {
      el(k).textContent = '—';
    });
    return;
  }
  el('error').hidden = true;
  for (const key of amounts) el(key).textContent = usd(key === 'savings' ? -q[key] : q[key]);
  el('balance').classList.toggle('negative', q.balance < 0n);
  el('converted').textContent =
    currency === 'USD' ? '' : '≈ ' + TourQuote.format(q.converted, lang, currency);
  // Explicit allowlist. Never serialize the form or copy the whole page.
  currentMessage = [
    name,
    el('party').textContent,
    '',
    t('base') + ' · ' + usd(q.base),
    t('saved') + ' · ' + usd(-q.savings),
    t('fees') + ' · ' + usd(q.fees),
    t('total') + ' · ' + usd(q.total),
    el('converted').textContent,
    '',
    t('terms'),
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
  el('copy').disabled = false;
}

function clearSuggestion() {
  suggested = null;
  el('suggestion').textContent = '';
  el('apply').hidden = true;
}

function translate() {
  document.documentElement.lang = el('lang').value;
  document.querySelectorAll('[data-t]').forEach((node) => {
    node.textContent = t(node.dataset.t);
  });
  document
    .querySelectorAll('[data-label]')
    .forEach((node) => node.setAttribute('aria-label', t(node.dataset.label)));
  if (autoName) el('service').value = t(autoName);
  clearSuggestion();
  render();
}

el('lang').onchange = translate;
el('currency').onchange = () => {
  el('rate').disabled = el('currency').value === 'USD';
  el('rate').value = el('rate').disabled ? '1' : '';
  render();
};
el('service').oninput = () => {
  autoName = null;
};
document
  .querySelectorAll('.fields input')
  .forEach((node) => node.addEventListener('input', render));
el('request').oninput = clearSuggestion;
el('detect').onclick = () => {
  suggested = Inquiry.classify(el('request').value);
  el('suggestion').textContent = t(suggested || 'unknown');
  el('apply').hidden = !suggested;
};
el('apply').onclick = () => {
  if (!suggested) return;
  autoName = suggested;
  el('service').value = t(autoName);
  clearSuggestion();
  render();
};
el('copy').onclick = async () => {
  const message = currentMessage;
  if (!message) return;
  try {
    await navigator.clipboard.writeText(message);
    if (currentMessage === message) el('feedback').textContent = t('copied');
  } catch {
    if (currentMessage !== message) return;
    el('feedback').textContent = t('manual');
    const area = el('fallback');
    area.value = message;
    area.hidden = false;
    area.select();
  }
};
el('reset').onclick = () => {
  document.querySelectorAll('input').forEach((node) => {
    node.value = node.defaultValue;
  });
  el('currency').value = 'BRL';
  el('rate').disabled = false;
  autoName = 'sail';
  translate();
};
translate();
