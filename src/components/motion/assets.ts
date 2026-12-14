import * as T from 'three';
import { clamp, smooth, motionConfig } from './timeline';
const blue = 0x3869ed, white = 0xe8efff, cyan = 0x65dce9, navy = 0x14223b;
export type Asset = { group: T.Group; parts: T.Object3D[]; animate?: (p:number,t:number)=>void };
export function builder() {
  const group = new T.Group(); const parts:T.Object3D[]=[];
  function add(geometry:T.BufferGeometry, color:number, x:number,y:number,z:number, parent:T.Object3D=group) {
    const mesh = new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.38,metalness:.15}));
    mesh.position.set(x,y,z); parent.add(mesh); if(parent===group) parts.push(mesh); return mesh;
  }
  const box=(x:number,y:number,z:number,w:number,h:number,d:number,c=blue)=>add(new T.BoxGeometry(w,h,d),c,x,y,z);
  const ball=(x:number,y:number,z:number,r:number,c=white)=>add(new T.IcosahedronGeometry(r,1),c,x,y,z);
  const cyl=(x:number,y:number,z:number,r:number,h:number,c=white)=>add(new T.CylinderGeometry(r,r,h,24),c,x,y,z);
  function label(text:string,x:number,y:number,z:number,w=1.5,h=.45) {
    const canvas=document.createElement('canvas'); canvas.width=512;canvas.height=Math.round(512*h/w);
    const ctx=canvas.getContext('2d')!;ctx.fillStyle='#e8efff';ctx.fillRect(0,0,512,canvas.height);ctx.fillStyle='#14223b';ctx.font="bold "+Math.min(canvas.height*.48,460/Math.max(1,text.length*.62))+"px sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,canvas.height/2);
    const texture=new T.CanvasTexture(canvas); texture.colorSpace=T.SRGBColorSpace;
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));mesh.position.set(x,y,z);group.add(mesh);parts.push(mesh);return mesh;
  }
  function person(x:number,z:number,nurse=false) {
    box(x-.23,-1,z,.28,.95,.35,navy);box(x+.23,-1,z,.28,.95,.35,navy);
    box(x,-.16,z,.95,1,.5,nurse?white:blue);ball(x,.76,z,.4,0xdcb299);
    box(x,1.08,z-.05,.65,.17,.48,navy);ball(x-.14,.8,z+.36,.035,navy);ball(x+.14,.8,z+.36,.035,navy);
    const a=box(x-.64,-.18,z+.1,.24,.8,.25,white);a.rotation.z=.3;
    const b=box(x+.64,-.08,z+.2,.24,.75,.25,white);b.rotation.z=-.5;
    if(nurse){box(x,1.16,z,.6,.18,.42,white);label('+',x,1.17,z+.22,.2,.16);}
  }
  function finish(animate?:Asset['animate']):Asset { group.updateMatrixWorld(true); parts.forEach(p=>{p.userData.rest=p.position.clone();p.userData.rotation=p.rotation.clone();});return {group,parts,animate}; }
  return {group,parts,add,box,ball,cyl,label,person,finish};
}
export function assemble(asset:Asset, progress:number) {
  asset.parts.forEach((part,i)=>{
    const t=clamp((progress-i/Math.max(1,asset.parts.length-1)*motionConfig.stagger)/motionConfig.dropDuration);
    const drop=1-smooth(t); const rest=part.userData.rest as T.Vector3;
    part.position.copy(rest);part.position.y+=drop*motionConfig.dropHeight-Math.sin(t*Math.PI*2)*.09*(1-t);
    part.rotation.copy(part.userData.rotation);part.rotation.z+=drop*motionConfig.tilt*(i%2?1:-1);part.visible=t>0;
  });
}
export function toolkitAsset(index:number):Asset {
  const b=builder();const {box,ball,cyl,label,person}=b;
  if(index===0){ for(const side of [-1,1]){box(side*1.4,.4,0,.16,1.6,.3,cyan);box(side*1.2,1.15,0,.55,.16,.3,cyan);box(side*1.2,-.35,0,.55,.16,.3,cyan);}['TS','JS','PY'].forEach((s,i)=>{box(i-1,-.5,0,.78,.3,.8,white);label(s,i-1,-.45,.42,.65,.35);}); }
  if(index===1){box(-.4,.25,0,2.7,1.9,.18,white);box(-.4,.23,.12,2.4,1.5,.06,blue);for(let i=0;i<3;i++)ball(-1.5+i*.18,1.05,.15,.045,blue);box(-.9,.4,.18,.9,.6,.06,cyan);box(.3,.4,.18,.85,.13,.06,white);box(.1,.1,.18,1.1,.1,.06,white);box(1.3,-.3,.6,.75,1.55,.16,navy);box(1.3,-.25,.7,.6,1.2,.04,cyan);}
  if(index===2){for(let i=0;i<4;i++)cyl(-.4,-.8+i*.5,0,.95,.35,i%2?blue:white);label('SQL',-.4,.2,1,1,.4);label('API',1.6,.6,.2,.8,.5);for(let i=0;i<5;i++)ball(.5+i*.25,.4,.1,.07,cyan);}
  if(index===3){ball(0,0,0,.65,blue);label('AI',0,0,.68,.65,.4);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const v=new T.Vector3(Math.cos(a)*1.65,Math.sin(a)*1.4,Math.sin(a*2)*.5);ball(v.x,v.y,v.z,.16,i%2?cyan:white);const line=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),v]),new T.LineBasicMaterial({color:cyan}));b.group.add(line);b.parts.push(line);}}
  if(index===4){box(0,0,0,2,2.8,.9,navy);for(let i=0;i<5;i++){box(0,-1+i*.5,.5,1.75,.38,.12,white);for(let j=0;j<5;j++)box(-.6+j*.19,-1+i*.5,.58,.08,.2,.04,blue);ball(.65,-1+i*.5,.6,.05,cyan);}label('ON-PREMISE',0,1.65,.1,2,.3);}
  if(index===5){box(0,.6,-.3,3,1.9,.14,white);for(let c=0;c<3;c++){label(['PLAN','BUILD','SHIP'][c],c-1,1.3,-.2,.8,.25);for(let r=0;r<2;r++)box(c-1,.85-r*.5,-.15,.7,.32,.05,c%2?cyan:blue);}const teamStart=b.parts.length;person(-1.2,.7);person(1.2,.7); b.parts.slice(teamStart).forEach(p=>{p.scale.multiplyScalar(.55);p.position.multiplyScalar(.55);p.position.y-=.7;});}
  return b.finish();
}
export function projectAsset(index:number):Asset {
  const b=builder(); const {box,ball,cyl,label,person}=b;
  const moving:T.Object3D[]=[];let filmTool:T.Object3D|undefined,warranty:T.Object3D|undefined;
  if(index===0){person(-1.45,.1,true);box(-.85,.05,.75,.9,.75,.1,navy);label('INPUT',-.85,.1,.82,.7,.25);box(.15,.05,-.2,.65,1.7,.65,blue);label('LOCAL AI',.15,1.2,.2,1.2,.3);for(let i=0;i<5;i++)moving.push(ball(-.5+i*.4,.35,.9,.07,cyan));['S · Subjective','O · Objective','A · Assessment','P · Plan'].forEach((s,i)=>{box(1.65,.95-i*.46,0,1.65,.37,.12,white);label(s,1.65,.95-i*.46,.08,1.5,.26);});}
  if(index===1){person(-1.4,0);box(-.8,.1,.75,.4,.7,.12,navy);box(.55,.2,0,1.35,2.7,.2,white);box(.55,.2,.12,1.15,2.35,.05,blue);['A question','Processing…','AI assistance'].forEach((s,i)=>{moving.push(label(s,.6,.85-i*.6,.18,1,.32));});ball(1.9,.7,.1,.4,cyan);label('AI',1.9,.7,.52,.5,.3);for(let i=0;i<4;i++)moving.push(ball(1.25+i*.18,-.5,.2,.06,cyan));}
  if(index===2){for(const x of [-1.2,1.2])for(const z of [-.65,.65]){const wheel=cyl(x,-.85,z,.42,.25,navy);wheel.rotation.x=Math.PI/2;const hub=cyl(x,-.85,z*1.2,.2,.27,white);hub.rotation.x=Math.PI/2;}
    box(0,-.4,0,3.8,.6,1.35,blue);box(0,.2,0,2,.75,1.2,white);box(0,.28,.63,1.75,.5,.04,cyan);box(0,.28,-.63,1.75,.5,.04,cyan);box(-1.8,-.28,0,.12,.2,1,white);box(1.8,-.28,0,.12,.2,1,white);
    const film=box(0,.3,.68,1.7,.48,.025,navy);moving.push(film);const roll=cyl(1.9,.8,0,.18,1.2,navy);roll.rotation.z=Math.PI/2;filmTool=box(.7,1.25,.7,.8,.14,.18,cyan);warranty=label('WARRANTY ✓',-.8,1.45,.2,1.8,.4);}
  return b.finish((p,t)=>{if(index===2){moving[0].scale.x=Math.max(.001,smooth(p/.7));if(filmTool){filmTool.position.x=1.2-smooth(p/.7)*2.4;filmTool.position.y=.6;}if(warranty)warranty.visible=warranty.visible&&p>.7;}moving.forEach((m,i)=>{m.visible=m.visible && p>i/Math.max(1,moving.length)*.75; if(index!==2)m.scale.setScalar(.85+.15*Math.sin(t*2-i));});});
}
// A dedicated waist-up portrait: project/team figures keep their own proportions.
function heroPortrait() {
  const group = new T.Group();
  group.position.set(0, 0, -1.3);
  const skin = 0xd9a47f, hair = 0x202b43;
  function ellipsoid(name:string, x:number, y:number, z:number, sx:number, sy:number, sz:number, color:number) {
    const mesh = new T.Mesh(new T.SphereGeometry(1, 24, 16), new T.MeshStandardMaterial({color, roughness:.75}));
    mesh.name=name; mesh.position.set(x,y,z); mesh.scale.set(sx,sy,sz);group.add(mesh);return mesh;
  }
  function limb(name:string, from:T.Vector3, to:T.Vector3, radius:number, color:number) {
    const mesh=new T.Mesh(new T.CapsuleGeometry(radius,Math.max(.01,from.distanceTo(to)-radius*2),6,16),new T.MeshStandardMaterial({color,roughness:.8}));
    mesh.name=name;mesh.position.copy(from).add(to).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),to.clone().sub(from).normalize());group.add(mesh);
  }
  // Tapered shirt ends at the waist, with no lower-body geometry.
  const torso=new T.Mesh(new T.CylinderGeometry(.72,.55,1.22,24),new T.MeshStandardMaterial({color:blue,roughness:.85}));
  torso.name='portrait-shirt';torso.position.y=.83;torso.scale.z=.64;group.add(torso);
  ellipsoid('shoulders',0,1.29,0,.89,.3,.43,blue);
  ellipsoid('neck',0,1.61,0,.22,.32,.22,skin);
  const collar=new T.Mesh(new T.TorusGeometry(.255,.055,8,32),new T.MeshStandardMaterial({color:navy,roughness:.85}));
  collar.position.set(0,1.51,.02);collar.rotation.x=Math.PI/2;group.add(collar);
  ellipsoid('face',0,2.23,.015,.58,.69,.51,skin);
  for(const side of [-1,1]) {
    ellipsoid('ear',side*.575,2.2,0,.115,.18,.12,skin);
    ellipsoid('ear-inner',side*.61,2.2,.075,.047,.105,.04,0xb97f62);
    ellipsoid('eye-white',side*.215,2.29,.468,.117,.078,.043,0xfff7ed);
    ellipsoid('iris',side*.205,2.29,.505,.053,.06,.025,0x3c302b);
    ellipsoid('pupil',side*.205,2.29,.525,.026,.04,.014,0x172135);
    ellipsoid('eye-catchlight',side*.205-.012,2.312,.54,.013,.014,.006,0xffffff);
    const brow=ellipsoid('eyebrow',side*.215,2.46,.463,.14,.03,.034,hair);brow.rotation.z=side*-.1;
    ellipsoid('cheek',side*.29,2.09,.441,.13,.06,.016,0xd19a7e);
    limb('shirt-sleeve',new T.Vector3(side*.69,1.3,0),new T.Vector3(side*.9,.91,.16),.225,blue);
    ellipsoid('elbow',side*.9,.86,.17,.15,.18,.15,skin);
    limb('forearm',new T.Vector3(side*.9,.84,.17),new T.Vector3(side*.84,.39,.83),.14,skin);
    ellipsoid('hand',side*.82,.34,.96,.17,.095,.21,skin);
    for(let finger=0;finger<4;finger++)ellipsoid('finger',side*.82+(finger-1.5)*.07,.31,1.1,.031,.044,.13,skin);
    ellipsoid('thumb',side*.65,.37,.96,.065,.07,.13,skin);
  }
  ellipsoid('nose-bridge',0,2.23,.49,.072,.145,.07,skin);
  ellipsoid('nose-tip',0,2.15,.558,.10,.076,.08,0xd49a75);
  const smile=new T.CatmullRomCurve3([new T.Vector3(-.15,1.99,.51),new T.Vector3(0,1.964,.523),new T.Vector3(.15,1.99,.51)]);
  group.add(new T.Mesh(new T.TubeGeometry(smile,20,.016,6,false),new T.MeshStandardMaterial({color:0x8c5147,roughness:1})));
  // Layered swept hair, rather than a single block perched on the head.
  const cap=new T.Mesh(new T.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI*.53),new T.MeshStandardMaterial({color:hair,roughness:.95}));
  cap.position.set(0,2.47,-.04);cap.scale.set(.605,.47,.52);group.add(cap);
  for(let i=0;i<5;i++) {
    const lock=ellipsoid('swept-hair',-.4+i*.18,2.65+Math.sin(i*.65)*.09,.31,.23,.13,.26,i%2?0x29364f:hair);lock.rotation.z=-.23;
  }
  for(const side of [-1,1])ellipsoid('sideburn',side*.51,2.4,-.015,.08,.22,.23,hair);
  const seam=new T.Mesh(new T.BoxGeometry(.025,.85,.012),new T.MeshStandardMaterial({color:0x6290ff}));seam.position.set(0,.86,.455);group.add(seam);
  const badge=new T.Mesh(new T.BoxGeometry(.22,.09,.025),new T.MeshStandardMaterial({color:cyan}));badge.position.set(.34,1.14,.39);group.add(badge);
  return group;
}

