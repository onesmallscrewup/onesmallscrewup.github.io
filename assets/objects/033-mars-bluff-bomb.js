// La palanca de emergencia, el gancho y la bomba: al jalar para sostenerse, el gancho se abre.
export default { n: 'A bomb hook with its emergency handle', de: 'He holds on', a: 'It lets go', d: 'pulled by one handle', v: t => t < .42 ? '7,600 pounds' : 'gone', cam: { yaw: .5, alto: .5, dist: 11.5, y: -.15 },
  crea(k) {
    const { T, std, torno, toro, cil, caja, grupo, sm, lp } = k, P = Math.PI, ol = std('#5C6338', .15, .55), ve = std('#7C8A62', .3, .5);
    caja(4.6, .3, 1, ve, 0, 2.15, 0); for (const x of [-1.9, 1.9]) cil(.08, .08, .34, 'acero', x, 2.18, .5).rotation.x = P / 2;
    cil(.09, .09, .6, 'acero', 0, 1.75, 0); const G = [-1, 1].map(s => { const g = grupo(0, 1.5, 0), a = toro(.26, .075, 'acero', 0, -.22, 0, g); a.geometry = new T.TorusGeometry(.26, .075, 16, 60, P); a.rotation.z = s > 0 ? -P / 2 : P / 2; return g; });
    const l = grupo(1.35, 1.95, .55); cil(.06, .08, 1.1, 'acero', 0, -.4, .28, l).rotation.x = -.6; const m = cil(.15, .15, .8, 'rojo', 0, -.86, .6, l); m.rotation.z = P / 2;
    const b = grupo(0, 0, 0), c = grupo(0, 0, 0, b), pts = [[.001, 1.5], [.3, 1.47], [.58, 1.33], [.78, 1.08], [.9, .7], [.93, .3], [.93, -.3], [.88, -.75], [.74, -1.12], [.52, -1.42], [.42, -1.52], [.001, -1.54]];
    torno(pts, ol, 0, 0, 0, c); for (const y of [.82, -.62]) toro(y > 0 ? .885 : .905, .035, 'amarillo', 0, y, 0, c).rotation.x = P / 2;
    for (let i = 0; i < 4; i++) { const f = grupo(0, -1.35, 0, c), q = caja(.62, .62, .05, ol, .62, 0, 0, .02, f); void q; f.rotation.y = i * P / 2 + P / 4; } c.rotation.z = -P / 2; toro(.17, .055, 'acero', 0, 1.02, 0, b);
    return t => { const j = sm(.08, .42, t), s = sm(.4, .5, t), c = Math.max(0, t - .46) / .54; l.rotation.x = .75 * j; G.forEach((g, i) => { g.rotation.z = (i ? 1 : -1) * .6 * s; }); b.position.y = -1.5 * c * c; b.rotation.z = -.28 * c; };
  } };
