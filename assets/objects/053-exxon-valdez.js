// El petrolero rodea el hielo, tarda en girar y termina sobre la roca.
export default { n: 'A long tanker swinging around drifting ice and turning too late, onto the one reef in the bay', de: 'wheel over', a: 'the reef', d: 'minutes after midnight', v: t => String(Math.round(t * 4)), cam: { yaw: -.45, alto: .85, dist: 20, y: .6 },
  crea(k) {
    const { std, caja, cil, esf, forma, grupo, sm, lp, T } = k, S = std('#2F5F74', .25, .3), C = std('#7A2B22', .55, .1), D = std('#8A3A30', .6, .1), W = std('#EEF0F1', .5, .1), N = std('#17181A', .5, .1), I = std('#E8F3F6', .35, .05), R = std('#4B4F45', .9, 0), Y = std('#FFD21F', .4, 0), O = std('#121314', .15, .4);
    cil(6.2, 6.2, .3, S, 0, -.15, 0);
    for (const [x, z, r] of [[-3.4, -2, .7], [-2.7, -3, .5], [-4.1, -1, .55], [-2.9, -1, .4]]) { const e = esf(r, I, x, .12, z); e.scale.set(1.2, .7, 1); e.rotation.y = x * 3; }
    for (const [x, z, r] of [[1.6, 2.5, .8], [2.3, 2.9, .55], [1.1, 3, .5]]) { const e = esf(r, R, x, -.12, z); e.scale.set(1.2, .55, 1); }
    cil(.05, .07, 1.1, W, 4.6, .55, -.4); const l = esf(.16, Y, 4.6, 1.15, -.4);
    const g = grupo(0, 0, 0), s = new T.Shape(); s.moveTo(-.52, -2.6); s.lineTo(.52, -2.6); s.lineTo(.55, 1.8); s.quadraticCurveTo(.45, 2.5, 0, 2.9); s.quadraticCurveTo(-.45, 2.5, -.55, 1.8); const h = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .5, bevelEnabled: false }), C); h.rotation.x = Math.PI / 2; h.position.y = .56; h.castShadow = true; g.add(h);
    for (let i = 0; i < 5; i++) caja(.86, .05, .6, D, 0, .58, -1.1 + i * .74, .01, g); caja(.09, .09, 3.9, W, 0, .64, .4, .02, g); caja(.95, .75, .55, W, 0, .95, -2.05, .03, g); caja(1.06, .14, .3, N, 0, 1.24, -1.9, .02, g); caja(.3, .5, .3, N, 0, 1.4, -2.3, .03, g);
    const o = cil(1, 1, .03, O, 1.5, .03, 1.2);
    return t => { const u = t * .82, v = sm(.35, 1, t); g.position.set(lp(-.6, 1.15, u) - v * .55, .05 * Math.sin(t * 9) * 0 + .06 * sm(.93, 1, t), lp(-3.4, 1.25, u)); g.rotation.y = lp(.32, -.32, v); g.rotation.x = -.04 * sm(.93, 1, t); const q = sm(.9, 1, t); o.visible = q > .02; o.scale.set(.4 + 1.9 * q, 1, .4 + 1.4 * q); l.scale.setScalar(1 + .25 * Math.sin(performance.now() / 250)); };
  } };
