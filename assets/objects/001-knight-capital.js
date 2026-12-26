// Ocho servidores. Siete recibieron el código nuevo; el octavo despierta un programa muerto y empieza a soltar órdenes.
export default { n: 'Eight trading servers', de: '9:30, market opens', a: '10:15, they stop it', d: 'lost, all through server eight', v: t => '$' + Math.round(460 * t) + 'M', cam: { yaw: -.5, alto: .16, dist: 6.6, y: .84 },
  crea(k) {
    const { M, caja, cil, grupo, varias, luz, sm, T, cara, tex, F } = k; caja(1.5, 1.86, .95, 'oscuro', 0, .95, -.06, .03); caja(1.36, 1.72, .1, 'negro', 0, .95, .4, .01);
    const vs = []; for (let i = 0; i < 8; i++) { const mal = i === 5, q = grupo(0, 1.68 - i * .208, .1); caja(1.3, .17, .8, mal ? 'rojoM' : 'acero', 0, 0, 0, .014, q); for (let j = 0; j < 9; j++) caja(.07, .09, .02, 'negro', -.5 + j * .088, 0, .405, .006, q); [0, 1].forEach(j => { const l = k.esf(.016, luz(mal ? '#FF5A3C' : '#7DFFB0', 2.4), .42 + j * .08, 0, .405, q); l.castShadow = false; vs.push([l, mal]); }); if (mal) k.ocho = q; }
    const n = 90, r = k.azar(4), s = Array.from({ length: n }, () => [r(), r(), r(), r()]);
    const map = tex(256, 160, (x, w, h) => { x.fillStyle = '#FBF9F3'; x.fillRect(0, 0, w, h); x.fillStyle = '#16161A'; x.font = F(64); x.fillText('BUY', 26, 82); x.fillStyle = '#B9B5AB'; x.fillRect(26, 106, 190, 12); x.fillRect(26, 128, 130, 12); });
    const o = varias(new T.BoxGeometry(.19, .004, .12), k.std('#fff', 0, .8, { map }), n, () => {});
    return (t, s0) => {
      k.ocho.position.z = .1 + .42 * sm(0, .14, t); vs.forEach(([l, mal], i) => l.material.emissiveIntensity = mal ? 1 + 2.5 * (Math.sin(s0 * 16 + i) > 0) * Math.min(1, t * 9) : 2.2);
      o.mueve((i, q) => { const u = (t * 1.25 - i / n) * 5, p = k.cl(u), [a, b, c, d] = s[i]; if (u <= 0) return q.scale.setScalar(0); const lejos = .7 + c * .85, giro = (a - .5) * 1.7; q.position.set((a - .5) * .9 + Math.sin(giro) * lejos * p, k.lp(.62, .012 + (i % 14) * .006, p * p) + Math.sin(p * Math.PI) * .22, .95 + Math.cos(giro) * lejos * p * .62); q.rotation.set((1 - p) * b * 5, d * 6 * p, (1 - p) * a * 4); });
    };
  } };
