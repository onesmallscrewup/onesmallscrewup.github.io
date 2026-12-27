// El radar dibuja una caja donde debería venir el misil; con las horas, la caja se corre.
export default { n: 'A missile falling through the sky while the wire box that should hold it slides away', de: 'just restarted', a: '100 hours on', d: 'meters off target', v: t => String(Math.round(t * 687)), cam: { yaw: -.55, alto: .32, dist: 20, y: 3.4 },
  crea(k) {
    const { std, caja, cil, esf, grupo, sm, lp, T } = k, O = std('#7C7F5E', .7, .1), V = std('#5E6147', .7, .1), N = std('#17181A', .6, .1), A = std('#AEB4B8', .35, .6), S = std('#C9B48C', .95, 0), R = std('#E5261F', .45, 0), Y = std('#FFD21F', .4, 0), W = std('#E6E8E9', .4, .2);
    cil(5, 5.2, .3, S, 0, -.15, 0);
    // radar plano sobre su remolque
    const g = grupo(-1.6, 0, 1); caja(4.2, .3, 1.7, V, 0, .85, 0, .05, g); for (const x of [-1.4, -.6, 1.3]) for (const z of [-.75, .75]) { const r = cil(.4, .4, .3, N, x, .4, z, g); r.rotation.x = Math.PI / 2; } caja(1.3, 1.2, 1.6, O, -1.4, 1.6, 0, .08, g); const p = grupo(.9, 1, 0); g.add(p); p.rotation.z = -.32; caja(.35, 2.6, 2.1, O, 0, 1.3, 0, .06, p); const d = cil(.85, .85, .08, A, .2, 1.5, 0, p); d.rotation.z = Math.PI / 2;
    const m = grupo(2.4, 5.6, -.6); m.rotation.z = Math.PI - .5; cil(.27, .27, 1.7, W, 0, 0, 0, m); cil(.01, .27, .8, R, 0, 1.25, 0, m); for (let i = 0; i < 4; i++) { const f = caja(.5, .5, .06, N, Math.cos(i * 1.571) * .36, -.7, Math.sin(i * 1.571) * .36, .01, m); f.rotation.y = -i * 1.571; }
    const c = grupo(2.4, 5.6, -.6), L = 1.35, B = []; for (const a of [-L, L]) for (const b of [-L, L]) { B.push(cil(.045, .045, 2 * L, Y, a, 0, b, c)); const x = cil(.045, .045, 2 * L, Y, 0, a, b, c); x.rotation.z = Math.PI / 2; const z = cil(.045, .045, 2 * L, Y, a, b, 0, c); z.rotation.x = Math.PI / 2; B.push(x, z); }
    return t => { const q = t * 5 * L; c.position.set(2.4 - q * .78, 5.6 + q * .1, -.6 - q * .1); const x = t > .2; B.forEach(b => { b.material = x ? R : Y; }); m.position.y = 5.6 + .05 * Math.sin(performance.now() / 400); };
  } };
