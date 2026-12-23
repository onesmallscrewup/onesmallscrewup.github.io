// El menú de la alerta: dos opciones casi iguales. Una avisa de un simulacro; la otra, a todo el estado.
export default { n: 'The alert panel', de: 'Drill', a: 'Real alert', d: t => t < .5 ? 'until anyone told Hawaii it was false' : 'until anyone told Hawaii it was false', v: t => Math.round(38 * t) + ' min', cam: { yaw: .34, alto: .52, dist: 5.6, y: .52 },
  crea(k) {
    const { caja, cil, cara, tex, F, sm, grupo, luz, T } = k, p = grupo(0, .42, 0); p.rotation.x = .42; caja(2.5, .26, 1.5, 'gris', 0, 0, 0, .06, p); caja(2.36, .04, 1.36, 'negro', 0, .14, 0, .02, p);
    const rot = (t, c) => tex(512, 128, (x, w, h) => { x.fillStyle = '#1E2026'; x.fillRect(0, 0, w, h); x.fillStyle = c; x.font = F(62); x.textAlign = 'center'; x.fillText(t, w / 2, 86); });
    const b = [[-.58, 'TEST ALERT', 'amarillo'], [.58, 'ALERT', 'rojo']].map(([x, t, m]) => { cil(.36, .38, .08, 'oscuro', x, .18, -.12, p); const c = cil(.29, .31, .2, m, x, .28, -.12, p); const r = cara(.92, .23, rot(t, '#F4F2EC'), x, .166, .47, p); r.rotation.x = -Math.PI / 2; return c; });
    const on = [0, 1, 2].map(i => { const a = k.toro(.42 + i * .22, .012, luz('#FF4A3C', 1.4), .58, .34, -.12, p); a.rotation.x = Math.PI / 2; a.material.transparent = true; a.castShadow = false; return a; });
    return (t, s) => { b[0].position.y = .28; b[1].position.y = .28 - .1 * sm(0, .1, t); on.forEach((a, i) => { const u = (s * .35 + i / 3) % 1; a.scale.setScalar(.7 + u * 1.5); a.material.opacity = (1 - u) * sm(.06, .2, t); a.visible = t > .05; }); };
  } };
