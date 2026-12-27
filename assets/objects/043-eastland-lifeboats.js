// Barco de cartón visto de tres cuartos: al mover el control se suman botes en el techo y se inclina cada vez más.
export default { n: 'A cardboard ship tied to a dock that leans further as lifeboats are added to its roof', de: '6 boats', a: '11 boats', d: 'lifeboats up top', v: t => String(6 + Math.round(t * 5)), cam: { yaw: -.6, alto: .42, dist: 17, y: 2.2 },
  crea(k) {
    const { std, caja, cil, ext, forma, grupo, sm } = k, B = std('#EADFC8', .85, 0), G = std('#5D5850', .85, 0), A = std('#D9A92E', .7, .05), R = std('#BF4A35', .7, 0), M = std('#8A6A45', .85, 0), W = std('#4D7D99', .35, .1);
    caja(9, .3, 7, W, 0, .15, 0, .02); caja(2, 1.5, 7, M, 4.6, .75, 0, .05);
    const s = grupo(0, .9, 0);
    caja(2.4, 1.3, 5.4, B, 0, .3, 0, .12, s); caja(2.44, .6, 5.44, G, 0, -.1, 0, .12, s); caja(2.1, .75, 4.6, B, 0, 1.33, 0, .04, s); caja(1.9, .65, 4, B, 0, 2.03, 0, .04, s);
    for (let i = 0; i < 7; i++) for (const x of [-1.06, 1.06]) caja(.03, .28, .3, G, x, 1.35, -1.9 + i * .63, .01, s);
    for (const z of [-.8, .9]) cil(.26, .26, 1.5, A, 0, 3.1, z, s);
    const L = []; for (let i = 0; i < 11; i++) { const f = i < 8 ? 0 : 1, j = f ? i - 8 : Math.floor(i / 2), x = f ? -.72 : (i % 2 ? .72 : -.72), b = caja(.42, .24, .85, i < 6 ? B : R, x, 2.5 + f * .27, -1.5 + j * 1, .1, s); L.push(b); }
    return t => { const n = 6 + t * 5; L.forEach((b, i) => { b.visible = i < n + .01; }); s.rotation.z = .035 + .3 * sm(.1, 1, t); s.position.y = .95 - .1 * t; };
  } };
