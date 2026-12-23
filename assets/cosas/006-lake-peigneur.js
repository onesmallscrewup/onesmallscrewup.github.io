// Corte del suelo: el lago arriba, la mina de sal abajo y una broca de 14 pulgadas en medio.
export default { n: 'A lake above a salt mine', de: 'Drilling where the map says', a: 'Three hours later', d: 'of the lake left', v: t => Math.round(100 * (1 - Math.max(0, (t - .3) / .7))) + '%', cam: { yaw: .55, alto: .3, dist: 7.2, y: .98 },
  crea(k) {
    const { caja, cil, grupo, T, sm, pon, M, toro } = k; const w = 2.8, d = 1.5; caja(w, .1, d, 'piedra', 0, .05, 0, .01); [-1.05, -.35, .35, 1.05].forEach(x => caja(.34, .5, d, 'blanco', x, .35, 0, .01)); caja(w, .2, d, 'blanco', 0, .7, 0, .01); caja(w, .34, d, 'tierra', 0, .97, 0, .01);
    [[-1.27, .26, d], [1.27, .26, d]].forEach(([x, a, b]) => caja(a, .3, b, 'verde', x, 1.29, 0, .02)); [[-.62, .26], [.62, .26]].forEach(([z, b]) => caja(2.29, .3, b, 'verde', 0, 1.29, z, .02));
    const ag = pon(new T.BoxGeometry(2.28, .24, .98), M.agua, 0, 1.26, 0), ab = pon(new T.BoxGeometry(w - .02, .5, d - .02), M.agua.clone(), 0, .1, 0);
    const pl = grupo(.35, 1.5, 0); caja(.62, .05, .46, 'gris', 0, 0, 0, .01, pl); [-.24, .24].forEach(x => [-.17, .17].forEach(z => { cil(.018, .018, .5, 'acero', x, -.2, z, pl); const m = cil(.014, .014, .8, 'amarillo', x * .6, .42, z * .6, pl); m.rotation.z = x * .9; m.rotation.x = -z * .9; }));
    const br = grupo(.35, 0, 0); cil(.028, .028, 1.5, 'acero', 0, .75, 0, br); cil(.075, .02, .16, 'rojoM', 0, -.05, 0, br);
    const rem = [0, 1, 2, 3].map(i => { const a = toro(.1 + i * .085, .016 - i * .002, 'blanco', .35, 1.36, 0, k.g, 5); a.rotation.x = Math.PI / 2; a.castShadow = false; return a; });
    return (t, s) => { const b = sm(0, .3, t), u = k.cl((t - .3) / .7); br.position.y = k.lp(1.36, .66, b); br.rotation.y = s * 5 * (t < .5); pl.position.y = 1.5 - sm(.42, .7, t) * .5; pl.rotation.z = sm(.4, .7, t) * .75; pl.position.x = .35; br.visible = t < .62; ag.scale.y = Math.max(.001, 1 - u); ag.position.y = 1.14 + .12 * (1 - u); ag.visible = u < .99; ab.scale.y = Math.max(.001, u); ab.position.y = .1 + .25 * u; ab.visible = u > .01; rem.forEach((a, i) => { a.visible = u > .02 && u < .95; a.position.y = 1.27 + .24 * (.5 - u) - .02 + i * .012; a.rotation.z = -s * (5 - i); }); };
  } };
