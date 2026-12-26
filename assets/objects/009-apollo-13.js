// El interruptor del tanque de oxígeno: hecho para 28 voltios, recibió 65. Los contactos se soldaron.
export default { n: 'The switch inside the oxygen tank', de: 'Built for 28 volts', a: 'Fed 65 volts', d: t => t < .75 ? 'across a switch made for 28' : 'and the contacts are welded shut', v: t => Math.round(28 + 37 * Math.min(1, t / .75)) + ' V', cam: { yaw: .42, alto: .24, dist: 5.4, y: .72 },
  crea(k) {
    const { caja, cil, esf, grupo, luz, sm, tubo, T, std } = k; caja(2.5, .16, 1.1, 'hueso', 0, .08, 0, .04); [-.95, .95].forEach(x => { caja(.22, .5, .6, 'laton', x, .4, 0, .02); cil(.09, .09, .1, 'acero', x, .7, 0); caja(.16, .025, .03, 'negro', x, .755, 0, .003); });
    const abajo = caja(1.25, .05, .4, 'cobre', .32, .5, 0, .012), con = cil(.1, .12, .07, 'rojoM', -.18, .56, 0), br = grupo(-.95, .7, 0); caja(1.1, .045, .4, 'cobre', .5, 0, 0, .012, br); const c2 = cil(.12, .1, .07, 'rojoM', .77, -.055, 0, br); caja(.22, .4, .5, 'laton', 0, -.1, 0, .02, br);
    const ch = esf(.09, luz('#FFB25A', 6), -.18, .62, 0); ch.castShadow = false; const L = new T.PointLight('#FF9A4A', 0, 4); L.position.set(-.18, .75, .35); k.g.add(L);
    tubo([[-.95, .75, 0], [-1.3, 1, .1], [-1.7, .9, .3], [-2.1, .3, .5]], .045, std('#E5261F', 0, .5)); tubo([[.95, .75, 0], [1.3, 1, .1], [1.7, .9, .3], [2.1, .3, .5]], .045, 'negro');
    const hot = con.material = con.material.clone(); c2.material = hot; hot.emissive = new T.Color('#FF4A12');
    return (t, s) => { const h = sm(.2, .8, t), ab = t < .1 ? .34 : k.lp(.34, 0, sm(.1, .35, t)); br.rotation.z = ab; const arc = t > .3 && t < .97 ? .6 + .4 * Math.sin(s * 47) * Math.sin(s * 31) : t >= .97 ? .25 : 0; ch.visible = arc > .1 && t < .99; ch.scale.setScalar(.4 + arc * h); L.intensity = arc * h * 9; hot.emissiveIntensity = h * 1.7; };
  } };
