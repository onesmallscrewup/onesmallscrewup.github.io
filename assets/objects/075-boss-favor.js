// Five gift cards fanned out next to a coin scratching the silver strip off the back.
export default { n: "Five gift cards fanned out next to a coin scratching the silver strip off the back", de: "in the cart", a: "scratched", d: "gone", v: t => '$'+Math.round(500*t), cam: { yaw: -.3, alto: .65, dist: 13, y: .6 },
  crea(kit) {
    const { g, lp, caja, cil, grupo, tex, cara, F, FM } = kit;
    caja(9.4,.3,6,'gris',0,-.15,0,.06);const Q=['#4B78B8','#6F9A68','#E0B053','#7A4A8C','#E5261F'],G=Q.map((q,i)=>{const m=tex(400,250,(x,w,h)=>{x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.9)';x.font=F(54,700);x.fillText('$100',26,72);x.font=F(28);x.fillText('gift card',28,112);x.fillStyle='#111';x.fillRect(0,150,w,34);});const g=grupo(-2.6+i*.95,.08+i*.05,-1.1+Math.abs(i-2)*.16);g.rotation.y=.42-i*.21;caja(2.6,.06,1.64,'blanco',0,0,0,.03,g);const c=cara(2.56,1.6,m,0,.04,0,g);c.rotation.x=-Math.PI/2;return g;});
    const m=tex(600,220,()=>{}),b=grupo(.2,.06,1.7);caja(4.6,.08,1.7,'blanco',0,0,0,.05,b);const c=cara(4.5,1.6,m,0,.05,0,b);c.rotation.x=-Math.PI/2;const k=grupo(0,.6,1.7);cil(.5,.5,.09,'cobre',0,0,0,k).rotation.x=Math.PI/2.4;let z=-1;
    return t=>{const n=Math.round(t*16);if(n!==z){z=n;m.pinta((x,w,h)=>{x.fillStyle='#F3F1EA';x.fillRect(0,0,w,h);x.fillStyle='#E5261F';x.font=FM(62);x.fillText('4417 0932 58',62,140);x.fillStyle='#A9ACB2';x.fillRect(50+n/16*500,70,500-n/16*500,96);x.strokeStyle='#8D9096';x.strokeRect(50,70,500,96);});}k.position.x=lp(-1.7,2.2,t);k.position.z=1.7+Math.sin(t*50)*.22;};
  } };
