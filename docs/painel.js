(() => {
  const D = window.DADOS;
  const LOJAS = Object.keys(D.lojas);
  const RECOMENDADA = 'Loja 4';
  const NS = 'http://www.w3.org/2000/svg';
  let ativa = RECOMENDADA;

  const brl = (v, d = 0) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: d, maximumFractionDigits: d });
  const num = (v, d = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = v => { const r = Math.round(v * 10) / 10; return (r > 0 ? '+' : '') + num(r === 0 ? 0 : r, 1) + '%'; };
  const media = k => LOJAS.reduce((s, l) => s + D.lojas[l][k], 0) / LOJAS.length;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const NOME_CAT = { eletronicos: 'Eletrônicos', eletrodomesticos: 'Eletrodomésticos', moveis: 'Móveis', 'instrumentos musicais': 'Instrumentos musicais', 'esporte e lazer': 'Esporte e lazer', brinquedos: 'Brinquedos', 'utilidades domesticas': 'Utilidades domésticas', livros: 'Livros' };

  function el(tag, attrs = {}, parent) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (parent) parent.appendChild(n);
    return n;
  }
  function svg(w, h, alvo) {
    const s = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img' });
    alvo.replaceChildren(s);
    return s;
  }
  // Barra com só a ponta arredondada (4px), ancorada na base.
  function barraH(x, y, w, h, r = 4) {
    r = Math.min(r, w, h / 2);
    return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`;
  }
  function barraV(x, y, w, h, r = 4) {
    r = Math.min(r, h, w / 2);
    return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
  }

  // Dica (tooltip)
  const dica = document.getElementById('dica');
  function mostrar(ev, html) {
    dica.innerHTML = html; dica.hidden = false;
    const r = dica.getBoundingClientRect();
    let x = ev.clientX + 14, y = ev.clientY + 14;
    if (x + r.width > innerWidth - 8) x = ev.clientX - r.width - 14;
    if (y + r.height > innerHeight - 8) y = ev.clientY - r.height - 14;
    dica.style.left = x + 'px'; dica.style.top = y + 'px';
  }
  const esconder = () => { dica.hidden = true; };
  function comDica(n, html) {
    n.addEventListener('pointermove', e => mostrar(e, html));
    n.addEventListener('pointerleave', esconder);
  }

  // Seletor
  const sel = document.getElementById('seletor');
  LOJAS.forEach(l => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.loja = l;
    b.innerHTML = l + (l === RECOMENDADA ? '<span class="etiqueta">vender</span>' : '');
    b.addEventListener('click', () => { ativa = l; desenhar(); });
    sel.appendChild(b);
  });

  function kpis() {
    const L = D.lojas[ativa];
    const itens = [
      ['Faturamento', brl(L.faturamento / 1e6, 2).replace(/\s?R\$\s?/, 'R$ ') + ' mi', L.faturamento, media('faturamento')],
      ['Vendas', num(L.vendas), L.vendas, media('vendas')],
      ['Ticket médio', brl(L.ticket, 2), L.ticket, media('ticket')],
      ['Avaliação média', num(L.avaliacao, 2) + ' de 5', L.avaliacao, media('avaliacao')],
      ['Frete médio', brl(L.frete, 2), L.frete, media('frete')],
    ];
    document.getElementById('kpis').innerHTML = itens.map(([r, v, x, m]) => {
      const d = (x / m - 1) * 100;
      return `<div class="kpi"><div class="rotulo">${r}</div><div class="valor">${v}</div><div class="comp"><b>${pct(d)}</b> vs. média das 4</div></div>`;
    }).join('');
  }

  function trimestre() {
    const alvo = document.getElementById('g-trimestre');
    const W = Math.max(300, alvo.clientWidth || 1000), H = W < 600 ? 240 : 300, m = { t: 16, r: 58, b: 30, l: 34 };
    const s = svg(W, H, alvo);
    s.setAttribute('aria-label', 'Linhas de faturamento trimestral das quatro lojas, de 2020 a 2023');
    const q = Object.keys(D.lojas[LOJAS[0]].trimestral);
    let max = 0;
    LOJAS.forEach(l => Object.values(D.lojas[l].trimestral).forEach(v => { max = Math.max(max, v); }));
    max = Math.ceil(max / 25000) * 25000;
    const min = 75000;
    const X = i => m.l + i * (W - m.l - m.r) / (q.length - 1);
    const Y = v => m.t + (1 - (v - min) / (max - min)) * (H - m.t - m.b);
    for (let v = min; v <= max; v += 25000) {
      el('line', { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), class: 'eixo' }, s);
      el('text', { x: m.l - 8, y: Y(v) + 4, 'text-anchor': 'end' }, s).textContent = num(v / 1000);
    }
    q.forEach((t, i) => {
      if (t.endsWith('T1')) el('text', { x: X(i), y: H - 8, 'text-anchor': 'middle' }, s).textContent = t.slice(0, 4);
    });
    const ordem = LOJAS.filter(l => l !== ativa).concat(ativa);
    ordem.forEach(l => {
      const vals = q.map(t => D.lojas[l].trimestral[t]);
      const d = vals.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ',' + Y(v).toFixed(1)).join('');
      const on = l === ativa;
      el('path', { d, fill: 'none', stroke: on ? 'var(--destaque)' : 'var(--outras)', 'stroke-width': on ? 2.5 : 1.5, 'stroke-linejoin': 'round', class: 'linha' }, s);
      const ult = vals.length - 1;
      if (on) el('circle', { cx: X(ult), cy: Y(vals[ult]), r: 4.5, fill: 'var(--destaque)', stroke: 'var(--cartao)', 'stroke-width': 2 }, s);
      const tx = el('text', { x: X(ult) + 10, y: Y(vals[ult]) + 4 }, s);
      tx.textContent = l; if (on) tx.setAttribute('class', 'num');
    });
    // Rótulos finais sem colisão: afasta verticalmente
    const rot = [...s.querySelectorAll('text')].filter(t => LOJAS.includes(t.textContent)).sort((a, b) => a.getAttribute('y') - b.getAttribute('y'));
    for (let i = 1; i < rot.length; i++) {
      const prev = +rot[i - 1].getAttribute('y'), cur = +rot[i].getAttribute('y');
      if (cur - prev < 14) rot[i].setAttribute('y', prev + 14);
    }
    // Camada de hover: mira vertical + dica com as 4 lojas
    const mira = el('line', { y1: m.t, y2: H - m.b, stroke: 'var(--tinta-3)', 'stroke-dasharray': '3 3', visibility: 'hidden' }, s);
    const passo = (W - m.l - m.r) / (q.length - 1);
    q.forEach((t, i) => {
      const r = el('rect', { x: X(i) - passo / 2, y: m.t, width: passo, height: H - m.t - m.b, class: 'alvo' }, s);
      const linhas = LOJAS.map(l => [l, D.lojas[l].trimestral[t]]).sort((a, b) => b[1] - a[1])
        .map(([l, v]) => `${l === ativa ? '<b>' : ''}${l}: ${brl(v)}${l === ativa ? '</b>' : ''}`).join('<br>');
      r.addEventListener('pointermove', e => { mira.setAttribute('x1', X(i)); mira.setAttribute('x2', X(i)); mira.setAttribute('visibility', 'visible'); mostrar(e, `<b>${t.replace('T', ' · ')}º tri</b><br>${linhas}`); });
      r.addEventListener('pointerleave', () => { mira.setAttribute('visibility', 'hidden'); esconder(); });
    });
  }

  function barrasH(alvoId, itens, fmt, opts = {}) {
    const alvo = document.getElementById(alvoId);
    const W = Math.max(280, alvo.clientWidth || 520), rotW = Math.min(opts.rotW || 150, W * 0.4), linha = opts.linha || 34, H = itens.length * linha + 4;
    const s = svg(W, H, alvo);
    const max = Math.max(...itens.map(i => i.v));
    const larg = W - rotW - 60;
    itens.forEach((it, k) => {
      const y = k * linha + 4, h = linha - 12;
      el('text', { x: 0, y: y + h / 2 + 4 }, s).textContent = it.rot;
      const w = Math.max(2, (it.v / max) * larg);
      el('path', { d: barraH(rotW, y, w, h), fill: it.on ? 'var(--destaque)' : (opts.neutra || 'var(--outras)'), class: 'barra' }, s);
      el('text', { x: rotW + w + 8, y: y + h / 2 + 4, class: 'num' }, s).textContent = fmt(it.v);
      const alvoHover = el('rect', { x: 0, y: y - 4, width: W, height: linha, class: 'alvo' }, s);
      comDica(alvoHover, it.dica || `<b>${it.rot}</b><br>${fmt(it.v)}`);
    });
  }

  function faturamento() {
    barrasH('g-faturamento', LOJAS.map(l => ({ rot: l, v: D.lojas[l].faturamento, on: l === ativa,
      dica: `<b>${l}</b><br>${brl(D.lojas[l].faturamento)}<br>${D.lojas[l].vendas} vendas` })), v => num(v / 1e6, 2), { rotW: 70 });
  }

  function categoria() {
    const c = D.lojas[ativa].categorias;
    document.getElementById('sub-categoria').textContent = `${ativa}, R$ mil`;
    barrasH('g-categoria', Object.entries(c).map(([k, v]) => ({ rot: NOME_CAT[k] || cap(k), v, on: false,
      dica: `<b>${NOME_CAT[k] || cap(k)}</b><br>${brl(v)}<br>${num(v / D.lojas[ativa].faturamento * 100, 1)}% do faturamento` })),
      v => num(v / 1000), { neutra: 'var(--tinta)', linha: 30 });
  }

  function notas() {
    const alvo = document.getElementById('g-notas');
    const n = D.lojas[ativa].notas;
    const total = Object.values(n).reduce((a, b) => a + b, 0);
    document.getElementById('sub-notas').textContent = `${ativa}: % das ${num(total)} compras por nota (1 a 5)`;
    const W = Math.max(280, alvo.clientWidth || 520), H = 230, m = { t: 22, b: 28 };
    const s = svg(W, H, alvo);
    const vals = [1, 2, 3, 4, 5].map(k => (n[k] || 0) / total * 100);
    const max = Math.max(...vals);
    const bw = Math.min(64, W / 7), gap = (W - 5 * bw) / 4;
    vals.forEach((v, i) => {
      const x = i * (bw + gap), h = (v / max) * (H - m.t - m.b), y = H - m.b - h;
      const cor = i <= 1 ? 'var(--destaque)' : 'var(--tinta)';
      el('path', { d: barraV(x, y, bw, h), fill: cor, class: 'barra', opacity: i <= 1 ? 1 : 0.85 }, s);
      el('text', { x: x + bw / 2, y: y - 6, 'text-anchor': 'middle', class: 'num' }, s).textContent = num(v, 1) + '%';
      el('text', { x: x + bw / 2, y: H - 8, 'text-anchor': 'middle' }, s).textContent = '★'.repeat(i + 1);
      const a = el('rect', { x, y: m.t - 20, width: bw, height: H - m.t, class: 'alvo' }, s);
      comDica(a, `<b>Nota ${i + 1}</b><br>${num(n[i + 1] || 0)} compras (${num(v, 1)}%)`);
    });
    el('line', { x1: 0, x2: W, y1: H - m.b, y2: H - m.b, class: 'eixo' }, s);
  }

  function uf() {
    const u = D.lojas[ativa].uf;
    const tot = Object.values(u).reduce((a, b) => a + b, 0);
    const ent = Object.entries(u).sort((a, b) => b[1] - a[1]);
    const top = ent.slice(0, 7);
    const resto = ent.slice(7).reduce((a, [, v]) => a + v, 0);
    if (resto) top.push(['Outros', resto]);
    document.getElementById('sub-uf').textContent = `${ativa}, % das vendas`;
    barrasH('g-uf', top.map(([k, v]) => ({ rot: k, v: v / tot * 100, on: false, dica: `<b>${k}</b><br>${num(v)} vendas (${num(v / tot * 100, 1)}%)` })),
      v => num(v, 1) + '%', { rotW: 70, neutra: 'var(--tinta)', linha: 28 });
  }

  function placar() {
    const crit = [
      ['Faturamento', 'faturamento', -1],
      ['Avaliação', 'avaliacao', -1],
      ['Ticket', 'ticket', -1],
      ['Frete', 'frete', 1],
    ];
    const pos = {};
    crit.forEach(([, k, dir]) => {
      [...LOJAS].sort((a, b) => dir * (D.lojas[a][k] - D.lojas[b][k])).forEach((l, i) => { (pos[l] ||= {})[k] = i + 1; });
    });
    const linhas = LOJAS.map(l => `<tr class="${l === ativa ? 'ativa' : ''}"><td>${l}${l === RECOMENDADA ? ' <small>(vender)</small>' : ''}</td>` +
      crit.map(([, k]) => `<td><span class="pos p${pos[l][k]}">${pos[l][k]}º</span></td>`).join('') + '</tr>').join('');
    document.getElementById('placar').innerHTML = `<table class="placar"><thead><tr><th>Loja</th>${crit.map(c => `<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${linhas}</tbody>` +
      `<tfoot><tr><td colspan="5">Frete: 1º = mais barato para o cliente. Faturamento pesa mais na decisão.</td></tr></tfoot></table>`;
  }

  function produtos() {
    const L = D.lojas[ativa];
    const li = arr => arr.map(([p, v]) => `<li><span>${p}</span><b>${v}</b></li>`).join('');
    document.getElementById('produtos').innerHTML = `<div><h3>Mais vendidos</h3><ol>${li(L.top)}</ol></div><div><h3>Menos vendidos</h3><ol>${li([...L.flop].reverse())}</ol></div>`;
  }

  function desenhar() {
    sel.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', b.dataset.loja === ativa));
    kpis(); trimestre(); faturamento(); placar(); categoria(); notas(); uf(); produtos();
  }
  desenhar();
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(desenhar, 150); });
})();
