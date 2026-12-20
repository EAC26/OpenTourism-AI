'use strict';

// Columns follow the same order as the language menu.
const strings = {
  limitLabel: [
    'Desconto autorizado até (%)',
    'Descuento autorizado hasta (%)',
    'Authorized discount cap (%)',
  ],
  limitHelp: [
    'Opcional. Deixe em branco para manter o cálculo manual. Use 0 para proibir descontos. A simulação usa a comissão informada.',
    'Opcional. Deja en blanco para calcular manualmente. Usa 0 para impedir descuentos. La simulación usa la comisión capturada.',
    'Optional. Leave blank for manual pricing. Enter 0 to prevent discounts. Simulation assumes the entered commission rate.',
  ],
  simulate: ['Simular desconto máximo', 'Simular descuento máximo', 'Preview maximum discount'],
  useOffer: ['Aplicar à cotação', 'Aplicar a la cotización', 'Apply to quote'],
  overCap: [
    'Desconto acima do limite informado. Reduza o desconto.',
    'El descuento supera el límite indicado. Reduce el descuento.',
    'Discount exceeds the entered cap. Reduce the discount.',
  ],
  needCap: [
    'Informe o limite autorizado de 0 a 100%.',
    'Indica el límite autorizado del 0 al 100%.',
    'Enter the authorized cap from 0 to 100%.',
  ],
  unviable: [
    'Nenhum desconto atende à margem. Revise o custo, a comissão e a tarifa.',
    'Ningún descuento cumple con el margen. Revisa el costo, la comisión y la tarifa.',
    'No discount meets the target. Review cost, commission and price.',
  ],
  feesOnly: [
    'Apenas taxas. Não há base para desconto.',
    'Solo hay cargos sin descuento.',
    'Fees only. There is no discountable base.',
  ],
  maximum: ['Desconto máximo', 'Descuento máximo', 'Maximum discount'],
  offerTotal: [
    'Cliente paga pelo passeio',
    'Cliente paga por el tour',
    'Customer pays for this tour',
  ],
  checkTour: [
    'Revise os valores deste passeio.',
    'Revisa los importes de este tour.',
    'Review the amounts for this tour.',
  ],
  demo: [
    'Modo de exemplo. Para usar suas tarifas sem a marca de simulação, toque em Começar do zero.',
    'Modo de ejemplo. Para usar tus tarifas sin la marca de simulación, pulsa Empezar de cero.',
    'Sample mode. Select Start fresh to enter your rates without the sample label.',
  ],
  fresh: ['Começar do zero', 'Empezar de cero', 'Start fresh'],
  sample: [
    'Simulação · Valores fictícios',
    'Simulación · Valores ficticios',
    'Sample · Illustrative prices',
  ],
  add: ['+ Adicionar passeio', '+ Agregar tour', '+ Add a tour'],
  date: ['Data do serviço (opcional)', 'Fecha del servicio (opcional)', 'Service date (optional)'],
  adults: ['Adultos', 'Adultos', 'Adults'],
  children: ['Crianças', 'Menores', 'Children'],
  unit: ['Preço USD', 'Precio USD', 'Price USD'],
  unitFee: ['Taxa USD', 'Cargo USD', 'Fee USD'],
  adultprice: ['Preço por adulto em USD', 'Precio por adulto en USD', 'Price per adult in USD'],
  adultfee: ['Taxa por adulto em USD', 'Cargo por adulto en USD', 'Fee per adult in USD'],
  childprice: ['Preço por criança em USD', 'Precio por menor en USD', 'Price per child in USD'],
  childfee: ['Taxa por criança em USD', 'Cargo por menor en USD', 'Fee per child in USD'],
  feeNote: [
    'Preços e taxas por pessoa. O desconto se aplica somente ao preço do passeio.',
    'Precios y cargos por persona. El descuento solo aplica al precio del tour.',
    'Prices and fees are per guest. Only tour prices receive the discount.',
  ],
  conversion: ['Câmbio', 'Tipo de cambio', 'Exchange rate'],
  remove: ['Remover', 'Quitar', 'Remove'],
  net: ['Saldo do passeio', 'Saldo del tour', 'Tour balance'],
  confirm: [
    'Descartar as alterações desta cotação?',
    '¿Descartar los cambios de esta cotización?',
    'Discard changes to this quote?',
  ],
  confirmLine: ['Remover este passeio?', '¿Quitar este tour?', 'Remove this tour?'],
  print: ['Imprimir ou salvar PDF', 'Imprimir o guardar PDF', 'Print or save PDF'],
  jump: ['Ver proposta ↓', 'Ver propuesta ↓', 'View quote ↓'],
  review: ['Revisar campo', 'Revisar campo', 'Check field'],
  countHint: [
    'Use de 1 a 999 pessoas no total.',
    'Indica de 1 a 999 personas en total.',
    'Enter 1 to 999 guests in total.',
  ],
  moneyHint: [
    'Use um valor de 0 a 99999999,99. O total deve ser positivo.',
    'Usa un importe entre 0 y 99999999.99. El total debe ser positivo.',
    'Use 0 to 99999999.99. The total must be positive.',
  ],
  percentHint: [
    'De 0 a 100, com até 2 casas decimais.',
    'De 0 a 100, con hasta 2 decimales.',
    'Use 0 to 100 with up to two decimals.',
  ],
  rateHint: [
    'Informe um câmbio positivo com até 4 casas decimais.',
    'Ingresa un tipo de cambio positivo con hasta 4 decimales.',
    'Enter a positive exchange rate with up to four decimals.',
  ],
  missing: ['Informe o nome do passeio.', 'Escribe el nombre del tour.', 'Enter the service name.'],
  eyebrow: ['Simulador de viagens', 'Simulador de viajes', 'Trip planner'],
  title: ['Nova cotação', 'Nueva cotización', 'New quote'],
  reset: ['Restaurar exemplo', 'Restaurar ejemplo', 'Reset example'],
  details: ['Passeio', 'Tour', 'Tour'],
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
  boat: ['Passeio de barco', 'Paseo en barco', 'Boat tour'],
  transfer: ['Traslado', 'Traslado', 'Transfer'],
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
    'Confira a tarifa e informe o câmbio manualmente.',
    'Verifica la tarifa e ingresa el tipo de cambio manualmente.',
    'Verify the price and enter your own exchange rate.',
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
  base: ['Subtotal', 'Subtotal', 'Subtotal'],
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
};
const el = (id) => document.getElementById(id);
const t = (key) => strings[key][el('lang').selectedIndex];
const amounts = ['base', 'savings', 'fees', 'total', 'converted', 'payout', 'balance'];
const cards = () => [...el('services').children];
const input = (card, key) => card.querySelector('[data-key="' + key + '"]');
const value = (card, key) => input(card, key).value.trim();
const locale = () => el('lang').value;
const usd = (n) => TourQuote.format(n, locale(), 'USD');
let demo = true,
  dirty = false,
  currentMessage = '',
  serial = 0;
