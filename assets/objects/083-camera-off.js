// A laptop with a video call that never connects, and a spoon standing in front of it.
export default { n: "A laptop with a video call that never connects, and a spoon standing in front of it", de: "hello", a: "five months", d: "sent so far", v: t => '$'+Math.round(19800*t).toLocaleString('en-US'), cam: { yaw: -.35, alto: .3, dist: 14, y: 1.9 },
  crea(kit) {
    const { caja, cil, esf, grupo, tex, cara, F } = kit;
    caja(9.4,.3,5.8,'madera',0,-.15,0,.05);const b=grupo(-.6,0,-.2);caja(5,.18,3.3,'acero',0,.1,.6,.08,b);for(let i=0;i<4;i++)for(let j=0;j<11;j++)caja(.34,.06,.34,'negro',-2+j*.4,.21,-.3+i*.42,.02,b);const s=grupo(0,.2,-1,b);s.rotation.x=-.22;caja(5,3.4,.14,'oscuro',0,1.7,0,.08,s);const m=tex(640,420,()=>{});cara(4.7,3.08,m,0,1.72,.08,s,{emissive:'#fff',emissiveMap:m,emissiveIntensity:.6});
    const c=grupo(3.4,0,1.2);cil(.05,.08,2,'acero',0,1,0,c);const e=esf(.42,'acero',0,2.3,0,c);e.scale.set(.75,1.1,.28);cil(.3,.34,.12,'rojo',0,.06,0,c);let z=-1;const L=['Calling…','Camera is broken','No signal','Company rules'];
    return t=>{const n=Math.min(3,Math.floor(t*4));if(n!==z){z=n;m.pinta((x,w,h)=>{x.fillStyle='#141A22';x.fillRect(0,0,w,h);x.fillStyle='#33404F';x.beginPath();x.arc(w/2,165,76,0,7);x.fill();x.beginPath();x.arc(w/2,350,140,Math.PI,0);x.fill();x.fillStyle='#141A22';x.fillRect(0,330,w,90);x.fillStyle=n?'#FF6A5E':'#fff';x.font=F(40);x.textAlign='center';x.fillText(L[n],w/2,384);if(n){x.strokeStyle='#E5261F';x.lineWidth=14;x.beginPath();x.moveTo(w/2-90,80);x.lineTo(w/2+90,250);x.stroke();}});}c.rotation.y=performance.now()/1600;};
  } };
