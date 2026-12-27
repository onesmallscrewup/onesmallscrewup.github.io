// La hoja y la barrera: cuando la hoja se levanta, la barrera sube. Nadie dio la orden.
export default { n: 'A typed sheet of paper in front of a border barrier', de: 'The rule', a: 'What people heard', d: 'one page, no start time', v: t => t < .5 ? 'Apply for a visa' : 'The gate is open', cam: { yaw: -.32, alto: .75, dist: 9.4, y: .75 },
  crea(k) {
    const { T, std, caja, cil, grupo, sm, lp } = k;
    const cv = (w, h, f) => { const v = document.createElement('canvas'); v.width = w; v.height = h; f(v.getContext('2d'), w, h); const x = new T.CanvasTexture(v); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 8; return x; };
    const hoja = cv(840, 1180, (g, w, h) => { g.fillStyle = '#F6F1E2'; g.fillRect(0, 0, w, h); g.fillStyle = '#22252B'; g.font = '700 58px "IBM Plex Mono",monospace'; g.fillText('TRAVEL RULE', 70, 130); g.font = '500 40px "IBM Plex Mono",monospace'; ['Requests for private', 'trips can be made.', '', 'Permits issued at', 'short notice.', '', 'Visas for permanent', 'exit: without delay.'].forEach((s, i) => g.fillText(s, 70, 250 + i * 66)); g.fillStyle = '#C4372A'; g.fillText('Starts:', 70, 900); g.strokeStyle = '#C4372A'; g.lineWidth = 6; g.setLineDash([18, 14]); g.beginPath(); g.moveTo(260, 906); g.lineTo(740, 906); g.stroke(); });
    const franja = cv(1024, 64, (g, w, h) => { g.fillStyle = '#F2F0E8'; g.fillRect(0, 0, w, h); g.fillStyle = '#C4372A'; for (let i = 0; i < 6; i++) g.fillRect(i * 171, 0, 85, h); });
    const poste = std('#3E464F', .5, .3), claro = std('#D9D6CB', .7, 0);
    caja(.62, 1.5, .62, poste, -2.35, .75, -1.1, .05); caja(.5, .1, .5, claro, -2.35, 1.55, -1.1, .03); caja(.34, 1.05, .34, poste, 2.35, .52, -1.1, .04);
    const eje = grupo(-2.35, 1.22, -.72), b = new T.Mesh(new T.BoxGeometry(5, .17, .13), new T.MeshStandardMaterial({ map: franja, roughness: .5 })); b.position.x = 2.28; b.castShadow = true; eje.add(b); caja(.7, .42, .3, poste, -.42, 0, 0, .04, eje); cil(.13, .13, .3, claro, 0, 0, .08, eje).rotation.x = Math.PI / 2;
    const p = new T.Mesh(new T.PlaneGeometry(1.5, 2.1, 1, 24), new T.MeshStandardMaterial({ map: hoja, roughness: .9, side: T.DoubleSide })); p.castShadow = true; const q = p.geometry.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, .07 * Math.cos(q.getY(i) * 2.4)); p.geometry.computeVertexNormals(); const g = grupo(.15, 0, .9); g.add(p);
    return t => { const a = sm(.15, .85, t); g.position.y = lp(1.12, 1.3, a); p.rotation.set(lp(-.2, -.06, a), lp(.12, -.22, a), lp(-.05, .03, a)); eje.rotation.z = lp(0, 1.12, a); };
  } };