function element(parent, tag, text, cls = '') {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  parent.append(node);
  return node;
}
function translateNodes(parent) {
  parent.querySelectorAll('[data-t]').forEach((n) => (n.textContent = t(n.dataset.t)));
  parent
    .querySelectorAll('[data-label]')
    .forEach((n) => n.setAttribute('aria-label', t(n.dataset.label)));
}
function clearSuggestion(card) {
  delete card.dataset.suggestion;
  input(card, 'suggestion').textContent = '';
  input(card, 'apply').hidden = true;
}
function clearScenario(card) {
  input(card, 'scenario').replaceChildren();
  const use = input(card, 'useOffer');
  use.hidden = true;
  use.onclick = null;
}
function simulateTour(card) {
  clearScenario(card);
  const area = input(card, 'scenario');
  const item = fields(card, cards().indexOf(card));
  let result;
  try {
    result = TourQuote.simulate(item);
  } catch (e) {
    if (!(e instanceof RangeError)) throw e;
    area.textContent = t(e.field === 'cap' ? 'needCap' : 'checkTour');
    input(card, e.field).focus();
    return;
  }
  if (result.status !== 'ok') {
    area.textContent = t(result.status);
    return;
  }
  const rate = Number(result.bps) / 100;
  const display = rate.toLocaleString(locale(), { maximumFractionDigits: 2 });
  for (const [key, amount] of [
    ['maximum', display + '%'],
    ['offerTotal', usd(result.total)],
    ['saved', usd(result.savings)],
    ['net', usd(result.balance)],
  ]) {
    const row = element(area, 'div', '', 'line');
    element(row, 'span', t(key));
    element(row, 'b', amount);
  }
  const use = input(card, 'useOffer');
  use.hidden =
    Number(item.discount.replace(',', '.')) === rate &&
    /^\d{1,9}([.,]\d{1,2})?$/.test(item.discount);
  use.onclick = () => {
    const field = input(card, 'discount');
    field.value = display;
    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.focus();
  };
}
function addService(sample = false) {
  const card = el('serviceTemplate').content.firstElementChild.cloneNode(true);
  const suffix = serial++ ? '-' + serial : '';
  card.querySelectorAll('[data-key]').forEach((n) => (n.id = n.dataset.key + suffix));
  translateNodes(card);
  if (sample) {
    card.dataset.auto = 'sail';
    for (const [key, val] of Object.entries({
      service: t('sail'),
      people: 3,
      price: 80,
      fee: 5,
      discount: 10,
      cost: 150,
      commission: 8,
    }))
      input(card, key).value = val;
  }
  input(card, 'simulate').onclick = () => simulateTour(card);
  input(card, 'service').oninput = () => delete card.dataset.auto;
  input(card, 'request').oninput = () => clearSuggestion(card);
  input(card, 'detect').onclick = () => {
    const request = value(card, 'request');
    let match = Inquiry.classify(request);
    if (match === 'sail' && !/isla\s+mujeres/i.test(request)) match = 'boat';
    if (match === 'ride' && !/airport|aeroporto|aeropuerto/i.test(request)) match = 'transfer';
    card.dataset.suggestion = match || '';
    input(card, 'suggestion').textContent = t(match || 'unknown');
    input(card, 'apply').hidden = !match;
  };
  input(card, 'apply').onclick = () => {
    if (!card.dataset.suggestion) return;
    card.dataset.auto = card.dataset.suggestion;
    input(card, 'service').value = t(card.dataset.auto);
    clearSuggestion(card);
    dirty = true;
    render();
  };
  card.querySelector('.remove').onclick = () => {
    if (cards().length > 1 && confirm(t('confirmLine'))) {
      card.remove();
      dirty = true;
      render();
    }
  };
  el('services').append(card);
  return card;
}
function fields(card, index) {
  card.querySelector('.number').textContent = index + 1;
  card.querySelector('.remove').hidden = cards().length === 1;
  const item = Object.fromEntries(
    [...card.querySelectorAll('input[data-key]')]
      .filter((n) => n.dataset.key !== 'request')
      .map((n) => [n.dataset.key, n.value.trim()]),
  );
  for (const [qty, keys] of [
    ['people', ['price', 'fee']],
    ['children', ['childPrice', 'childFee']],
  ]) {
    for (const key of keys) input(card, key).disabled = item[qty] === '0';
  }
  return item;
}
function showProblem(error) {
  const { index } = error;
  const field = error.field === 'overCap' ? 'discount' : error.field;
  const target = field === 'rate' ? el('rate') : input(cards()[index], field);
  target.setAttribute('aria-invalid', 'true');
  const hint =
    field === 'service'
      ? 'missing'
      : field === 'rate'
        ? 'rateHint'
        : ['people', 'children'].includes(field)
          ? 'countHint'
          : ['discount', 'commission', 'floor', 'cap'].includes(field)
            ? 'percentHint'
            : 'moneyHint';
  const name =
    target.getAttribute('aria-label') || target.closest('label').querySelector('span').textContent;
  const prefix = field === 'rate' ? '' : t('details') + ' ' + (index + 1) + ' · ';
  el('error').textContent =
    t('review') + ' → ' + prefix + name + '. ' + t(error.field === 'overCap' ? 'overCap' : hint);
  el('error').hidden = false;
  el('error').onclick = () => {
    target.focus();
    target.scrollIntoView({ block: 'center' });
  };
  el('status').textContent = el('error').textContent;
}
function servicePreview(item, line, i) {
  const block = element(el('itinerary'), 'section', '', 'item');
  const title = element(block, 'h2', item.service);
  if (!i) title.id = 'tour';
  const parts = [];
  if (item.date)
    parts.push(
      new Date(item.date + 'T12:00:00').toLocaleDateString(locale(), {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    );
  if (item.people !== '0') parts.push(t('adults') + ' · ' + item.people);
  if (item.children !== '0') parts.push(t('children') + ' · ' + item.children);
  const party = element(block, 'p', parts.join('  /  '), 'note');
  const row = element(block, 'div', '', 'line');
  element(row, 'span', t('details') + ' ' + (i + 1));
  element(row, 'b', usd(line.total));
  return [item.service, party.textContent, t('details') + ' ' + (i + 1) + ' · ' + usd(line.total)];
}
function render() {
  resetResult();
  document.querySelector('[data-t=terms]').textContent = '';
  currentMessage = '';
  document.body.classList.add('invalid');
  el('copy').disabled = el('print').disabled = true;
  el('feedback').textContent = '';
  el('fallback').hidden = true;
  el('fallback').value = '';
  el('error').hidden = true;
  el('status').textContent = '';
  el('itinerary').replaceChildren();
  el('demo').hidden = el('mark').hidden = !demo;
  el('rateText').textContent = '1 USD → ' + el('currency').value;
  el('add').disabled = cards().length >= 20;
  document.querySelectorAll('[aria-invalid]').forEach((n) => n.removeAttribute('aria-invalid'));
  document.querySelectorAll('.negative').forEach((n) => n.classList.remove('negative'));
  cards().forEach(clearScenario);
  amounts.forEach((key) => (el(key).textContent = '—'));
  cards().forEach((card) => (input(card, 'net').textContent = '—'));
  cards().forEach((card) => (input(card, 'gap').textContent = ''));
  const items = cards().map(fields);
  const missing = items.findIndex((item) => !item.service);
  if (missing !== -1) {
    showProblem({ index: missing, field: 'service' });
    return;
  }
  let q;
  try {
    q = TourQuote.itinerary(items, el('rate').value);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    showProblem(error);
    return;
  }
  const message = demo ? [t('sample'), ''] : [];
  items.forEach((item, i) => {
    const net = input(cards()[i], 'net');
    const gap = input(cards()[i], 'gap');
    const line = q.lines[i];
    const missingNet = TourQuote.shortfall(line, item.floor);
    const percent = Number((line.balance * 10000n) / line.total) / 100;
    gap.textContent =
      t('margin') +
      ' · ' +
      percent.toLocaleString(locale(), { maximumFractionDigits: 2 }) +
      '% · ' +
      (missingNet ? t('gap') + ' ' + usd(missingNet) : t('within'));
    gap.classList.toggle('negative', missingNet > 0n);
    net.textContent = usd(q.lines[i].balance);
    net.classList.toggle('negative', q.lines[i].balance < 0n);
    message.push(...servicePreview(item, q.lines[i], i), '');
  });
  for (const key of amounts) el(key).textContent = usd(key === 'savings' ? -q[key] : q[key]);
  el('balance').classList.toggle('negative', q.balance < 0n);
  const currency = el('currency').value;
  el('converted').textContent =
    currency === 'USD' ? '' : '≈ ' + TourQuote.format(q.converted, locale(), currency);
  // Use only explicitly selected public text. Never copy the whole form.
  message.push(
    t('base') + ' · ' + usd(q.base),
    t('saved') + ' · ' + usd(-q.savings),
    t('fees') + ' · ' + usd(q.fees),
    t('total') + ' · ' + usd(q.total),
  );
  if (currency !== 'USD') message.push(el('converted').textContent);
  const terms = customerTerms();
  document.querySelector('[data-t=terms]').textContent = terms;
  message.push('', terms);
  currentMessage = message.join('\n');
  document.body.classList.remove('invalid');
  el('copy').disabled = el('print').disabled = false;
  salePreview();
}
function translate() {
  document.documentElement.lang = locale();
  translateNodes(document);
  for (const card of cards()) {
    if (card.dataset.auto) input(card, 'service').value = t(card.dataset.auto);
    clearSuggestion(card);
  }
  render();
}
function start(example) {
  if (dirty && !confirm(t('confirm'))) return;
  resetSale();
  demo = example;
  dirty = false;
  serial = 0;
  el('services').replaceChildren();
  addService(example);
  el('currency').value = example ? 'BRL' : 'USD';
  el('rate').disabled = !example;
  el('rate').value = example ? '5.25' : '1';
  translate();
}
el('fresh').onclick = () => start(false);
el('reset').onclick = () => start(true);
el('add').onclick = () => {
  if (cards().length >= 20) return;
  const card = addService();
  dirty = true;
  render();
  input(card, 'service').focus();
};
el('lang').onchange = translate;
el('currency').onchange = () => {
  el('rate').disabled = el('currency').value === 'USD';
  el('rate').value = el('rate').disabled ? '1' : '';
  dirty = true;
  render();
};
el('services').addEventListener('input', (e) => {
  if (e.target.dataset.key !== 'request') {
    dirty = true;
    render();
  }
});
el('rate').oninput = () => {
  dirty = true;
  render();
};
el('print').onclick = () => {
  clearSlip();
  if (currentMessage) window.print();
};
el('copy').onclick = async () => {
  const text = currentMessage;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    if (text === currentMessage) el('feedback').textContent = t('copied');
  } catch {
    if (text !== currentMessage) return;
    el('feedback').textContent = t('manual');
    el('fallback').value = text;
    el('fallback').hidden = false;
    el('fallback').select();
  }
};
