// A stack of coins and a basket of rat tails, with a rat that has no tail walking away.
export default { n: "A stack of coins and a basket of rat tails, with a rat that has no tail walking away", de: "one tail", a: "20,112 in a day", d: "tails paid for", v: t => Math.round(20112*t).toLocaleString('en-US'), cam: { yaw: -.4, alto: .4, dist: 15, y: 1.3 },
  crea(kit) {
    const { std, lp, caja, cil, esf, toro, torno, tubo, grupo } = kit;
    caja(9.4,.3,5.6,'piedra',0,-.15,0,.05);for(let i=0;i<6;i++)for(let j=0;j<4;j++)caja(1.48,.06,1.3,i+j&1?'piedra':'gris',-3.9+i*1.56,.02,-2+j*1.36,.02);const b=grupo(-2.2,0,-.5);torno([[.01,.05],[1.1,.05],[1.45,1.5],[1.3,1.5],[1,.2],[.01,.2]],'madera',0,0,0,b);for(const y of[.4,.85,1.35])toro(1.16+y*.2,.07,'tierra',0,y,0,b).rotation.x=Math.PI/2;const Z=[];for(let i=0;i<30;i++){const a=i*2.4,q=.2+(i%5)*.2;Z.push(tubo([[Math.cos(a)*q,1.2,Math.sin(a)*q],[Math.cos(a)*(q+.3),1.7+(i%3)*.2,Math.sin(a)*(q+.3)],[Math.cos(a+.6)*(q+.8),1.5,Math.sin(a+.6)*(q+.8)]],.05,std('#C98F86',0,.8),b,20));}
    const C=[];for(let i=0;i<22;i++)C.push(cil(.42,.42,.1,'cobre',.6+(i%3)*.95,.09+Math.floor(i/3)*.11,-1.4));const r=grupo(0,0,1.6);const G=std('#6B625C',0,.95);const c=esf(.6,G,0,.55,0,r);c.scale.set(1.5,.85,.8);esf(.34,G,.95,.6,0,r);cil(.02,.22,.5,G,1.35,.55,0,r).rotation.z=-Math.PI/2;for(const s of[-1,1])esf(.15,std('#C98F86',0,.8),.85,.95,s*.2,r);esf(.13,'rojo',-.92,.55,0,r);
    return t=>{Z.forEach((z,i)=>z.visible=t>i/31);C.forEach((z,i)=>z.visible=t>i/23);r.position.x=lp(-1,3.4,t);r.position.y=Math.abs(Math.sin(t*20))*.08;};
  } };
