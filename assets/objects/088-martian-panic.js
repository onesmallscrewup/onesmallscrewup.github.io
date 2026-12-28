// An old wooden radio next to a hundred small windows, with only two of them lit.
export default { n: "An old wooden radio next to a hundred small windows, with only two of them lit", de: "one hundred homes", a: "who had it on", d: "out of 100 had the play on", v: t => String(Math.round(2*t)), cam: { yaw: -.35, alto: .22, dist: 16, y: 2.4 },
  crea(kit) {
    const { T, std, luz, lp, caja, cil, grupo, ext } = kit;
    caja(10,.3,4.6,'negro',0,-.15,0,.05);const r=grupo(-2.9,0,.7);const f=new T.Shape();f.moveTo(-1.5,0);f.lineTo(1.5,0);f.lineTo(1.5,1.9);f.absarc(0,1.9,1.5,0,Math.PI);f.closePath();ext(f,1.5,'madera',0,0,0,.08,r);cil(.95,.95,.06,'hueso',0,2.1,.82,r).rotation.x=Math.PI/2;for(let i=-2;i<3;i++)caja(.08,1.7,.08,'madera',i*.32,2.1,.88,.02,r);const d=caja(1.3,.4,.06,luz('#FFC24A',1.4),0,.85,.84,.02,r);const n=caja(.04,.42,.05,'rojo',0,.85,.89,0,r);for(const x of[-.9,.9])cil(.16,.18,.2,'negro',x,.42,.9,r).rotation.x=Math.PI/2;
    caja(5.4,5.4,1.2,std('#7A3B30',0,.9),2.1,2.7,-.6,.04);const O=std('#2B3038',.3,.2),L=luz('#FFD25A',1.8),W=[];for(let i=0;i<100;i++)W.push(caja(.36,.38,.06,O,-.16+(i%10)*.5,.55+Math.floor(i/10)*.49,.03,.01));return t=>{n.position.x=lp(-.5,.5,t);W[37].material=t>.45?L:O;W[82].material=t>.9?L:O;};
  } };
