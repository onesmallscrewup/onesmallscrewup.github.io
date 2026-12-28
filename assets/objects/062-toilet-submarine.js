// A submarine toilet with three valve wheels, one of them red, over a row of batteries.
export default { n: "A submarine toilet with three valve wheels, one of them red, over a row of batteries", de: "in the right order", a: "one valve too soon", d: "of three valves turned", v: t => String(Math.round(3*t)), cam: { yaw: -.5, alto: .35, dist: 16, y: 2.2 },
  crea(kit) {
    const { T, g, sm, caja, cil, toro, torno, tubo, grupo, varias } = kit;
    caja(9,.3,5,'oscuro',0,-.15,0,.05);for(let i=0;i<5;i++){caja(1.4,.9,1.4,'negro',-3.6+i*1.8,.5,1.3,.06);for(const x of[-.35,.35])cil(.12,.12,.2,'laton',-3.6+i*1.8+x,1.05,1.3);}
    caja(9,.16,2.6,'acero',0,1.35,-.9,.03);torno([[.01,0],[.7,0],[.62,.5],[.95,1.2],[1.1,1.35],[.92,1.35],[.5,.6],[.01,.55]],'blanco',0,1.42,-.4);toro(1.02,.1,'madera',0,2.8,-.4).rotation.x=Math.PI/2;tubo([[0,2,-1.2],[0,2,-2],[0,4.6,-2],[3.4,4.6,-2]],.18,'cobre');
    const R=[['azul',-3],['amarillo',3],['rojo',1.7]].map(([m,x],i)=>{const g=grupo(x,i===2?4.6:3.1,-1.4);toro(.55,.1,m,0,0,0,g);for(let k=0;k<3;k++)caja(1,.1,.08,m,0,0,0,.02,g).rotation.z=k*1.047;cil(.09,.09,.8,'laton',0,0,-.4,g).rotation.x=Math.PI/2;return g;});const w=varias(new T.SphereGeometry(.09,10,8),'agua',40,()=>{});
    return t=>{R.forEach((g,i)=>g.rotation.z=sm(i*.3,.3+i*.3,t)*4);const k=sm(.75,1,t),q=performance.now()/900;w.visible=k>.01;w.mueve((i,p)=>{const f=(i/40+q)%1;p.position.set(Math.sin(i*5)*(.3+f),3-2.4*f,-.4+f*1.6);p.scale.setScalar(k*(.6+i%3*.4));});};
  } };
