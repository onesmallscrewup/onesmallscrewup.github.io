// Rows of white waves on a beach with one smooth dark gap, and a small red float that drifts out through it.
export default { n: "Rows of white waves on a beach with one smooth dark gap, and a small red float that drifts out through it", de: "at the beach", a: "past the waves", d: "feet from the sand", v: t => String(Math.round(300*t)), cam: { yaw: -.35, alto: .75, dist: 17, y: .4 },
  crea(kit) {
    const { std, sm, caja, cil, toro, grupo } = kit;
    caja(10,.4,3,'hueso',0,-.1,3.4,.1); const A=caja(10,.3,7,std('#2F7E95',.1,.25),0,-.12,-1.4,.05); const o=[]; for(let f=0;f<4;f++)for(const s of[-1,1]){const m=grupo(0,.06,-3.2+f*1.35);for(let i=0;i<4;i++)toro(.42,.12,'blanco',s*(1.35+i*.95),0,0,m,Math.PI);o.push([m,f]);}
    const b=grupo(0,.25,2);toro(.42,.16,'rojo',0,0,0,b).rotation.x=Math.PI/2;for(const x of[-.55,.55])caja(.1,.35,.4,'blanco',x*.76,0,0,.02,b); const u=grupo(-3.6,.1,3.4);cil(.05,.05,2.2,'madera',0,1.1,0,u);cil(.02,1.2,.5,'amarillo',0,2.2,0,u,12);
    return t=>{const q=performance.now()/700;o.forEach(([m,f])=>m.position.y=.02+Math.sin(q+f)*.05);b.position.z=2-6.4*sm(.05,1,t);b.position.y=.22+Math.sin(q*1.3)*.05;b.rotation.y=t*2;};
  } };
