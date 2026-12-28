// A small car on a road as water rises and floats it sideways.
export default { n: "A small car on a road as water rises and floats it sideways", de: "2 inches", a: "24 inches", d: "inches of water", v: t => String(Math.round((2 + (24 - 2) * (t)))), cam: { yaw: -.45, alto: .32, dist: 17, y: 1.2 },
  crea(kit) {
    const { T, luz, sm, lp, caja, cil, esf, grupo, ext } = kit;
    caja(12,.3,3.4,'carbon',0,-.15,0,.03);for(let i=0;i<4;i++)caja(1.2,.02,.12,'amarillo',-5+i*1.8,.02,0,0);for(const s of[-1,1])caja(12,.7,1.4,'verde',0,.1,s*2.4,.2);const c=grupo(-.6,0,.2);const f=new T.Shape();f.moveTo(-2,.4);f.lineTo(2,.4);f.lineTo(1.95,.95);f.lineTo(1.2,1.1);f.lineTo(.6,1.75);f.lineTo(-.9,1.75);f.lineTo(-1.5,1.1);f.lineTo(-2,1);f.closePath();ext(f,1.6,'rojo',0,0,0,.08,c);caja(1.4,.5,1.72,'negro',-.15,1.42,0,.05,c);for(const x of[-1.25,1.25])for(const z of[-.8,.8]){cil(.42,.42,.28,'goma',x,.42,z,c).rotation.x=Math.PI/2;cil(.2,.2,.3,'acero',x,.42,z,c).rotation.x=Math.PI/2;}for(const z of[-.5,.5])esf(.14,luz('#FFF1C4',2.2),2.05,.8,z,c);
    const w=caja(12,.02,5.6,'agua',0,0,0,0);const r=grupo(4.6,0,1.6);caja(.4,3,.1,'blanco',0,1.5,0,.02,r);for(let i=0;i<5;i++)caja(i%2?.2:.34,.05,.12,'negro',0,.3+i*.55,.01,0,r);
    return t=>{const h=lp(.1,1.55,t),q=performance.now()/700,k=sm(.45,1,t);w.scale.y=h*50;w.position.y=h/2;c.position.y=Math.max(0,(h-.85))*.95+Math.sin(q)*.05*k;c.position.z=.2+k*1.1;c.position.x=-.6+k*2;c.rotation.y=-k*.75;c.rotation.z=Math.sin(q*.8)*.05*k-k*.07;};
  } };
