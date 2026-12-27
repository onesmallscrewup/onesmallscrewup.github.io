// El encendido del carro: la llave con un llavero pesado se balancea y cae de RUN a ACC.
export default { n: 'A car ignition with a key and a heavy key ring that swings and turns the key from Run to Accessory', de: 'light keys', a: 'heavy keys', d: 'position of the key', v: t => t < .62 ? 'Run' : 'Accessory', cam: { yaw: -.5, alto: .22, dist: 10.8, y: 1.75 },
  crea(k) {
    const { T, std, caja, cil, toro, grupo, sm, lp } = k, me = std('#B9BDBF', .3, .7), ne = std('#1A1C1F', .55, .1), la = std('#C39A4E', .3, .7);
    caja(4.6, .3, 2.6, std('#3A3E43', .7, .1), 0, .15, 0, .1); caja(3.4, 3.6, .7, std('#2A2D31', .75, .05), 0, 2, -.75, .2);
    const a = cil(.92, 1, .3, ne, 0, 2.75, -.3); a.rotation.x = Math.PI / 2; const b = cil(.62, .62, .22, me, 0, 2.75, -.12); b.rotation.x = Math.PI / 2;
    [[-.55, '#F2F2EE'], [0, '#F2F2EE'], [.55, '#E5261F']].forEach(([r, c]) => { const m = caja(.09, .26, .05, std(c, .5, 0), Math.sin(-r) * 1.24, 2.75 + Math.cos(r) * 1.24, -.38, .02); m.rotation.z = r; });
    const K = grupo(0, 2.75, 0); caja(.16, .34, .5, me, 0, 0, .1, .02, K); const h = cil(.56, .56, .2, ne, 0, 0, .78, K); h.rotation.z = Math.PI / 2; h.scale.set(1, 1, .8);
    const C = grupo(0, 2.6, .98); C.add(toro(.42, .045, me, 0, -.36, 0));
    const P = []; for (let i = 0; i < 8; i++) { const g = new T.Group(), m = i % 3 ? me : la; g.add(toro(.2, .07, m, 0, -.18, 0)); caja(.15, 1, .06, m, 0, -.86, 0, .02, g); caja(.1, .09, .06, m, .11, -1.1, 0, .01, g); g.position.y = -.72; g.rotation.set(0, i * .6, (i - 3.5) * .17); C.add(g); P.push(g); }
    const t1 = caja(.6, .9, .24, std('#A8201A', .45, .05), .12, -1.35, .3, .1, C); void t1;
    return t => { const n = 1 + Math.round(t * 7), q = sm(.58, .64, t), a = lp(-.55, 0, q); P.forEach((p, i) => { p.visible = i < n; }); t1.visible = t > .45; K.rotation.z = -a; C.position.x = Math.sin(-a) * -.12; C.rotation.z = .24 * Math.sin(t * 22) * (.35 + t); };
  } };
