// Detector de cobros recurrentes: lee el CSV de un banco y encuentra suscripciones, alzas de precio y cobros dobles.
// Funciona en el navegador (window.Scan) y en Node (para la prueba: node scan.test.js).
(function (root) {
  const DAY = 864e5;

  function parseCSV(text) {
    text = text.replace(/^\uFEFF/, '');
    const first = text.split(/\r?\n/, 1)[0];
    const delim = [',', ';', '\t'].map(d => [d, first.split(d).length]).sort((a, b) => b[1] - a[1])[0][0];
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
      else if (ch === '"') q = true;
      else if (ch === delim) { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(r => r.some(c => c.trim()));
  }

  const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  // Devuelve [a, b, año] o una fecha ya resuelta; dayFirst decide entre MM/DD y DD/MM.
  function parseDate(s, dayFirst) {
    s = String(s).trim();
    let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);
    if (m) { const y = +m[3] < 100 ? 2000 + +m[3] : +m[3], a = +m[1], b = +m[2]; return dayFirst ? new Date(y, b - 1, a) : new Date(y, a - 1, b); }
    m = s.match(/^(\d{1,2})[ -]([A-Za-z]{3})[a-z]*[ -,]+(\d{4})/) || null;
    if (m && MON[m[2].toLowerCase()] != null) return new Date(+m[3], MON[m[2].toLowerCase()], +m[1]);
    m = s.match(/^([A-Za-z]{3})[a-z]*\.? (\d{1,2}),? (\d{4})/);
    if (m && MON[m[1].toLowerCase()] != null) return new Date(+m[3], MON[m[1].toLowerCase()], +m[2]);
    return null;
  }
  // Si algún primer número pasa de 12, el banco escribe el día primero.
  const guessDayFirst = vals => vals.some(v => { const m = String(v).trim().match(/^(\d{1,2})[-/.](\d{1,2})[-/.]\d{2,4}/); return m && +m[1] > 12; });

  function parseAmount(s) {
    s = String(s ?? '').trim(); if (!s) return null;
    let neg = /^\(.*\)$/.test(s) || /-$/.test(s) || /^-/.test(s.replace(/[$€£\s]/g, '')) || /\bDR\b/i.test(s);
    s = s.replace(/[()$€£\s]|CR|DR/gi, '').replace(/-/g, '');
    if (/^\d{1,3}(\.\d{3})+,\d{2}$/.test(s) || /^\d+,\d{2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    else s = s.replace(/,/g, '');
    const n = parseFloat(s); if (!isFinite(n)) return null;
    return neg ? -n : n;
  }

  function detectColumns(header) {
    const h = header.map(x => String(x).toLowerCase().trim()), find = re => h.findIndex(x => re.test(x));
    const date = find(/^(transaction |trans\.? |posting |posted )?date|^date|fecha/);
    const desc = find(/description|merchant|payee|name|details|memo|narrative|concept/);
    const debit = find(/debit|withdrawal|money out|paid out|charge/);
    const credit = find(/credit|deposit|money in|paid in/);
    const amount = find(/^amount|amount$|^value|importe|monto/);
    return { date, desc, amount: amount >= 0 ? amount : -1, debit: amount >= 0 ? -1 : debit, credit: amount >= 0 ? -1 : credit };
  }

  // Nombre del comercio sin números de referencia, ciudad ni prefijos del procesador de pago.
  const PROC = /^(PAYPAL|PP|SQ|TST|SP|GOOGLE|APPLE\.COM\/BILL|APL|AMZN MKTP|DD|WWW)\s*\*\s*/;
  const STOP = new Set(['POS', 'PURCHASE', 'DEBIT', 'CARD', 'RECURRING', 'PAYMENT', 'ONLINE', 'ACH', 'CHECKCARD', 'VISA', 'MASTERCARD', 'WWW', 'INC', 'LLC', 'CO', 'USA', 'US', 'BILL', 'AUTOPAY', 'PMT', 'SUBSCRIPTION', 'TRANSACTION', 'PREAUTHORIZED', 'CA', 'NY', 'TX', 'WA']);
  function merchant(s) {
    let t = String(s).toUpperCase().trim();
    t = PROC.test(t) ? t.replace(PROC, '') : t.split('*')[0];
    t = t.replace(/\.(COM|NET|ORG|IO|TV)\b/g, '').replace(/https?:\/\/|WWW\./g, '').replace(/[^A-Z& ]+/g, ' ');
    const words = t.split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
    return words.slice(0, 2).join(' ') || String(s).trim().toUpperCase().slice(0, 24);
  }

  // Filas -> cobros {date, amount (>0), desc, key}.
  function charges(rows, cols) {
    const body = rows.slice(1), dayFirst = guessDayFirst(body.map(r => r[cols.date]));
    let list = body.map(r => {
      const date = parseDate(r[cols.date], dayFirst); if (!date || isNaN(date)) return null;
      let amount;
      if (cols.debit >= 0) { const d = parseAmount(r[cols.debit]); amount = d ? Math.abs(d) : -Math.abs(parseAmount(r[cols.credit]) || 0); }
      else amount = parseAmount(r[cols.amount]);
      if (amount == null) return null;
      return { date, amount, desc: String(r[cols.desc] ?? '').trim() };
    }).filter(Boolean);
    // Con una sola columna de monto: si la mayoría es negativa, los cobros son los negativos (cuentas corrientes).
    if (cols.debit < 0 && list.filter(x => x.amount < 0).length > list.length / 2) list = list.map(x => ({ ...x, amount: -x.amount }));
    return list.filter(x => x.amount > 0).map(x => ({ ...x, key: merchant(x.desc) })).sort((a, b) => a.date - b.date);
  }

  const CAD = [['weekly', 7, 52, 2], ['every 2 weeks', 14, 26, 3], ['monthly', 30.4, 12, 5], ['quarterly', 91, 4, 10], ['yearly', 365, 1, 20]];
  const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

  function analyze(list) {
    if (!list.length) return { subs: [], dups: [], monthly: [], annual: 0, start: null, end: null };
    const end = list[list.length - 1].date, start = list[0].date, groups = {};
    list.forEach(c => (groups[c.key] = groups[c.key] || []).push(c));
    const subs = [];
    for (const [key, cs] of Object.entries(groups)) {
      // Varios cobros el mismo día cuentan como uno para medir el intervalo.
      const days = cs.filter((c, i) => i === 0 || c.date - cs[i - 1].date > DAY / 2);
      if (days.length < 2) continue;
      const gaps = days.slice(1).map((c, i) => (c.date - days[i].date) / DAY), m = median(gaps);
      const cad = CAD.find(([, d, , tol]) => Math.abs(m - d) <= tol); if (!cad) continue;
      const fit = gaps.filter(g => Math.abs(g - cad[1]) <= cad[3] * 1.6).length / gaps.length;
      const amts = days.map(c => c.amount), med = median(amts);
      // Una suscripción cobra casi lo mismo cada vez; un recibo como el del agua varía poco. El súper varía mucho.
      const mean = amts.reduce((t, a) => t + a, 0) / amts.length, cv = Math.sqrt(amts.reduce((t, a) => t + (a - mean) ** 2, 0) / amts.length) / mean;
      const same = amts.filter(a => Math.abs(a - med) < .01).length / amts.length;
      if (fit < .6 || (cv > .2 && same < .6)) continue;
      if (days.length === 2 && cad[2] > 12) continue; // dos cobros semanales sueltos no bastan
      const last = days[days.length - 1], first = days[0];
      const next = new Date(+last.date + cad[1] * DAY);
      const active = (end - last.date) / DAY <= cad[1] * 1.5 + 3;
      // Alza de precio: solo en cobros de monto fijo que subieron (pocos montos distintos y nunca bajaron). Un recibo variable no cuenta.
      const distinct = new Set(amts.map(a => a.toFixed(2))).size, rising = amts.every((a, i) => !i || a >= amts[i - 1] - .005);
      const hike = distinct <= 3 && rising && last.amount - first.amount >= .5 && last.amount / first.amount > 1.01 ? { from: first.amount, to: last.amount, pct: (last.amount / first.amount - 1) * 100 } : null;
      subs.push({ key, name: titleCase(key), desc: last.desc, cadence: cad[0], perYear: cad[2], count: days.length, amounts: amts, dates: days.map(c => c.date),
        last: last.amount, annual: last.amount * cad[2], next, active, hike, confidence: days.length >= 3 ? 'high' : 'likely' });
    }
    subs.sort((a, b) => b.active - a.active || b.annual - a.annual);
    // Cobro doble: mismo comercio y mismo monto con menos de 3 días entre sí.
    const dups = [];
    for (const cs of Object.values(groups)) for (let i = 1; i < cs.length; i++) {
      const a = cs[i - 1], b = cs[i];
      if (Math.abs(a.amount - b.amount) < .005 && (b.date - a.date) / DAY <= 3) dups.push({ name: titleCase(a.key), amount: b.amount, a: a.date, b: b.date });
    }
    // Total de cobros recurrentes por mes, para la gráfica.
    const keys = new Set(subs.map(s => s.key)), byMonth = {};
    list.filter(c => keys.has(c.key)).forEach(c => { const k = c.date.getFullYear() + '-' + String(c.date.getMonth() + 1).padStart(2, '0'); byMonth[k] = (byMonth[k] || 0) + c.amount; });
    const monthly = Object.entries(byMonth).sort().map(([month, total]) => ({ month, total }));
    const annual = subs.filter(s => s.active).reduce((t, s) => t + s.annual, 0);
    return { subs, dups, monthly, annual, start, end };
  }
  const titleCase = s => s.toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase());

  // Datos de muestra inventados para probar sin subir nada.
  function sample() {
    const out = [['Date', 'Description', 'Amount']], today = new Date(), d0 = new Date(today.getFullYear(), today.getMonth() - 11, 3);
    const add = (d, desc, amt) => out.push([`${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`, desc, (-amt).toFixed(2)]);
    for (let i = 0; i < 12; i++) {
      const m = (day) => new Date(d0.getFullYear(), d0.getMonth() + i, day);
      add(m(3), 'STREAMFLIX.COM 866-579-7172 CA', i < 7 ? 15.49 : 17.99);
      add(m(9), 'SPOTUNE USA*P2A8F9 NEW YORK', 11.99);
      add(m(14), 'PAYPAL *CLOUDBOX STORAGE', 2.99);
      add(m(21), 'IRONGYM MONTHLY #4471', 39.99);
      add(m(11), 'CITY WATER UTILITY PMT', 40 + (i * 7) % 18);
      add(m(5), 'GROCER MART #221', 60 + (i * 13) % 50); add(m(18), 'GROCER MART #221', 45 + (i * 11) % 40);
      if (i < 5) add(m(27), 'MEALKIT BOX', 69.99);
    }
    add(new Date(d0.getFullYear(), d0.getMonth() + 1, 16), 'NEWSDAILY DIGITAL', 89.00);
    add(new Date(d0.getFullYear(), d0.getMonth() + 9, 21), 'IRONGYM MONTHLY #4471', 39.99);
    add(new Date(d0.getFullYear(), d0.getMonth() + 4, 2), 'NEWSDAILY DIGITAL', 1.00);
    return out.map(r => r.map(c => /[",]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n');
  }

  const api = { parseCSV, parseDate, parseAmount, detectColumns, merchant, charges, analyze, sample };
  if (typeof module !== 'undefined') module.exports = api; else root.Scan = api;
})(this);
