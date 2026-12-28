// A flash drive with house keys, moving into the side of an old label machine.
export default { n: "A flash drive with house keys, moving into the side of an old label machine", de: "in your pocket", a: "plugged in", d: "out of 297 picked up", v: t => String(Math.round(290*t)), cam: { yaw: -.4, alto: .35, dist: 14, y: 1.6 },
  crea(kit) {
    const { g, std, sm, lp, caja, toro, grupo, tex, cara, F } = kit;
    caja(9.6,.3,5.6,'gris',0,-.15,0,.05);const G=std('#C9C5B8',.05,.6);caja(3.8,3,3.2,G,2.6,1.5,-.4,.14);caja(2.8,.24,.3,'negro',2.6,1.1,1.2,.03);const m=tex(300,180,()=>{});cara(2.2,1.3,m,2.6,2.2,1.215,g,{emissive:'#fff',emissiveMap:m,emissiveIntensity:.7});caja(.1,.4,.7,'negro',.68,1,.3,.01);const e=grupo(2.6,1,1.35);for(let i=0;i<4;i++)caja(1.9,.04,.7,i%2?'papel':'blanco',0,-.2-i*.24,.3+i*.05,.01,e);
    const u=grupo(-2,1,.3);caja(1.7,.34,.62,'negro',0,0,0,.1,u);caja(.6,.2,.42,'acero',1.1,0,0,.02,u);caja(.9,.02,.4,'amarillo',-.1,.18,0,0,u);toro(.42,.05,'acero',-1.2,-.1,0,u);const k=grupo(-1.4,-.3,.1,u);for(const[a,q]of[[-.3,'laton'],[.3,'cobre']]){const v=grupo(0,0,a*.4,k);v.rotation.z=a-1.5;toro(.24,.09,q,.3,0,0,v);caja(.9,.12,.07,q,.95,0,0,.01,v);for(let i=0;i<3;i++)caja(.09,.14,.07,q,1.05+i*.13,-.1,0,0,v);}let z=-1;
    return t=>{u.position.x=lp(-2.6,-.55,sm(0,.7,t));const n=t>.75?1:0;if(n!==z){z=n;m.pinta((x,w,h)=>{x.fillStyle=n?'#000':'#DDE8E2';x.fillRect(0,0,w,h);x.fillStyle=n?'#FF4A3E':'#1B3A2E';x.textAlign='center';x.font=F(n?46:40,700);x.fillText(n?'$400,000':'CHEDDAR',w/2,86);x.font=F(26);x.fillText(n?'71:59:58':'2 lb',w/2,130);});}};
  } };
