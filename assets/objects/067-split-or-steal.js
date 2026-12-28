// Two tiles on a table, one gold and one red, being turned over.
export default { n: "Two tiles on a table, one gold and one red, being turned over", de: "two promises", a: "both tiles", d: "seconds left", v: t => String(Math.round(10*(1-t))), cam: { yaw: 0, alto: .55, dist: 14, y: 1 },
  crea(kit) {
    const { g, sm, lp, caja, cil, toro, grupo, tex, cara, F } = kit;
    cil(4.8,4.8,.3,'azul',0,-.15,0);toro(4.8,.16,'madera',0,-.02,0).rotation.x=Math.PI/2;const f=(s,c,b)=>tex(320,220,(x,w,h)=>{x.fillStyle=b;x.fillRect(0,0,w,h);x.strokeStyle=c;x.lineWidth=10;x.strokeRect(16,16,w-32,h-32);x.fillStyle=c;x.font=F(70,700);x.textAlign='center';x.fillText(s,w/2,h/2+25);});
    const L=[[-2,'SPLIT','#111','#FFD21F'],[2,'STEAL','#fff','#E5261F']].map(([x,s,c,b])=>{const g=grupo(x,.35,1);caja(2.6,1.8,.2,'negro',0,0,0,.06,g);cara(2.4,1.6,f(s,c,b),0,0,.11,g);return g;});const M=[];for(let i=0;i<40;i++){const c=cil(.36,.36,.09,i%2?'oro':'laton',-1.1+(i%5)*.55,.06+Math.floor(i/10)*.1,-2-(i%2)*.7);M.push(c);}
    return t=>{L.forEach((g,i)=>{const k=sm(.15+i*.4,.5+i*.4,t);g.rotation.x=lp(Math.PI/2,-Math.PI/2,k);g.position.y=.2+Math.sin(k*Math.PI)*1.5;});};
  } };
