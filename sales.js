'use strict';
Object.assign(strings, {
  seller: [
    'Código do vendedor (opcional)',
    'Código de vendedor (opcional)',
    'Seller code (optional)',
  ],
  badSeller: [
    'Use letras A–Z, números, - ou _.',
    'Usa letras A–Z, números, - o _.',
    'Use A–Z, digits, - or _.',
  ],
  floor: ['Margem mínima (%)', 'Margen mínimo (%)', 'Minimum margin (%)'],
  margin: ['Margem', 'Margen', 'Margin'],
  gap: [
    'Falta no saldo para atingir a meta',
    'Falta en el saldo para alcanzar la meta',
    'Net shortfall to target',
  ],
  within: ['Meta atingida', 'Meta alcanzada', 'Target met'],
  reviewMargin: ['Margem abaixo da meta', 'Margen por debajo de la meta', 'Below margin target'],
  override: [
    'Há passeio abaixo da margem mínima. Salvar mesmo assim?',
    'Hay un tour por debajo del margen mínimo. ¿Guardar de todos modos?',
    'A tour is below its margin target. Save anyway?',
  ],
  bySeller: ['Desempenho por vendedor', 'Desempeño por vendedor', 'Seller performance'],
  ratio: [
    'Confirmadas ÷ (enviadas + confirmadas) de toda a carteira. Comissões estimadas conforme o pagamento do cliente. Nenhum repasse automático.',
    'Confirmadas ÷ (enviadas + confirmadas) de toda la cartera. Comisiones estimadas según el pago del cliente. Sin transferencias automáticas.',
    'Confirmed ÷ (sent + confirmed) across all records. Estimated commissions by customer payment status. No automatic payouts.',
  ],
  noSeller: ['Sem código', 'Sin código', 'Unassigned'],
  settled: ['Comissão · quitadas', 'Comisión · liquidadas', 'Commission · fully collected'],
  pending: ['Comissão · em aberto', 'Comisión · por cobrar', 'Commission · not fully collected'],
  scheduleNext: ['Agendar retorno', 'Programar seguimiento', 'Schedule follow-up'],
  confirmedSummary: [
    'Resumo dos valores. Consulte o voucher para conferir a referência e os horários.',
    'Resumen de importes. Consulta el voucher para verificar el folio y los horarios.',
    'Price summary. Check the voucher for supplier references and times.',
  ],
  cancelledSummary: [
    'Orçamento cancelado. Consulte a agência para uma nova cotação.',
    'Cotización cancelada. Consulta a la agencia para una nueva propuesta.',
    'Cancelled quote. Contact the agency for a new estimate.',
  ],
  pendingSummary: [
    'Estimativa sujeita à disponibilidade e à confirmação da tarifa.',
    'Cotización sujeta a disponibilidad y confirmación de tarifa.',
    'Estimate subject to availability and rate confirmation.',
  ],

  contactDraft: ['Preparar mensagem', 'Preparar mensaje', 'Prepare message'],
  copyContact: ['Copiar mensagem', 'Copiar mensaje', 'Copy message'],
  gentle: [
    'Oi, tudo bem? Conseguiu dar uma olhada na proposta? Se quiser, posso ajustar o roteiro ou a data de acordo com o que fica melhor pra vocês.',
    '¡Hola! ¿Cómo estás? ¿Pudiste revisar la propuesta? Si te sirve, puedo ajustar el itinerario o la fecha para que les quede mejor.',
    'Hi! Did you have a chance to look over the quote? I can adjust the itinerary or dates if that would work better for your group.',
  ],
  logistics: [
    'Oi, tudo bem? Queria saber se ficou alguma dúvida sobre o horário ou o ponto de encontro. Se precisar, posso revisar os detalhes com vocês.',
    '¡Hola! ¿Cómo estás? ¿Les quedó alguna duda sobre el horario o el punto de encuentro? Con gusto revisamos juntos los detalles.',
    'Hi! Do you have any questions about the timing or meeting point? I’m happy to go through the details with you.',
  ],
  manualContact: [
    'Revise antes de copiar. O texto não é enviado nem salvo.',
    'Revisa antes de copiar. El texto no se envía ni se guarda.',
    'Review before copying. The draft is neither sent nor saved.',
  ],

  editTab: ['Cotação', 'Cotización', 'Quote'],
  deskTab: ['Minhas vendas', 'Mis ventas', 'Sales desk'],
  track: ['Acompanhar venda', 'Seguimiento de venta', 'Track sale'],
  alias: ['Identificador do grupo', 'Identificador del grupo', 'Group label'],
  stage: ['Etapa', 'Etapa', 'Stage'],
  draft: ['Rascunho', 'Borrador', 'Draft'],
  sent: ['Enviada', 'Enviada', 'Sent'],
  confirmed: ['Confirmada', 'Confirmada', 'Confirmed'],
  cancelled: ['Cancelada', 'Cancelada', 'Cancelled'],
  reference: ['Referência do fornecedor', 'Folio del proveedor', 'Supplier reference'],
  time: ['Hora local (opcional)', 'Hora local (opcional)', 'Local time (optional)'],
  voucherFields: [
    'Referência e hora aparecem apenas no voucher.',
    'El folio y la hora solo aparecen en el voucher.',
    'Reference and time appear only on the voucher.',
  ],
  follow: ['Próximo contato', 'Próximo contacto', 'Next contact'],
  paid: [
    'Total já recebido em USD, após devoluções',
    'Total recibido en USD, menos devoluciones',
    'Total already received in USD, net of refunds',
  ],
  confirmRule: [
    'Confirme só após verificar cada serviço com o fornecedor. Informe o total recebido até agora, sem somar de novo os pagamentos anteriores.',
    'Confirma solo tras verificar cada servicio con el proveedor. Ingresa el total acumulado sin volver a sumar pagos anteriores.',
    'Confirm only after checking each service with the supplier. Enter the cumulative amount without adding previous payments twice.',
  ],
  local: [
    'Dados locais sem criptografia. Use apelidos e um dispositivo privado. Exporte uma cópia antes de trocar de arquivo ou navegador.',
    'Datos locales sin cifrar. Usa alias y un dispositivo privado. Exporta una copia antes de cambiar de archivo o navegador.',
    'Local, unencrypted data. Use aliases and a private device. Export a backup before switching files or browsers.',
  ],
  save: ['Salvar neste navegador', 'Guardar en este navegador', 'Save in this browser'],
  update: ['Atualizar venda', 'Actualizar venta', 'Update sale'],
  savedLocal: ['Salvo neste navegador.', 'Guardado en este navegador.', 'Saved in this browser.'],
  history: ['Últimas alterações', 'Últimos cambios', 'Recent changes'],
  voucher: ['Imprimir voucher', 'Imprimir voucher', 'Print voucher'],
  voucherTitle: ['Voucher de serviços', 'Voucher de servicios', 'Service voucher'],
  voucherNote: [
    'Confira os dados com a agência antes da saída. Este documento não é comprovante de pagamento.',
    'Verifica los datos con la agencia antes de salir. Este documento no acredita el pago.',
    'Check details with the agency before departure. This document is not proof of payment.',
  ],
  needAlias: [
    'Informe um identificador do grupo.',
    'Indica un identificador del grupo.',
    'Enter a group label.',
  ],
  needRef: [
    'Informe data e referência do fornecedor em todos os passeios.',
    'Indica fecha y folio del proveedor para cada tour.',
    'Enter the date and supplier reference for every service.',
  ],
  badPaid: [
    'Revise o valor recebido. Use até dois decimais.',
    'Revisa el monto recibido. Usa hasta dos decimales.',
    'Check the amount received. Use up to two decimals.',
  ],
  overpaid: [
    'O valor recebido supera o total. Confira os pagamentos.',
    'El monto recibido supera el total. Revisa los pagos.',
    'Amount received exceeds the total. Check payments.',
  ],
  badStage: [
    'Recebimentos exigem venda confirmada ou cancelada.',
    'Para registrar cobros la venta debe estar confirmada o cancelada.',
    'Payments require a confirmed or cancelled record.',
  ],
  badQuote: ['Revise os dados da cotação.', 'Revisa la cotización.', 'Check quote details.'],
  badDate: [
    'Revise datas e horários.',
    'Revisa las fechas y los horarios.',
    'Check dates and times.',
  ],
  invalidFile: [
    'Dados inválidos ou limite excedido. Nada foi salvo.',
    'Datos inválidos o límite excedido. No se guardó nada.',
    'Invalid data or limit exceeded. Nothing saved.',
  ],
  stale: [
    'Outra aba alterou a lista. Reabra a versão atual em Minhas vendas.',
    'Otra pestaña modificó los datos. Abre la versión actual en Mis ventas.',
    'Another tab updated the list. Reopen the current version in Sales desk.',
  ],
  storageError: [
    'Não foi possível acessar ou salvar os dados locais. Confira o espaço e as permissões do navegador.',
    'No se pudo acceder a los datos locales o guardarlos. Revisa el espacio y los permisos.',
    'Local storage unavailable. Check browser permissions and free space.',
  ],
  confirmBooking: [
    'Verificou com os fornecedores as datas, horários e referências de todos os passeios?',
    '¿Verificaste fechas, horarios y folios de todos los tours con los proveedores?',
    'Have you verified all dates, times and booking references with suppliers?',
  ],
  open: ['Propostas enviadas', 'Propuestas enviadas', 'Sent quotes'],
  sold: ['Vendas confirmadas', 'Ventas confirmadas', 'Confirmed sales'],
  received: ['Recebido', 'Cobrado', 'Received'],
  remaining: ['A receber', 'Por cobrar', 'Outstanding'],
  netTotal: ['Saldo estimado', 'Saldo estimado', 'Estimated net'],
  reviewFunds: [
    'Revisar valores retidos em cancelamentos',
    'Revisar cobros retenidos en cancelaciones',
    'Review retained payments on cancellations',
  ],
  due: ['Retornos pendentes', 'Seguimientos pendientes', 'Follow-ups due'],
  all: ['Todas', 'Todas', 'All'],
  search: ['Grupo, passeio ou vendedor', 'Grupo, tour o vendedor', 'Group, tour or seller'],
  exportData: ['Exportar cópia', 'Exportar copia', 'Export backup'],
  importData: ['Importar cópia', 'Importar copia', 'Import backup'],
  askExport: [
    'A cópia inclui custos, valores e referências sem criptografia. Guardar em local privado?',
    'La copia incluye costos, montos y folios sin cifrar. ¿Guardarla en un lugar privado?',
    'Backup includes unencrypted costs, amounts and references. Save to a private location?',
  ],
  askImport: [
    'Adicionar só registros novos? Os existentes serão mantidos.',
    '¿Agregar solo registros nuevos? Los existentes se conservarán.',
    'Add only new records? Existing entries will be kept.',
  ],
  imported: ['Novos registros', 'Registros nuevos', 'New records'],
  empty: [
    'Nenhum registro nesta seleção. Para salvar, comece uma cotação do zero.',
    'No hay registros para esta selección. Para guardar, empieza una cotización de cero.',
    'No records in this view. Start a fresh quote to save one.',
  ],
  view: ['Abrir', 'Abrir', 'Open'],
  erase: ['Excluir', 'Eliminar', 'Delete'],
  confirmDelete: [
    'Excluir deste navegador a venda e seu histórico?',
    '¿Eliminar de este navegador la venta y su historial?',
    'Delete this sale and its history from this browser?',
  ],
  scope: [
    'Totais de todos os registros salvos. Recebido, a receber e saldo estimado incluem apenas vendas confirmadas. Retornos incluem hoje e datas anteriores, pelo calendário do dispositivo.',
    'Totales de todos los registros. Cobrado, por cobrar y saldo estimado solo incluyen ventas confirmadas. Los seguimientos incluyen hoy y fechas anteriores según el dispositivo.',
    'Totals cover all saved entries. Received, outstanding and estimated net include confirmed sales only. Follow-ups use today and earlier dates on your device.',
  ],
});
const STORAGE_KEY = 'opentourism.ledger.1';
let records = [],
  snapshot = null,
  active = null,
  storageOK = false;
