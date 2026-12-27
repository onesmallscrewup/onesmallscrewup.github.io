// Una resistencia enorme: la tercera franja pasa de naranja a verde y la luz empieza a latir.
export default { n: 'A resistor with colored stripes on a small circuit, and a light that starts to pulse when one stripe changes color', de: 'the right part', a: 'the wrong part', d: 'on the third stripe', v: t => t < .5 ? '10,000 ohms' : '1,000,000 ohms', cam: { yaw: .28, alto: .46, dist: 11.8, y: .8 },
  crea(k) {
    const { T, std, caja, cil, esf, toro, grupo, sm } = k, me = std('#B4B6B0', .3, .7), la = std('#C39A4E', .3, .7), ne = std('#17181A', .5, .1);
    caja(6.4, .28, 3.6, std('#6A3D20', .6, 0), 0, .14, 0, .06); for (const x of [-2.9, 2.9]) for (const z of [-1.5, 1.5]) cil(.1, .1, .06, la, x, .3, z);
    const R = grupo(-.55, 1.25, .25), cu = std('#C08F60', .5, 0), b = cil(.62, .62, 2.9, cu, 0, 0, 0, R); b.rotation.z = Math.PI / 2; for (const x of [-1.45, 1.45]) { const e = esf(.62, cu, x, 0, 0, R); e.scale.x = .32; }
    const fr = (x, c, w = .3) => { const m = std(c, .4, 0), f = cil(.635, .635, w, m, x, 0, 0, R); f.rotation.z = Math.PI / 2; return m; }; fr(-1, '#5B2F17'); fr(-.45, '#141210'); const f3 = fr(.1, '#E2701C'); fr(1, '#B8913A', .2);
    for (const s of [-1, 1]) { const p = cil(.07, .07, .8, me, s * 2, 0, 0, R); p.rotation.z = Math.PI / 2; const q = cil(.07, .07, 1.05, me, s * 2.4, -.5, 0, R); void q; esf(.075, me, s * 2.4, 0, 0, R); esf(.16, me, s * 2.4, -.95, 0, R); }
    const li = new T.MeshStandardMaterial({ color: '#FF9A4A', emissive: '#FF5A10', emissiveIntensity: .1, roughness: .3 }); cil(.3, .34, .34, la, 2.45, .45, -.75); esf(.3, li, 2.45, .82, -.75);
    for (const x of [-1.9, -.6]) { cil(.34, .34, .5, me, x, .55, -1.05); cil(.42, .42, .06, me, x, .32, -1.05); } cil(.44, .44, .62, std('#8A2F1A', .4, .1), .9, .6, -1.05); void toro; void ne;
    const A = new T.Color('#E2701C'), B = new T.Color('#2C7A3D');
    return (t, s = 0) => { const m = sm(.42, .56, t), a = typeof s === 'number' ? s : 0, u = ((a % 1) + 1) % 1; f3.color.copy(A).lerp(B, m); li.emissiveIntensity = .1 + m * (.35 + 2 * Math.exp(-u * 6)); };
  } };
