// Cajas dentro de cajas: al mover el control se abre una tras otra, y al fondo está la llave.
export default { n: 'Six boxes, one inside another, opening one by one until a key appears inside the last', de: 'closed', a: 'all open', d: 'boxes open', v: t => String(Math.min(5, Math.floor(t * 5.4))), cam: { yaw: -.55, alto: .5, dist: 16, y: 2.3 },
  crea(k) {
    const { std, caja, toro, grupo, sm, lp } = k, B = [], C = ['#2F5FA8', '#D9A92E', '#4A8A6A', '#B8622E', '#6B5AA0'];
    for (let i = 0; i < 5; i++) { const s = 4.2 - i * .74, h = 2.5 - i * .3, m = std(C[i], .55, .05), g = grupo(0, .02 + i * .1, 0), e = .09; caja(s, e, s, m, 0, e / 2, 0, .01, g); for (const q of [-1, 1]) { caja(s, h, e, m, 0, h / 2, q * (s - e) / 2, .01, g); caja(e, h, s, m, q * (s - e) / 2, h / 2, 0, .01, g); } const t = grupo(0, h + .02 * (5 - i), -s / 2); g.add(t); caja(s + .06, .1, s + .06, m, 0, .05, s / 2, .02, t); B.push(t); }
    const me = std('#E5261F', .35, .3), K = grupo(0, .9, 0); const r = toro(.3, .09, me, 0, .62, 0, K); void r; caja(.15, 1, .09, me, 0, -.1, 0, .02, K); caja(.24, .12, .09, me, .17, -.5, 0, .01, K); caja(.24, .12, .09, me, .17, -.28, 0, .01, K);
    return t => { B.forEach((b, i) => { b.rotation.x = -1.9 * sm(i * .185, i * .185 + .16, t); b.visible = true; }); const q = sm(.86, 1, t); K.position.y = lp(.9, 3.3, q); K.rotation.y = 6 * q; K.visible = t > .8; };
  } };
