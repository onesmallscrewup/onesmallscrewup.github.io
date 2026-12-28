// A window seat in a bright room that turns out to be a flat stage front with nothing behind it.
export default { n: "A window seat in a bright room that turns out to be a flat stage front with nothing behind it", de: "the photo", a: "the back of it", d: "keys left on the ring", v: t => String(Math.round(6*(1-t))), cam: { yaw: -.2, alto: .22, dist: 16, y: 2.4 },
  crea(kit) {
    const { luz, sm, caja, cil, esf, tubo, grupo, tex, cara, F } = kit;
    const R=grupo(0,0,0);caja(9,.24,3,'madera',0,-.12,.9,.03,R);caja(9,5,.16,'blanco',0,2.5,-.6,.02,R);const V=luz('#BFE3F2',.8);caja(3.4,2.6,.1,V,0,3,-.5,.02,R);for(const x of[-1.75,0,1.75])caja(.14,2.8,.2,'hueso',x,3,-.45,.02,R);for(const y of[1.65,4.35])caja(3.7,.14,.2,'hueso',0,y,-.45,.02,R);caja(3.8,.9,1.2,'hueso',0,.45,.1,.05,R);caja(3.7,.26,1.15,'amarillo',0,1,.1,.1,R);for(const x of[-1.3,1.3])caja(.8,.8,.24,'azul',x,1.45,-.3,.12,R);const p=grupo(3.2,0,.6,R);cil(.4,.3,.7,'cobre',0,.35,0,p);for(let i=0;i<9;i++){const h=esf(.36,'verde',Math.cos(i*2.4)*.4,1.2+i*.14,Math.sin(i*2.4)*.4,p);h.scale.set(1,.35,.6);h.rotation.z=i;}
    for(const x of[-3.6,0,3.6]){tubo([[x,4.2,-.7],[x,0,-3]],.09,'madera',R);caja(.2,5,.2,'madera',x,2.5,-.8,.02,R);}for(const y of[.6,2.5,4.5])caja(9,.2,.2,'madera',0,y,-.82,.02,R);const m=tex(300,180,(x,w,h)=>{x.fillStyle='#E5261F';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=F(58,700);x.textAlign='center';x.fillText('$900',w/2,108);});const e=cara(1.6,.96,m,-1.8,3.5,-.95,R);e.rotation.y=Math.PI;
    return t=>{R.rotation.y=sm(0,1,t)*2.7;};
  } };
