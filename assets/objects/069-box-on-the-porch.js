// A brown box open on a doormat, with a small ring case inside and a white card with a square code.
export default { n: "A brown box open on a doormat, with a small ring case inside and a white card with a square code", de: "the box", a: "the card", d: "of six layers", v: t => String(Math.round(1+5*t)), cam: { yaw: -.45, alto: .5, dist: 15, y: 1.4 },
  crea(kit) {
    const { g, std, sm, caja, esf, toro, grupo, tex, cara, azar, F } = kit;
    caja(8,.24,5,'madera',0,-.25,0,.04);caja(6.4,.14,3.8,'verde',0,-.06,.2,.05);const K=std('#B98A55',0,.9);for(const[w,h,d,x,y,z]of[[4,.14,3,0,.1,0],[4,2,.12,0,1,1.45],[4,2,.12,0,1,-1.45],[.12,2,3,-1.95,1,0],[.12,2,3,1.95,1,0]])caja(w,h,d,K,x,y,z,.01);const P=[1,-1].map(s=>{const g=grupo(0,2,s*1.45);caja(4,.08,1.45,K,0,0,-s*.72,.01,g);caja(.5,.09,1.45,'hueso',0,.01,-s*.72,.01,g);return [g,s];});
    const r=grupo(-.8,.5,0);caja(1.2,.6,1.2,'azul',0,0,0,.12,r);toro(.3,.07,'oro',0,.6,0,r);esf(.13,'vidrio',0,.95,0,r);const m=tex(320,220,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#E5261F';const a=azar(7);for(let i=0;i<9;i++)for(let j=0;j<9;j++)if(a()>.5||(i<3&&j<3)||(i>5&&j<3)||(i<3&&j>5))x.fillRect(92+i*15,22+j*15,15,15);x.fillStyle='#111';x.font=F(24);x.textAlign='center';x.fillText('Scan to see who sent it',w/2,200);}),c=grupo(.9,.6,0);cara(2.2,1.5,m,0,0,0,c);
    return t=>{P.forEach(([g,s])=>g.rotation.x=s*sm(0,.4,t)*2.4);r.position.y=.6+sm(.3,.7,t)*1.3;c.position.y=.7+sm(.55,1,t)*2.7;c.position.z=sm(.55,1,t)*1.4;c.visible=t>.4;};
  } };
