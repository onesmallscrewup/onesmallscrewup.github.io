// Centrífuga del interactivo de 029. cosa.pon(alDerecho, g) la controla.
import { interruptor } from './029-genesis-capsule.js';
const O = { n: 'A centrifuge with the switch on its arm', de: '', a: '', d: '', v: () => '', cam: { yaw: -.3, alto: .5, dist: 7.2, y: .75 }, r: true, f: 0, pon(r, f) { O.r = r; O.f = f; },
  crea(k) {
    const { T, caja, cil, grupo, lp, pon, luz, std } = k; cil(.62, .74, .2, 'oscuro', 0, .1, 0); cil(.2, .26, .5, 'acero', 0, .42, 0); const a = grupo(0, .78, 0); caja(3.3, .12, .34, 'acero', 0, 0, 0, .03, a); cil(.26, .26, .2, 'laton', 0, .04, 0, a); const cp = caja(.5, .5, .5, 'oscuro', -1.42, .22, 0, .04, a); caja(1.7, .04, .62, 'oscuro', 1.02, .08, 0, .02, a); const h = grupo(1.02, .46, 0, a), i = interruptor(k, h); let gi = 0, c = 0, an = 0, w = 0;
    const fl = grupo(1.02, 1.0, 0, a); const b = cil(.022, .022, .5, 'amarillo', 0, 0, 0, fl); b.rotation.z = Math.PI / 2; const p = pon(new T.ConeGeometry(.075, .17, 24), 'amarillo', .33, 0, 0, fl); p.rotation.z = -Math.PI / 2;
    return (t, s, dt = .016) => { const e = 1 - Math.exp(-(dt || .016) * 6); gi = lp(gi, O.r ? 0 : 1, e); w = lp(w, Math.sqrt(O.f) * 1.35, e * .4); an += w * (dt || .016); a.rotation.y = -an; h.rotation.z = -Math.PI / 2 + gi * Math.PI; const g = O.r ? Math.min(1, O.f / 3) : 0; c = lp(c, g, e); i.pon(c > .985 ? 1 : c); fl.scale.setScalar(Math.max(.0001, Math.min(1.4, .25 + O.f / 6) * (O.f ? 1 : 0))); };
  } };
export default O;
