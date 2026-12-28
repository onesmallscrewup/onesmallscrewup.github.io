// A horse tapping its hoof in front of a man whose hat brim lifts a tiny bit.
export default { n: "A horse tapping its hoof in front of a man whose hat brim lifts a tiny bit", de: "tapping", a: "the hat comes up", d: "taps", v: t => String(Math.round(5*t)), cam: { yaw: -.35, alto: .28, dist: 16, y: 2.3 },
  crea(kit) {
    const { std, sm, lp, caja, cil, esf, toro, tubo, grupo } = kit;
    cil(5.2,5.2,.3,'piedra',0,-.15,0);const H=std('#3A2A20',0,.7),h=grupo(-1.7,0,0);const c=esf(1,H,0,2.3,0,h);c.scale.set(1.6,.85,.75);tubo([[1.1,2.6,0],[1.8,3.4,0],[2.1,4,0]],.42,H,h);const k=esf(.42,H,2.4,4.1,0,h);k.scale.set(1.5,.75,.7);k.rotation.z=-.5;for(const s of[-1,1])cil(.02,.12,.4,H,2.1,4.6,s*.18,h);for(let i=0;i<7;i++)esf(.2,'negro',.95+i*.17,3+i*.24,0,h);tubo([[-1.5,2.6,0],[-2.1,2.2,0],[-2.1,1,0]],.16,'negro',h);const P=[[-1,-.4],[-1,.4],[1,.4]].map(([x,z])=>{cil(.17,.12,2,H,x,1,z,h);cil(.17,.2,.2,'negro',x,.1,z,h);});const p=grupo(1,2,-.4,h);cil(.17,.12,2,H,0,-1,0,p);cil(.17,.2,.2,'rojo',0,-1.9,0,p);
    const m=grupo(2.9,0,.2);m.rotation.y=-Math.PI/2;caja(1,1.9,.6,'negro',0,2,0,.2,m);for(const s of[-1,1])cil(.2,.18,1.2,'negro',s*.25,.6,0,m);const q=grupo(0,3.1,0,m);esf(.36,std('#D9B08C',0,.7),0,.3,0,q);esf(.24,'blanco',0,.08,.16,q);const s=grupo(0,.55,0,q);cil(.75,.75,.06,'oscuro',0,0,0,s);cil(.42,.46,.6,'oscuro',0,.3,0,s);toro(.45,.05,'rojo',0,.08,0,s).rotation.x=Math.PI/2;
    return t=>{p.rotation.z=Math.abs(Math.sin(t*5*Math.PI))*.7*(t<.99?1:0);const u=sm(.88,1,t);q.rotation.x=lp(.42,-.08,u);};
  } };
