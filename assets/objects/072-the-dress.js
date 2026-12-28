// A striped dress on a stand under a lamp that slides from yellow to blue.
export default { n: "A striped dress on a stand under a lamp that slides from yellow to blue", de: "under a yellow lamp", a: "in blue shade", d: "out of 100 see it this way", v: t => String(Math.round((57 + (30 - 57) * (t)))), cam: { yaw: -.3, alto: .2, dist: 15.5, y: 2.9 },
  crea(kit) {
    const { T, g, std, luz, lp, cil, esf, toro } = kit;
    cil(2.4,2.6,.2,'negro',0,-.1,0);cil(.07,.07,2,'acero',0,.9,0);const A=std('#8994BE',0,.8),B=std('#705C3A',0,.8),R=y=>y<3.1?lp(2,.62,Math.pow((y-.7)/2.4,.7)):lp(.62,.95,Math.min(1,(y-3.1)/1.2));for(let i=0;i<13;i++){const y=.7+i*.3,b=i%3===2;cil(R(y+.3),R(y),.3,b?B:A,0,y+.15,0);if(b)toro(R(y+.15)+.02,.05,B,0,y+.15,0).rotation.x=Math.PI/2;}for(const s of[-1,1]){const h=esf(.36,A,s*.86,4.4,0);h.scale.y=.7;}toro(.42,.07,B,0,4.62,0).rotation.x=Math.PI/2;const p=new T.PointLight('#FFC24A',60,0,1.6);g.add(p);const L=luz('#FFC24A',2),q=esf(.34,L,0,5.5,1.4);
    const c=[new T.Color('#FFB52E'),new T.Color('#5F8BFF')],e=[new T.Color('#2C49C9'),new T.Color('#F7F4EE')],d=[new T.Color('#15130F'),new T.Color('#C79A3C')];return t=>{p.color.copy(c[0]).lerp(c[1],t);L.emissive.copy(p.color);q.position.x=lp(-2.4,2.4,t);p.position.set(q.position.x,5.2,2.4);A.color.copy(e[0]).lerp(e[1],t);B.color.copy(d[0]).lerp(d[1],t);};
  } };
