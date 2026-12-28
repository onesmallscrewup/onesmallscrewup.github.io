// Three doors on a stage: one opens on a goat, and one hides a red car.
export default { n: "Three doors on a stage: one opens on a goat, and one hides a red car", de: "three doors", a: "one goat later", d: "in 100 to win, if you switch", v: t => String(Math.round((33 + (67 - 33) * (t)))), cam: { yaw: -.25, alto: .2, dist: 17, y: 2.4 },
  crea(kit) {
    const { g, sm, caja, cil, esf, tubo, grupo, tex, cara, F } = kit;
    caja(11,.4,4.6,'negro',0,-.2,.4,.06);const D=[-3.4,0,3.4].map((x,i)=>{caja(2.7,5,.2,'oscuro',x,2.5,-1.6,.03);for(const s of[-1,1])caja(.2,5.1,.4,'amarillo',x+s*1.35,2.55,-.6,.04);caja(2.9,.2,.4,'amarillo',x,5.1,-.6,.04);const g=grupo(x-1.2,0,-.5);caja(2.4,4.9,.14,i===2?'rojo':'blanco',1.2,2.46,0,.04,g);esf(.12,'laton',2.1,2.3,.14,g);const m=tex(128,128,(c,w)=>{c.fillStyle='#FFD21F';c.beginPath();c.arc(64,64,60,0,7);c.fill();c.fillStyle='#111';c.font=F(84,700);c.textAlign='center';c.fillText(i+1,64,94);});cara(.9,.9,m,1.2,3.6,.085,g,{transparent:true});return g;});
    const c=grupo(0,.1,-1.05);caja(1.1,.6,.5,'hueso',0,1,0,.2,c);esf(.3,'hueso',.7,1.5,0,c);for(const s of[-1,1]){tubo([[.7,1.7,s*.1],[.6,2.1,s*.15],[.4,2.2,s*.2]],.05,'negro',c);for(const x of[-.4,.4])cil(.07,.07,.8,'hueso',x,.4,s*.15,c);}const a=grupo(3.4,.1,-1.05);caja(2,.5,.7,'rojoM',0,.5,0,.12,a);caja(1.1,.4,.6,'vidrio',0,.95,0,.12,a);for(const x of[-.6,.6])cil(.24,.24,.8,'goma',x,.25,0,a).rotation.x=Math.PI/2;
    return t=>{D[1].rotation.y=-sm(.1,.45,t)*1.9;D[2].rotation.y=-sm(.65,1,t)*1.9;};
  } };
