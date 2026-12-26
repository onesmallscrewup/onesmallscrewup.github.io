// Tres casillas para que el dinero no saliera del banco. Marcaron una.
export default { n: 'Three switches, one flipped', de: 'All three set', a: 'One set', d: t => t < .34 ? 'of the bank’s own money leaves' : 'of the bank’s own money leaves', v: t => '$' + Math.round(894 * k3(t)) + 'M', cam: { yaw: -.42, alto: .46, dist: 6.5, y: .36 },
  crea(k) {
    const { caja, cil, esf, cara, tex, F, sm, grupo, varias, T, M } = k, p = grupo(0, .4, -.1); p.rotation.x = .5; caja(2.7, .2, 1.3, 'oscuro', 0, 0, 0, .05, p);
    const q = ['FUND', 'FRONT', 'PRINCIPAL'].map((n, i) => { const x = -.86 + i * .86; cil(.2, .2, .06, 'acero', x, .12, -.12, p); cil(.12, .14, .08, 'laton', x, .17, -.12, p); const h = grupo(x, .18, -.12, p); cil(.055, .038, .5, i === 2 ? 'acero' : 'rojoM', 0, .24, 0, h); esf(.075, i === 2 ? 'acero' : 'rojoM', 0, .5, 0, h); const r = cara(.76, .19, tex(512, 128, (c, w, a) => { c.fillStyle = '#4A4D55'; c.fillRect(0, 0, w, a); c.fillStyle = '#F4F2EC'; c.font = F(74); c.textAlign = 'center'; c.fillText(n, w / 2, 88); }), x, .104, .42, p); r.rotation.x = -Math.PI / 2; return h; });
    const bill = tex(256, 110, (c, w, h) => { c.fillStyle = '#CFE0CC'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4C7A56'; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#4C7A56'; c.beginPath(); c.arc(w / 2, h / 2, 30, 0, 7); c.fill(); }), n = 70, r = k.azar(9), s = Array.from({ length: n }, () => [r(), r(), r()]);
    const b = varias(new T.BoxGeometry(.3, .006, .13), k.std('#fff', 0, .8, { map: bill }), n, () => {});
    return t => { q[2].rotation.x = -.5; q[1].rotation.x = k.lp(-.5, .5, sm(0, .12, t)); q[0].rotation.x = k.lp(-.5, .5, sm(.08, .2, t));
      b.mueve((i, o) => { const u = k.cl((t - .16 - i / n * .6) * 5), [a, e, c] = s[i]; if (!u) return o.scale.setScalar(0); o.position.set((a - .5) * 2.3, k.lp(.3, .01 + (i % 10) * .008, u * u) + Math.sin(u * 3.14) * .3, .5 + u * (.35 + c * .6)); o.rotation.set((1 - u) * 5 * e, e * 6, (1 - u) * 3); }); };
  } };
const k3 = t => Math.min(1, Math.max(0, (t - .12) / .88));
