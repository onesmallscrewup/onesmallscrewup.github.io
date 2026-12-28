// A car on a railroad crossing, a train coming, and a small blue sign on the post.
export default { n: "A car on a railroad crossing, a train coming, and a small blue sign on the post", de: "four miles off", a: "at the crossing", d: "miles to the train", v: t => (4*(1-t)).toFixed(1), cam: { yaw: -.55, alto: .42, dist: 18, y: 1.5 },
  crea(kit) {
    const { std, luz, lp, caja, cil, esf, grupo, tex, cara, F } = kit;
    caja(12,.2,6,std('#7C8A4E',0,.95),0,-.2,0,.05);caja(3,.08,6,'carbon',2,-.06,0,.01);for(let i=0;i<16;i++)caja(.34,.12,2.2,'madera',-5.6+i*.75,.02,0,.02);for(const z of[-.7,.7])caja(12,.14,.12,'acero',0,.16,z,.02);const c=grupo(2,.24,0);caja(1.3,.5,2.6,'amarillo',0,.55,0,.14,c);caja(1.1,.45,1.3,'vidrio',0,1,-.1,.14,c);for(const s of[-1,1])for(const z of[-.8,.8])cil(.28,.28,.24,'goma',s*.6,.28,z,c).rotation.z=Math.PI/2;
    const p=grupo(4,0,1.9);cil(.08,.08,4,'gris',0,2,0,p);for(const s of[-1,1])caja(1.9,.28,.06,'blanco',0,3.6,.1,.02,p).rotation.z=s*.78;const m=tex(300,200,(x,w,h)=>{x.fillStyle='#1F56A5';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=8;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#fff';x.font=F(28,700);x.textAlign='center';x.fillText('REPORT PROBLEM',w/2,62);x.font=F(46,700);x.fillText('000 000 X',w/2,140);});const s=cara(1.15,.77,m,0,1.9,.12,p,{emissive:'#fff',emissiveMap:m,emissiveIntensity:.25});
    const l=grupo(-9,.2,0);caja(3.6,1.7,1.7,'rojo',0,1.2,0,.12,l);caja(1.1,.8,1.72,'negro',.9,2.2,0,.1,l);esf(.22,luz('#FFF1C4',2.2),1.85,1.5,0,l);for(const x of[-1.2,0,1.2])cil(.35,.35,1.8,'negro',x,.36,0,l).rotation.x=Math.PI/2;
    return t=>{l.position.x=lp(-9,-.9,t*t);l.visible=t>.12;s.scale.setScalar(1+.25*Math.sin(performance.now()/300)*(t>.3?1:0));};
  } };
