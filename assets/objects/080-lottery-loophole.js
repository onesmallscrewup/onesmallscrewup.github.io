// A drum of numbered lottery balls next to stacks of tickets that keep growing.
export default { n: "A drum of numbered lottery balls next to stacks of tickets that keep growing", de: "$1 a ticket", a: "9 years", d: "won by the group", v: t => '$'+Math.round(26*t)+' million', cam: { yaw: -.4, alto: .3, dist: 15, y: 2 },
  crea(kit) {
    const { caja, esf, toro, tubo, grupo, tex, cara, azar, F } = kit;
    caja(9.6,.3,5.6,'verde',0,-.15,0,.05);const d=grupo(-2.3,2.5,0);esf(1.9,'vidrio',0,0,0,d);toro(1.95,.08,'laton',0,0,0,d);for(const s of[-1,1])tubo([[-2.3+s*2,2.5,0],[-2.3+s*2.1,0,.6]],.1,'laton');const Q=['rojo','amarillo','azul','blanco','verde','cobre'],B=[];const a=azar(5);for(let i=0;i<26;i++){const r=1.45*Math.cbrt(a()),p=a()*6.28,q=Math.acos(2*a()-1);const b=esf(.3,Q[i%6],r*Math.sin(q)*Math.cos(p),r*Math.cos(q)*.9,r*Math.sin(q)*Math.sin(p),d);B.push(b);}
    const L=[];for(let k=0;k<3;k++)for(let i=0;i<14;i++){const c=caja(1.3,.16,.8,i%7===6?'rojo':'papel',1.1+k*1.45,.1+i*.17,-.6+(k%2)*.9,.02);c.rotation.y=(a()-.5)*.14;L.push([c,(i*3+k)/42]);}const h=grupo(2.5,.05,2);h.rotation.set(-Math.PI/2+.16,0,.12);const m=tex(500,300,(x,w,h)=>{x.fillStyle='#FFF6D8';x.fillRect(0,0,w,h);x.fillStyle='#111';x.font=F(40,700);x.fillText('IF NOBODY WINS',30,64);x.fillStyle='#9B927C';for(let i=0;i<5;i++)x.fillRect(30,96+i*36,430-i*30,10);x.fillStyle='#E5261F';x.font=F(44,700);x.fillText('3 numbers: $50',30,280);});cara(3,1.8,m,0,.4,.1,h);
    return t=>{d.rotation.z=t*9;d.rotation.y=t*4;L.forEach(([c,k])=>c.visible=t>=k);};
  } };
