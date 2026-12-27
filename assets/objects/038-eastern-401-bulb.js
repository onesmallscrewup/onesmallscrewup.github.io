// El tablero: tres luces, la del medio apagada, y al lado un altímetro que baja sin que nadie lo mire.
const alt = t => { const m = 36 + t * 6.2; return m < 37 ? 2000 : m < 40.6 ? 2000 - (m - 37) / 3.6 * 250 : m < 41.67 ? 1750 - (m - 40.6) / 1.07 * 850 : Math.max(0, 900 - (m - 41.67) / .53 * 900); };
export default { n: 'A cockpit panel with one dark landing gear light, next to an altimeter that is falling', de: '11:36 p.m.', a: '11:42 p.m.', d: 'on the altimeter', v: t => `${(Math.round(alt(t) / 50) * 50).toLocaleString('en-US')} feet`, cam: { yaw: -.42, alto: .42, dist: 9.4, y: 1.55 },
  crea(k) {
    const { T, std, caja, cil, esf, toro, grupo, sm } = k, gris = std('#4B5356', .75, .1), ne = std('#191B1D', .55, .1);
    caja(6.4, .3, 2.6, std('#2B2F32', .7, .1), 0, .15, .3, .08); caja(6.2, 3.2, .4, gris, 0, 1.9, -.3, .1);
    for (const x of [-2.85, 2.85]) for (const y of [.6, 3.2]) { const c = cil(.09, .09, .06, std('#9AA0A3', .4, .6), x, y, -.08); c.rotation.x = Math.PI / 2; }
    caja(2.7, 1.5, .1, ne, -1.45, 2, -.06, .05); [-.8, 0, .8].forEach((x, i) => { const on = i !== 1, b = caja(.56, .56, .16, new T.MeshStandardMaterial({ color: on ? '#2FBF63' : '#1D2A22', emissive: '#2BFF7A', emissiveIntensity: on ? .7 : 0, roughness: .35 }), -1.45 + x, 2, .03, .07); b.castShadow = true; });
    const D = grupo(1.45, 1.95, -.06), a = toro(1.02, .09, std('#A9AEB1', .35, .6), 0, 0, 0); D.add(a); const f = cil(1, 1, .1, ne, 0, 0, 0, D); f.rotation.x = Math.PI / 2;
    const bl = std('#EDEBE2', .6, 0); for (let i = 0; i < 20; i++) { const g = -i * Math.PI / 10, L = i % 2 ? .1 : .2, q = caja(.035, L, .03, bl, Math.sin(-g) * (.88 - L / 2), Math.cos(g) * (.88 - L / 2), .07, .005, D); q.rotation.z = g; }
    const m = new T.Group(); m.position.z = .11; D.add(m); caja(.07, .78, .03, bl, 0, .32, 0, .01, m); cil(.09, .09, .06, bl, 0, 0, 0, m).rotation.x = Math.PI / 2; const h = new T.Group(); h.position.z = .15; D.add(h); caja(.1, .5, .03, std('#E5261F', .5, 0), 0, .2, 0, .01, h);
    const am = new T.MeshStandardMaterial({ color: '#7A5A1A', emissive: '#FFB52E', emissiveIntensity: .9, roughness: .4 }); caja(.5, .16, .08, am, 1.45, .72, -.06, .03);
    const ta = grupo(-.2, .42, 1); caja(.7, .16, .5, std('#2F8F55', .4, 0), 0, 0, 0, .06, ta); for (const x of [-.16, .16]) { const b = cil(.06, .06, .3, std('#D9D3BE', .3, .1), x, .2, 0, ta); void b; esf(.075, std('#3A3530', .3, .1), x, .38, 0, ta); } ta.rotation.y = .5;
    return t => { const v = alt(t); m.rotation.z = -(v / 1000) * Math.PI * 2; h.rotation.z = -(v / 10000) * Math.PI * 2; am.emissiveIntensity = .9 * (1 - sm(.14, .18, t)); };
  } };
