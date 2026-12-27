// Corte del basurero: el disco abajo, y cada año una capa más encima.
export default { n: 'A cut through a landfill with a hard drive at the bottom', de: 'The night it arrived', a: 'The day in court', d: 'the same drive, one more layer every year', v: t => String(2013 + Math.round(t * 12)), cam: { yaw: -.42, alto: .7, dist: 10.9, y: 1.15 },
  crea(k) {
    const { T, std, caja, cil, grupo, sm } = k; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const C = ['#8B7355', '#6E6A5E', '#A08A62', '#5E6B5A', '#93806A', '#77695A'].map(c => std(c, .95, 0)), B = ['#D9D2C0', '#5B7FA6', '#C99A3B', '#A9B7A0', '#3C4046', '#E3DED2'].map(c => std(c, .8, 0)), G = [];
    caja(4.6, .34, 2.6, std('#55504A', .95, 0), 0, .17, 0, .06);
    for (let i = 0; i < 13; i++) { const y = .42 + i * .185, w = 4.5 - i * .17, g = grupo(0, y, 0); caja(w, .16, 2.5 - i * .07, C[i % 6], 0, 0, 0, .05, g); const z = (2.5 - i * .07) / 2; for (let j = 0; j < 9; j++) { const q = caja(.08 + r() * .2, .06 + r() * .06, .1, B[r() * 6 | 0], (r() - .5) * (w - .4), (r() - .5) * .05, z, .02, g); q.rotation.z = (r() - .5) * .7; } G.push([g, y]); }
    const d = grupo(-.5, .5, 1.45); caja(.92, .16, .62, std('#23262B', .4, .3), 0, 0, 0, .03, d); caja(.84, .03, .54, std('#C9CED2', .3, .7), 0, .09, 0, .02, d); caja(.46, .02, .3, std('#FFFFFF', .7, 0), -.08, .115, .02, .01, d); const m = std('#C4372A', .5, .1); for (const y of [.02]) { caja(1.2, .03, .04, m, 0, y - .12, .42, .01, d); caja(1.2, .03, .04, m, 0, y - .12, -.42, .01, d); caja(.04, .03, .88, m, .6, y - .12, 0, .01, d); caja(.04, .03, .88, m, -.6, y - .12, 0, .01, d); }
    return t => { G.forEach(([g, y], i) => { const a = i === 0 ? 1 : sm((i - 1) / 12 - .03, i / 12 - .02, t); g.visible = a > .01; g.position.y = y + (1 - a) * 1.3; g.scale.setScalar(.7 + .3 * a); }); };
  } };
