// La varilla del tanque. El mismo número, 1.77, pero en libras: dentro queda menos de la mitad.
export default { n: 'A fuel tank and its dipstick', de: 'Counted in kilograms', a: 'Counted in pounds', d: 'of fuel on board. The trip needs 22,300', v: t => Math.round(22300 - 12300 * t).toLocaleString('en-US') + ' kg', cam: { yaw: -.5, alto: .22, dist: 6, y: .85 },
  crea(k) {
    const { caja, cil, grupo, T, M, pon, tex, cara, F, luz } = k; [[-1.2, 0, .04, 1], [1.2, 0, .04, 1]].forEach(([x]) => caja(.05, 1.3, 1.1, 'acero', x, .7, 0, .01)); caja(2.45, .06, 1.1, 'acero', 0, .05, 0, .01); caja(2.45, 1.3, .04, 'gris', 0, .7, -.54, .01); const v = pon(new T.BoxGeometry(2.36, 1.24, .02), M.vidrio, 0, .7, .54); v.castShadow = false; caja(2.45, .05, 1.1, 'acero', 0, 1.36, 0, .01).scale.set(1, 1, 1);
    const f = pon(new T.BoxGeometry(2.34, 1, 1.04), k.std('#E9A93A', .05, .15, { transparent: true, opacity: .9 }), 0, .5, 0); f.castShadow = false;
    const es = tex(64, 1024, (x, w, h) => { x.fillStyle = '#F1EFEA'; x.fillRect(0, 0, w, h); x.fillStyle = '#16161A'; for (let i = 0; i < 40; i++) x.fillRect(0, i * 25.6, i % 5 ? 22 : 44, 3); }); const va = grupo(.45, 0, .2); caja(.09, 1.95, .035, 'blanco', 0, 1.06, 0, .008, va); cara(.088, 1.95, es, 0, 1.06, .019, va); caja(.3, .07, .1, 'rojoM', 0, 2.06, 0, .02, va); const an = caja(.15, .035, .08, 'rojo', 0, 1, 0, .008, va);
    const need = caja(2.4, .012, .012, luz('#FF5A4F', 1.2), 0, 1.13, .56, .002); need.castShadow = false;
    return (t, s) => { const h = k.lp(1.05, .47, t); f.scale.y = h; f.position.y = .08 + h / 2; f.rotation.z = Math.sin(s * 1.4) * .004; an.position.y = .08 + h; need.visible = t > .03; };
  } };
