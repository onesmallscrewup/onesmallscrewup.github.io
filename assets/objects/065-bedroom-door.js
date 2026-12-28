// Two bedroom doors on one hallway: one open with a scorched room, one shut with a clean room.
export default { n: "Two bedroom doors on one hallway: one open with a scorched room, one shut with a clean room", de: "before the fire", a: "three minutes later", d: "°F in the room with the open door", v: t => String(Math.round((70 + (1000 - 70) * (t)))), cam: { yaw: -.45, alto: .45, dist: 17, y: 1.9 },
  crea(kit) {
    const { T, std, luz, sm, caja, esf, grupo, varias } = kit;
    const Q=std('#F1EFEA',0,.8),H=std('#F1EFEA',0,.8);caja(10,.3,6,'madera',0,-.15,0,.04);caja(10,3.6,.25,H,0,1.8,-2.8,.02);caja(.25,3.6,5.6,'gris',0,1.8,0,.02);for(const[s,m]of[[-1,Q],[1,H]]){caja(2.6,.5,3,'azul',s*3.2,.5,-.9,.12);caja(1.6,.24,.7,m,s*3.2,.86,-1.9,.1);caja(1.2,3.4,.25,m,s*4.3,1.7,2.8,.02);caja(1.2,3.4,.25,m,s*.9,1.7,2.8,.02);}
    const a=grupo(-3.6,0,2.8);caja(2.2,3.3,.12,'madera',1.1,1.65,0,.03,a);a.rotation.y=1.5;const b=grupo(3.6,0,2.8);caja(2.2,3.3,.12,'blanco',-1.1,1.65,0,.03,b);const n=caja(2.2,3.3,.03,'negro',-1.1,1.65,.08,0,b);esf(.1,'laton',-1.95,1.6,.16,b);const S=std('#3A3633',0,.95);S.transparent=true;S.depthWrite=false;const hu=varias(new T.SphereGeometry(.7,14,10),S,26,()=>{}),fl=luz('#FF6A1F',1.4),f=esf(.6,fl,-4.6,.3,4);
    return t=>{const k=sm(.1,.9,t);S.opacity=.5*k;Q.color.set('#F1EFEA').lerp(new T.Color('#2A2624'),k);n.scale.y=Math.max(.01,k);n.position.y=1.65*k;f.scale.setScalar(.2+k*1.1+Math.sin(performance.now()/90)*.06);hu.mueve((i,p)=>{p.position.set(-.7-(i*1.7%4),3.4-(i%5)*.45*k,-2.2+(i*2.3%4.6));p.scale.setScalar(.2+k*(.6+i%3*.25));});};
  } };