const today = () => {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
};
const dateLabel = (s) => new Date(s + 'T12:00:00').toLocaleDateString(locale());
function errorText(e) {
  if (e instanceof SyntaxError || e instanceof TypeError) return t('invalidFile');
  if (e instanceof RangeError) return t(Object.hasOwn(strings, e.message) ? e.message : 'badQuote');
  return t('storageError');
}
function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    records = raw === null ? [] : Ledger.decode(raw);
    snapshot = raw;
    storageOK = true;
  } catch (e) {
    storageOK = false;
    el('deskMessage').textContent = errorText(e);
  }
}
function commit(next) {
  if (!storageOK) throw Error('storage');
  snapshot = Ledger.persist(localStorage, STORAGE_KEY, snapshot, next);
  records = next;
  renderDesk();
}
function current() {
  return {
    seller: el('seller').value.trim(),
    alias: el('alias').value.trim(),
    stage: el('stage').value,
    paid: el('paid').value.trim(),
    follow: el('follow').value,
    items: cards().map(fields),
    currency: el('currency').value,
    rate: el('rate').value.trim(),
  };
}
function resetSale() {
  active = null;
  for (const [k, v] of Object.entries({
    seller: '',
    alias: '',
    stage: 'draft',
    paid: '0',
    follow: '',
  }))
    el(k).value = v;
}
function inSync() {
  if (!active || demo || !storageOK) return false;
  const r = records.find((x) => x.id === active.id);
  return !!r && JSON.stringify(r) === JSON.stringify(active);
}
function unchanged() {
  return (
    inSync() &&
    JSON.stringify(Ledger.normalized(current())) === JSON.stringify(Ledger.normalized(active))
  );
}
function resetResult() {
  clearSlip();
  el('sale').hidden = demo;
  el('saleMessage').textContent = '';
  el('voucher').hidden = el('leftRow').hidden = true;
  el('save').disabled = true;
  el('save').textContent = t(active ? 'update' : 'save');
  el('events').hidden = !active;
  el('log').replaceChildren();
  if (active)
    for (const h of [...active.history].reverse()) {
      const e = element(
        el('log'),
        'div',
        new Date(h.at).toLocaleString(locale()) + ' · ' + t(h.stage),
        'event',
      );
      element(
        e,
        'p',
        t('total') + ' ' + usd(BigInt(h.total)) + ' · ' + t('received') + ' USD ' + h.paid,
      );
    }
}
function customerTerms() {
  if (demo || (!active && el('stage').value === 'draft')) return t('terms');
  if (el('stage').value === 'cancelled') return t('cancelledSummary');
  if (el('stage').value === 'confirmed' && active) {
    try {
      if (unchanged()) return t('confirmedSummary');
    } catch {
      /* still editing */
    }
  }
  return t('pendingSummary');
}
function salePreview() {
  if (demo) return;
  el('save').disabled = false;
  try {
    const data = current();
    if (data.stage === 'confirmed') {
      const d = Ledger.normalized({ ...data, alias: data.alias || '-', stage: 'cancelled' });
      el('left').textContent = usd(Ledger.inspect(d).remaining);
      el('leftRow').hidden = false;
      el('voucher').hidden = !unchanged();
    }
  } catch {
    el('voucher').hidden = el('leftRow').hidden = true;
  }
}
function saveRecord() {
  if (demo || !currentMessage) return;
  try {
    if (active && !inSync()) throw new RangeError('stale');
    const id = active?.id || crypto.randomUUID();
    const r = Ledger.record(current(), id, active?.history);
    if (['sent', 'confirmed'].includes(r.stage) && Ledger.below(r) && !confirm(t('override')))
      return;
    if (r.stage === 'confirmed' && !confirm(t('confirmBooking'))) return;
    commit([r, ...records.filter((old) => old.id !== r.id)]);
    active = r;
    dirty = false;
    render();
    el('saleMessage').textContent = t('savedLocal');
  } catch (e) {
    el('saleMessage').textContent = errorText(e);
  }
}
function showDesk(on) {
  el('desk').hidden = !on;
  el('editorPage').hidden = on;
  el('editTab').setAttribute('aria-pressed', String(!on));
  el('deskTab').setAttribute('aria-pressed', String(on));
  document.body.classList.toggle('desk-open', on);
  if (on) {
    el('deskMessage').textContent = '';
    loadRecords();
    renderDesk();
  } else render();
  window.scrollTo(0, 0);
}
function openRecord(r) {
  if (dirty && !confirm(t('confirm'))) return;
  demo = false;
  dirty = false;
  serial = 0;
  active = r;
  el('services').replaceChildren();
  for (const item of r.items) {
    const card = addService();
    for (const [key, val] of Object.entries(item)) input(card, key).value = val;
  }
  for (const key of ['currency', 'rate', 'seller', 'alias', 'stage', 'paid', 'follow'])
    el(key).value = r[key];
  el('rate').disabled = r.currency === 'USD';
  showDesk(false);
}
function removeRecord(r) {
  if (!confirm(t('confirmDelete') + ' ' + r.alias)) return;
  try {
    commit(records.filter((x) => x.id !== r.id));
    if (active?.id === r.id) {
      dirty = false;
      start(true);
    }
  } catch (e) {
    el('deskMessage').textContent = errorText(e);
  }
}
function renderDesk() {
  const date = today();
  const stats = Ledger.metrics(records, date);
  el('dueCount').hidden = !stats.due;
  el('dueCount').textContent = stats.due;
  el('exportData').disabled = !records.length || !storageOK;
  el('metrics').replaceChildren();
  for (const k of ['due', 'open', 'sold', 'received', 'remaining', 'net']) {
    const cell = element(el('metrics'), 'div', '', 'stat');
    element(cell, 'span', t(k === 'net' ? 'netTotal' : k));
    element(cell, 'b', k === 'due' ? stats[k] : usd(stats[k]), stats[k] < 0 ? 'loss' : '');
  }
  const team = Ledger.team(records);
  el('team').hidden = !team.length;
  el('scores').replaceChildren();
  for (const row of team) {
    const group = element(el('scores'), 'section', '');
    element(
      group,
      'h3',
      (row.seller || t('noSeller')) +
        ' · ' +
        row.won +
        '/' +
        row.active +
        ' (' +
        (row.won / row.active).toLocaleString(locale(), {
          style: 'percent',
          maximumFractionDigits: 1,
        }) +
        ')',
    );
    for (const key of ['sold', 'net', 'settled', 'pending']) {
      const pair = element(group, 'div', '', 'line');
      element(pair, 'span', t(key === 'net' ? 'netTotal' : key));
      element(pair, 'b', usd(row[key]), row[key] < 0n ? 'loss' : '');
    }
  }
  el('refund').hidden = !stats.review;
  el('refund').textContent = t('reviewFunds') + ' · ' + usd(stats.review);
  const list = el('records');
  list.replaceChildren();
  const filter = el('filter').value;
  const query = el('search').value.trim().toLowerCase();
  const next = (r) => (r.stage === 'cancelled' ? '9999-99-99' : r.follow || '9999-99-98');
  for (const r of [...records].sort((a, b) => next(a).localeCompare(next(b)))) {
    if (filter !== 'all' && !(filter === 'due' ? Ledger.due(r, date) : r.stage === filter))
      continue;
    if (
      ![r.alias, r.seller, ...r.items.map((i) => i.service)].join(' ').toLowerCase().includes(query)
    )
      continue;
    const row = element(list, 'article', '', 'record');
    const info = element(row, 'div', '', 'info');
    element(info, 'h3', r.alias + (r.seller ? ' · ' + r.seller : ''));
    if (r.stage !== 'cancelled' && Ledger.below(r)) element(info, 'p', t('reviewMargin'), 'loss');
    if (r.stage === 'sent' && !r.follow) element(info, 'p', t('scheduleNext'));
    element(info, 'p', r.items.map((i) => i.service).join(' · '));
    if (r.follow && r.stage !== 'cancelled')
      element(
        info,
        'p',
        t('follow') + ' · ' + dateLabel(r.follow),
        Ledger.due(r, date) ? 'due' : '',
      );
    const amount = element(row, 'div', '', 'recordAmount');
    element(amount, 'span', t(r.stage), 'pill ' + r.stage);
    const z = Ledger.inspect(r);
    element(amount, 'b', usd(z.total));
    if (r.stage === 'confirmed') element(amount, 'p', t('remaining') + ' · ' + usd(z.remaining));
    if (r.stage === 'cancelled' && z.received)
      element(amount, 'p', t('reviewFunds') + ' · ' + usd(z.received), 'due');
    const tools = element(row, 'div', '', 'tools');
    element(tools, 'button', t('view'), 'dark view').onclick = () => openRecord(r);
    if (['sent', 'confirmed'].includes(r.stage)) {
      const toggle = element(tools, 'button', t('contactDraft'), 'draftMessage');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.onclick = () => {
        const existing = row.querySelector('.contact');
        toggle.setAttribute('aria-expanded', String(!existing));
        if (existing) {
          existing.remove();
          return;
        }
        const editor = element(row, 'div', '', 'contact');
        const note = element(editor, 'textarea', '');
        note.rows = 4;
        note.setAttribute('aria-label', t('contactDraft'));
        note.value = t(r.stage === 'sent' ? 'gentle' : 'logistics');
        const helper = element(editor, 'p', t('manualContact'), 'note');
        helper.setAttribute('role', 'status');
        note.oninput = () => (helper.textContent = t('manualContact'));
        element(editor, 'button', t('copyContact'), 'dark copyContact').onclick = async () => {
          const text = note.value.trim();
          if (!text) return;
          try {
            await navigator.clipboard.writeText(text);
            helper.textContent = t('copied');
          } catch {
            note.select();
            helper.textContent = t('manual');
          }
        };
      };
    }
    element(tools, 'button', t('erase'), 'erase').onclick = () => removeRecord(r);
  }
  if (!list.children.length) element(list, 'p', t('empty'), 'note');
}
function exportRecords() {
  if (!storageOK || !records.length || !confirm(t('askExport'))) return;
  const url = URL.createObjectURL(new Blob([Ledger.encode(records)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'opentourism-private-' + today() + '.json';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
async function restore(file) {
  if (!file) return;
  try {
    if (file.size > 16000000) throw new RangeError('invalidFile');
    const incoming = Ledger.decode(await file.text());
    const merged = Ledger.merge(records, incoming);
    const added = merged.length - records.length;
    if (added && confirm(t('askImport') + ' (' + added + ')')) commit(merged);
    else if (added) return;
    el('deskMessage').textContent = t('imported') + ' · ' + added;
  } catch (e) {
    el('deskMessage').textContent = errorText(e);
  } finally {
    el('restoreFile').value = '';
  }
}
function clearSlip() {
  document.body.classList.remove('printing-voucher');
  el('slip').replaceChildren();
}
function printVoucher() {
  try {
    if (
      !active ||
      active.stage !== 'confirmed' ||
      !unchanged() ||
      localStorage.getItem(STORAGE_KEY) !== snapshot
    )
      throw new RangeError('stale');
    if (!confirm(t('confirmBooking'))) return;
    const page = el('slip');
    page.replaceChildren();
    element(page, 'p', 'OpenTourism AI', 'cap');
    element(page, 'h1', t('voucherTitle'));
    for (const i of active.items) {
      const part = element(page, 'section', '', 'voucherLine');
      element(part, 'h2', i.service);
      element(part, 'b', dateLabel(i.date) + (i.time ? ' · ' + i.time : ''));
      element(
        part,
        'p',
        t('adults') + ' · ' + i.people + '   /   ' + t('children') + ' · ' + i.children,
      );
      element(part, 'p', t('reference') + ' · ' + i.reference);
    }
    element(page, 'p', t('voucherNote'), 'note');
    document.body.classList.add('printing-voucher');
    window.print();
  } catch (e) {
    clearSlip();
    el('saleMessage').textContent = errorText(e);
  }
}
window.addEventListener('afterprint', clearSlip);
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY || e.key === null) {
    loadRecords();
    renderDesk();
    render();
    if (active && !inSync()) el('saleMessage').textContent = t('stale');
  }
});
el('sale').oninput = () => {
  dirty = true;
  render();
};
el('save').onclick = saveRecord;
el('voucher').onclick = printVoucher;
el('editTab').onclick = () => showDesk(false);
el('deskTab').onclick = () => showDesk(true);
el('filter').onchange = renderDesk;
el('search').oninput = renderDesk;
el('lang').onchange = () => {
  translate();
  renderDesk();
};
el('importData').onclick = () => el('restoreFile').click();
el('restoreFile').onchange = (e) => restore(e.target.files[0]);
el('exportData').onclick = exportRecords;
loadRecords();
start(true);
renderDesk();
