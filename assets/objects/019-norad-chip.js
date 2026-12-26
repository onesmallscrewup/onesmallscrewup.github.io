// El chip rojo escribe doses donde iban ceros. La pantalla cuenta misiles que no existen.
const E = ['000', '002', '200', '222', '2200'], cual = t => t < .12 ? 0 : t < .35 ? 1 : t < .58 ? 2 : t < .82 ? 3 : 4;
export default { n: 'A computer chip and a missile counter', de: 'A quiet night', a: 'The third call', d: 'missiles on the screen. In the sky, none', v: t => (+E[cual(t)]).toLocaleString('en-US'), cam: { yaw: -.5, alto: .34, dist: 6.6, y: .72 },
  crea(k) {
    const { T, caja, cil, grupo, std, tex, cara, tubo, luz, FM, F, varias, sm } = k; caja(3.3, .08, 2, std('#1F6B4A', .05, .55), 0, .04, 0, .02);
    const pi = (p, m = 'laton') => tubo(p.map(([x, z]) => [x, .085, z]), .012, m); for (let i = 0; i < 7; i++) { const x = -.6 + i * .2; pi([[x, .1], [x, -.25 - (i % 3) * .07], [x * 1.25, -.5], [x * 1.25, -.62]]); pi([[x, .66], [x, .82], [x + (i - 3) * .16, .95]]); }
    const M = [[-1.35, .55], [-1.35, .1], [1.35, .55], [1.35, .1], [1.35, -.35], [-1.35, -.35]]; M.forEach(([x, z], i) => { if (i % 3 === 2) { cil(.1, .1, .22, 'azul', x, .19, z); } else caja(.34, .1, .2, 'negro', x, .13, z, .01); });
    const g = grupo(0, .08, .38); const c = caja(1.55, .22, .5, 'rojoM', 0, .24, 0, .03, g); const e = cara(1.2, .3, tex(600, 150, d => { d.fillStyle = '#EE2E22'; d.fillRect(0, 0, 600, 150); d.fillStyle = '#fff'; d.font = FM(84); d.textAlign = 'center'; d.fillText('46 CENTS', 300, 104); }), .06, .352, 0, g); e.rotation.x = -Math.PI / 2; cil(.035, .035, .01, 'negro', -.66, .35, .12, g);
    const P = []; for (let i = 0; i < 7; i++) [-1, 1].forEach(s => { const q = caja(.075, .26, .03, i === 3 && s < 0 ? luz('#FFB020', 0) : 'acero', -.6 + i * .2, .12, s * .275, .005, g); if (i === 3 && s < 0) P.push(q); });
    const p = grupo(0, .1, -.72); p.rotation.x = -.12; caja(2.3, 1.15, .16, 'negro', 0, .64, 0, .05, p); [-.8, .8].forEach(x => caja(.1, .14, .1, 'oscuro', x, .04, 0, .01, p)); const dib = s => (d, w, h) => { d.fillStyle = '#0A0D0B'; d.fillRect(0, 0, w, h); d.fillStyle = 'rgba(255,90,72,.12)'; d.font = FM(300); d.textAlign = 'center'; d.fillText('8'.repeat(Math.max(3, s.length)), w / 2, h * .72); d.fillStyle = s === '000' ? '#7FD6A0' : '#FF5A48'; d.fillText(s, w / 2, h * .72); };
    const tx = tex(960, 440, dib('000')); cara(2.12, .97, tx, 0, .64, .083, p, { emissive: '#fff', emissiveMap: tx, emissiveIntensity: .9 }); let u = 0;
    return (t, s) => { const n = cual(t); if (n !== u) { u = n; tx.pinta(dib(E[n])); } P[0].material.emissiveIntensity = n ? 2 + Math.sin(s * 12) * 1.6 : 0; };
  } };
