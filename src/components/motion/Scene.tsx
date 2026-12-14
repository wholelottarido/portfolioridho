"use client";
import { useEffect, useRef } from 'react';
import * as T from 'three';
import { assemble, heroAsset, projectAsset, toolkitAsset, type Asset } from './assets';
import { clamp, smooth, chapterAt, workPose, motionConfig, journeyPose } from './timeline';
export type SceneKind = 'hero'|'works'|'toolkit'|'corner';
export default function Scene({kind, host, paused, onProgress, onFailure, corner=0}: {kind:SceneKind;host: React.RefObject<HTMLElement|null>;paused:boolean;onProgress?:(p:number)=>void;onFailure:()=>void;corner?:number}) {
  const mount=useRef<HTMLDivElement>(null);const pausedRef=useRef(paused);pausedRef.current=paused;
  const progressRef=useRef(onProgress);progressRef.current=onProgress;
  const cornerRef=useRef(corner);cornerRef.current=corner;
  useEffect(()=>{
    const target=mount.current,section=host.current;if(!target||!section)return;
    let renderer:T.WebGLRenderer;
    try {renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});}catch {onFailure();return;}
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,motionConfig.pixelRatio));renderer.outputColorSpace=T.SRGBColorSpace;target.appendChild(renderer.domElement);
    const scene=new T.Scene();const camera=new T.PerspectiveCamera(36,1,.1,100);camera.position.set(5,3.3,8);
    scene.add(new T.HemisphereLight(0xdcecff,0x65738a,2.4));const light=new T.DirectionalLight(0xffffff,3);light.position.set(3,6,4);scene.add(light);const rim=new T.DirectionalLight(0x507aff,2);rim.position.set(-4,2,-3);scene.add(rim);
    const assets:Asset[]=kind==='hero'?[heroAsset(),...[0,1,2].map(projectAsset)]:kind==='works'?[0,1,2].map(projectAsset):[0,1,2,3,4,5].map(toolkitAsset);
    const worksBackground=new T.Color('#14223b');
    assets.forEach(a=>scene.add(a.group));
    const ring=new T.Mesh(new T.TorusGeometry(2.65,.018,8,80),new T.MeshBasicMaterial({color:0x6792ed,transparent:true,opacity:.4}));ring.rotation.x=Math.PI/2;ring.position.y=-1.65;scene.add(ring);ring.visible=kind!=='corner';
    let raf=0,visible=false,disposed=false,last=0,time=0,current=0,desired=0,top=0,distance=1,jump=true;
    let px=0,py=0,width=1,height=1;
    const measure=()=>{const r=section.getBoundingClientRect();top=r.top+window.scrollY;distance=Math.max(1,section.offsetHeight-window.innerHeight);width=Math.max(1,target.clientWidth);height=Math.max(1,target.clientHeight);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();read();};
    const read=()=>{desired=kind==='corner'?1:clamp((window.scrollY-top)/distance);if(Math.abs(desired-current)>.18)jump=true;wake();};
    const hash=()=>{jump=true;read();};
    const pointer=(e:PointerEvent)=>{px=(e.clientX/window.innerWidth-.5)*.12;py=(e.clientY/window.innerHeight-.5)*.08;};
    function wake(){if(!raf&&visible&&!document.hidden&&!disposed)raf=requestAnimationFrame(frame);}
    function frame(now:number){raf=0;if(disposed||!visible||document.hidden)return;const dt=last?Math.min(64,now-last):16;last=now;
      if(jump){current=desired;jump=false;}else current+=(desired-current)*(1-Math.exp(-dt/motionConfig.smoothingMs));
      if(!pausedRef.current)time+=dt/1000;
      progressRef.current?.(current);
      assets.forEach(a=>a.group.visible=false);
      if(kind==='hero'){
        const journey=journeyPose(current);
        if(!journey.inWorks){
          const p=journey.hero,a=assets[0];scene.background=null;
          a.group.visible=true;assemble(a,smooth((p-.1)/.48));a.animate?.(p,time);
          const workspace=smooth((p-.08)/.4),center=smooth((p-.12)/.32);
          const align=smooth((p-.72)/.12),zoom=smooth((p-.84)/.16);
          // The portrait starts on the right. The workspace moves to the viewport
          // center, then the camera aligns squarely with the actual screen plane.
          camera.setViewOffset(width,height,-width*.23*(1-center),0,width,height);
          camera.position.set((.65+workspace*2.1)*(1-align),(2.65+workspace*1.1)*(1-align)+align,(6.8+workspace*3.6)*(1-zoom)-.37*zoom);
          camera.lookAt(0,(1.65-workspace*.9)*(1-align)+align,-.7*(1-workspace)-.6*align);
          ring.visible=p>.12&&p<.9;a.group.rotation.y=px*.45*(1-align);
        }else{
          // Same renderer, camera viewport and pinned DOM node across the handoff.
          scene.background=worksBackground;ring.visible=true;
          const pose=workPose(journey.works),a=assets[pose.index+1];a.group.visible=true;
          assemble(a,pose.assembly);a.group.rotation.y=(pose.action-.5)*motionConfig.rotation;a.animate?.(pose.action,time);
          camera.setViewOffset(width,height,-width*.155,0,width,height);
          camera.position.set(4.23,2.82,10.9);camera.lookAt(0,0,0);
        }
      }else if(kind==='works'){
        const pose=workPose(current),a=assets[pose.index];a.group.visible=true;assemble(a,pose.assembly);a.group.rotation.y=(pose.action-.5)*motionConfig.rotation;a.animate?.(pose.action,time);camera.position.set(3.3,2.2,8.5);camera.lookAt(0,0,0);
      }else{
        const pose=chapterAt(current,6),idx=kind==='corner'?[0,1,3,4][cornerRef.current]:pose.index;const a=assets[idx];a.group.visible=true;
        const fade=kind==='corner'?1:Math.min(smooth(pose.local/.12),smooth((1-pose.local)/.12));
        a.group.traverse(o=>{const m=o as T.Mesh;if(m.material){const mats=Array.isArray(m.material)?m.material:[m.material];mats.forEach(mat=>{mat.transparent=true;mat.opacity=fade;});}});
        const scale=kind==='corner'?1:.85+.15*fade;a.group.scale.setScalar(scale);a.group.rotation.y=kind==='corner'?-.22:(pose.local-.5)*.6+px;a.group.position.y=Math.sin(time*.8)*.035;
        camera.position.set(3,1.6,8);camera.lookAt(0,py,0);
      }
      renderer.render(scene,camera);
      if(!pausedRef.current||Math.abs(current-desired)>.0001)wake();
    }
    const visibility=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;last=0;}else wake();};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible){jump=true;wake();}else{cancelAnimationFrame(raf);raf=0;last=0;}},{rootMargin:'100px'});observer.observe(target);
    const resize=new ResizeObserver(measure);resize.observe(target);resize.observe(section);
    const contextLost=(e:Event)=>{e.preventDefault();onFailure();};renderer.domElement.addEventListener('webglcontextlost',contextLost);
    window.addEventListener('scroll',read,{passive:true});window.addEventListener('resize',measure);window.addEventListener('hashchange',hash);window.addEventListener('pointermove',pointer,{passive:true});document.addEventListener('visibilitychange',visibility);
    const resume=()=>wake();section.addEventListener('scene-resume',resume);measure();
    return()=>{disposed=true;cancelAnimationFrame(raf);observer.disconnect();resize.disconnect();window.removeEventListener('scroll',read);window.removeEventListener('resize',measure);window.removeEventListener('hashchange',hash);window.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',visibility);section.removeEventListener('scene-resume',resume);renderer.domElement.removeEventListener('webglcontextlost',contextLost);
      scene.traverse(o=>{const m=o as T.Mesh;if(m.geometry)m.geometry.dispose();if(m.material){const materials=Array.isArray(m.material)?m.material:[m.material];materials.forEach(mat=>{const map=(mat as T.MeshBasicMaterial).map;map?.dispose();mat.dispose();});}});renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();};
  },[kind,host,onFailure]);
  useEffect(()=>{host.current?.dispatchEvent(new Event('scene-resume'));},[paused,corner,host]);
  return <div ref={mount} className={`scene-canvas scene-${kind}`} aria-hidden="true"/>;
}



