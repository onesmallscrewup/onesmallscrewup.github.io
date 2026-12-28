// Two identical paper cups under covers marked M and Q, one with more in it.
export default { n: "Two identical paper cups under covers marked M and Q, one with more in it", de: "one sip", a: "the whole can", d: "ounces in the cup", v: t => (1+11*t).toFixed(0), cam: { yaw: -.3, alto: .35, dist: 14, y: 1.8 },
  crea(kit) {
    const { g, lp, cil, toro, torno, grupo, tex, cara, F } = kit;
    cil(4.6,4.6,.3,'blanco',0,-.15,0);const C=[-1.8,1.8].map((x,i)=>{const g=grupo(x,0,.4);torno([[.01,0],[.85,0],[1.12,2.6],[1.18,2.64],[1.08,2.64],[.8,.1],[.01,.1]],'blanco',0,0,0,g);toro(1.13,.05,'blanco',0,2.62,0,g).rotation.x=Math.PI/2;const m=tex(256,256,(c)=>{c.fillStyle=i?'#2B5FA8':'#FFD21F';c.fillRect(0,0,256,256);c.fillStyle=i?'#fff':'#111';c.font=F(190,700);c.textAlign='center';c.fillText(i?'Q':'M',128,196);});const p=cara(.95,.95,m,0,1.3,1.03,g);p.rotation.x=.1;const l=cil(.97,.7,1,'carbon',0,.6,0,g);return l;});
    const k=grupo(0,0,-2.4);cil(1,1,3.4,'rojo',0,1.75,0,k);cil(.9,1,.14,'acero',0,3.5,0,k);cil(1,.9,.14,'acero',0,.05,0,k);toro(1.01,.09,'blanco',0,2.2,0,k).rotation.x=Math.PI/2;
    return t=>{C.forEach((l,i)=>{const h=i?lp(.3,2.3,t):.3;l.scale.y=h;l.position.y=.1+h/2;l.scale.x=l.scale.z=(.78+.1*h)/.97;});k.rotation.y=t*3;};
  } };
