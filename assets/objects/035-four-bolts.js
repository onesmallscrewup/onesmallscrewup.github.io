// La puerta en su marco: los cuatro tornillos se van uno por uno y ella sigue ahí, hasta que sube y sale.
export default { n: 'A green door plug in its frame, held by four bolts', de: 'As it should be', a: 'As it flew', d: 'and it still looked closed', v: t => { const n = 4 - Math.min(4, Math.floor(t * 5.4)); return t > .93 ? 'Gone' : `${n} ${n === 1 ? 'bolt' : 'bolts'}`; }, cam: { yaw: .38, alto: .45, dist: 9.2, y: 1.55 },
  crea(k) {
    const { T, std, caja, cil, grupo, sm } = k, v = std('#7F9B52', .55, .05), o = std('#5F7A40', .6, .05), a = std('#C5CACE', .28, .75), m = std('#DDDAD0', .6, 0), r = std('#C4372A', .4, .2);
    const f = grupo(0, 1.55, 0); for (const x of [-1.16, 1.16]) caja(.26, 3.5, .3, m, x, 0, -.02, .05, f); for (const y of [-1.7, 1.7]) caja(2.58, .24, .3, m, 0, y, -.02, .05, f);
    const p = grupo(0, 1.55, 0); caja(1.94, 3.06, .07, o, 0, 0, -.12, .03, p); for (const x of [-.87, .87]) caja(.13, 3.06, .22, v, x, 0, 0, .03, p); for (const y of [-1.45, -.9, -.4, .1, 1.45]) caja(1.7, .1, .18, v, 0, y, 0, .03, p); caja(.8, .98, .16, m, 0, .74, 0, .16, p); caja(.56, .72, .18, std('#9DB9CC', .15, .1), 0, .74, .005, .13, p);
    for (const s of [-1, 1]) for (const y of [-1.1, -.65, -.15, .35, .8, 1.2]) { caja(.12, .1, .12, a, s * .93, y, .1, .02, p); caja(.14, .14, .08, a, s * 1.07, y, .15, .02, f); }
    const B = [[-.8, 1.32], [.8, 1.32], [-.55, -1.33], [.55, -1.33]].map(([x, y]) => { const g = grupo(x, 1.55 + y, .24); const c = cil(.13, .13, .13, r, 0, 0, .1, g); c.rotation.x = Math.PI / 2; const d = cil(.06, .06, .5, a, 0, 0, -.12, g); d.rotation.x = Math.PI / 2; return g; });
    return t => { B.forEach((g, i) => { const q = sm(i * .185, i * .185 + .17, t); g.position.z = .24 + q * 2.1; g.position.y = 1.55 + [1.32, 1.32, -1.33, -1.33][i] - q * q * 1.3; g.rotation.z = q * 9; g.visible = q < 1; }); const s = sm(.78, .92, t), e = sm(.9, 1, t); p.position.set(0, 1.55 + s * .12 + e * .5, -e * 1.9); p.rotation.x = -e * .55; };
  } };
