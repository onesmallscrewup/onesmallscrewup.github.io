// Una colmena con rejilla: al mover el control sube la rejilla, salen las obreras y por fin la reina.
export default { n: 'A beehive with a metal screen on the door; the screen lifts off and the queen walks out', de: 'screen on', a: 'screen off', d: 'queens gone, out of 35 hives', v: t => String(Math.round(Math.max(0, (t - .3) / .7) * 26)), cam: { yaw: -.5, alto: .5, dist: 18, y: 2.3 },
  crea(k) {
    const { std, caja, cil, esf, toro, grupo, sm, lp } = k, W = std('#EDE6D3', .75, 0), D = std('#C9A66B', .7, 0), N = std('#17181A', .6, 0), A = std('#C3C8CC', .3, .75), Y = std('#E0A21A', .5, 0), R = std('#E5261F', .5, 0), G = std('#8FA36A', .9, 0);
    cil(4.6, 4.8, .3, G, 0, -.15, 0); for (const x of [-2, 2]) caja(.5, .7, 3.6, D, x, .35, 0, .04); caja(5.2, .3, 5, D, 0, .85, .4, .04);
    caja(4.8, 2, 3.8, W, 0, 2, 0, .06); caja(4.8, 1.3, 3.8, W, 0, 3.7, 0, .06); caja(5.2, .3, 4.2, A, 0, 4.5, 0, .05); caja(3.2, .42, .1, N, 0, 1.3, 1.9);
    const s = grupo(0, 1.35, 2.06); for (const y of [-.32, .32]) caja(3.7, .1, .08, A, 0, y, 0, .02, s); for (let i = 0; i < 19; i++) cil(.035, .035, .64, A, -1.75 + i * .194, 0, 0, s);
    const abeja = (g, c, l) => { const o = grupo(0, 0, 0); esf(.13, c, 0, 0, l * .16, o).scale.set(1, .9, l); esf(.11, N, 0, .02, -.1, o); for (const x of [-1, 1]) { const w = esf(.12, A, x * .13, .1, .08, o); w.scale.set(.9, .12, 1.7); w.rotation.y = x * .5; } return o; };
    const B = [...Array(16)].map((_, i) => ({ o: abeja(0, Y, 1.4), a: i * 2.4, h: 2.2 + (i * 7 % 10) * .3, r: 3.2 + (i * 3 % 5) * .35, d: i / 22 })), Q = abeja(0, R, 2.6);
    return t => { const u = sm(0, .3, t); s.position.set(lp(0, 3.2, u), lp(1.35, 1.5, u) + Math.sin(u * Math.PI) * 1.6, lp(2.06, 3, u)); s.rotation.z = -u * 1.25;
      B.forEach(b => { const e = sm(.25 + b.d * .7, .55 + b.d * .7, t), a = b.a + t * 5; b.o.position.set(lp(b.a % 3 - 1.5, Math.cos(a) * b.r, e), lp(1.2, b.h + .3 * Math.sin(a * 3), e), lp(2.35, Math.sin(a) * b.r + .6, e)); b.o.rotation.y = -a * e; });
      const q = sm(.5, 1, t); Q.position.set(lp(0, -1.4, q), lp(1.2, 3.4, q * q), lp(1.7, 5, q)); Q.rotation.y = Math.PI + q * .5; Q.scale.setScalar(1.5); };
  } };