export function heroAsset():Asset {
  const b=builder();const {box,cyl,label}=b;
  const portrait=heroPortrait();b.group.add(portrait);
  for(const x of [-1.8,1.8])for(const z of [-.9,.9])box(x,-1,z,.15,1.8,.15,white);
  box(0,0,0,4.5,.18,2.5,white);
  box(0,.15,0,2.1,.12,1.4,blue);box(0,.23,0,1.95,.05,1.3,white);
  for(let r=0;r<4;r++)for(let c=0;c<10;c++)box(-.8+c*.178,.28,-.42+r*.17,.13,.04,.11,navy);
  box(0,.28,.48,.7,.035,.28,blue);cyl(0,.3,-.62,.08,1.9,blue).rotation.z=Math.PI/2;
  box(0,1,-.68,2.12,1.35,.12,blue);
  const display:T.Mesh<T.BufferGeometry,T.Material>=box(0,1,-.6,1.9,1.12,.035,navy);
  display.material.dispose();display.material=new T.MeshBasicMaterial({color:navy});
  const screenTitle=label('SELECTED WORKS',0,1,-.57,1.65,.3);
  screenTitle.material.transparent=true;
  b.ball(0,1.6,-.58,.03,white);b.ball(.9,.36,-.55,.03,cyan);
  box(-1.65,.15,.1,.8,.05,1.1,blue);for(let i=0;i<5;i++)box(-1.65,.19+i*.035,.1,.74,.025,1,white);box(-1.65,.38,.1,.8,.05,1.1,blue);box(-2.02,.26,.1,.06,.22,1.1,blue);
  const cupX=1.55,cupZ=.35;
  cyl(cupX,.16,cupZ,.46,.06,white);
  const shape=new T.Shape();shape.absarc(0,0,.31,0,Math.PI*2,false);const hole=new T.Path();hole.absarc(0,0,.25,0,Math.PI*2,true);shape.holes.push(hole);
  const cup=b.add(new T.ExtrudeGeometry(shape,{depth:.56,bevelEnabled:false,curveSegments:24}),white,cupX,.2,cupZ);cup.rotation.x=-Math.PI/2;
  cyl(cupX,.23,cupZ,.26,.04,white);
  const handle=b.add(new T.TorusGeometry(.21,.055,8,20),blue,cupX+.36,.49,cupZ);handle.rotation.y=0;
  const coffee=cyl(cupX,.26,cupZ,.247,.018,0x513025); b.parts.pop();
  const kettle=new T.Group();b.group.add(kettle);
  const k=(g:T.BufferGeometry,c:number,x:number,y:number,z:number)=>b.add(g,c,x,y,z,kettle);
  k(new T.SphereGeometry(.43,16,12),white,0,0,0);k(new T.CylinderGeometry(.3,.3,.09,20),blue,0,-.35,0);k(new T.CylinderGeometry(.3,.34,.07,20),blue,0,.34,0);k(new T.SphereGeometry(.075,12,8),navy,0,.44,0);
  k(new T.TorusGeometry(.3,.065,8,20),blue,.4,.05,0);
  const curve=new T.CatmullRomCurve3([new T.Vector3(-.25,0,0),new T.Vector3(-.5,.05,0),new T.Vector3(-.65,.3,0),new T.Vector3(-.78,.35,0)]);
  k(new T.TubeGeometry(curve,16,.065,8,false),white,0,0,0);
  const tip=new T.Object3D();tip.position.set(-.78,.35,0);kettle.add(tip);
  k(new T.TorusGeometry(.065,.018,8,16),blue,-.78,.35,0).rotation.y=Math.PI/2;
  const stream=b.add(new T.CylinderGeometry(1,1,1,10),0x69432b,0,0,0);b.parts.pop();
  const ripple=b.add(new T.TorusGeometry(.16,.008,6,24),0xcba37a,cupX,.6,cupZ);ripple.rotation.x=Math.PI/2;b.parts.pop();
  const drops=Array.from({length:4},()=>{const d=b.ball(cupX,.6,cupZ,.025,0x825233);b.parts.pop();return d;});
  const start=new T.Vector3(),end=new T.Vector3(),direction=new T.Vector3(),up=new T.Vector3(0,1,0);
  const asset=b.finish((p,t)=>{
    screenTitle.material.opacity=1-smooth((p-.85)/.08);
    // Stay centered behind the desk throughout assembly; never slide sideways.
    portrait.position.y=Math.sin(t*.9)*.012;
    portrait.rotation.y=Math.sin(t*.55)*.018;
    const pour=clamp((p-.59)/.28); const active=p>.56&&p<.94;
    kettle.visible=active;kettle.position.set(cupX+.72,1.65+(1-smooth((p-.56)/.07))*4+smooth((p-.88)/.06)*4,cupZ);kettle.rotation.z=smooth((p-.6)/.06)*.65*(1-smooth((p-.85)/.04));
    coffee.visible=p>.59;coffee.position.y=.26+smooth(pour)*.39;
    kettle.updateMatrixWorld(true);tip.getWorldPosition(start);b.group.worldToLocal(start);end.set(cupX,coffee.position.y,cupZ);direction.subVectors(end,start);
    stream.visible=p>.62&&p<.87;stream.position.copy(start).add(end).multiplyScalar(.5);stream.quaternion.setFromUnitVectors(up,direction.clone().normalize());stream.scale.set(.035*(1-smooth((p-.83)/.04)),direction.length(),.035*(1-smooth((p-.83)/.04)));
    ripple.visible=stream.visible;ripple.position.y=coffee.position.y+.012;ripple.scale.setScalar(.75+.25*Math.sin(t*5));
    drops.forEach((d,i)=>{d.visible=stream.visible;d.position.set(cupX+Math.sin(t*4+i)*.15,coffee.position.y+Math.abs(Math.sin(t*4+i))*.15,cupZ+Math.cos(t*4+i)*.15);});
  });return asset;
}




