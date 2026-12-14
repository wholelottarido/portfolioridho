"use client";
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useSceneSupport } from './ScrollStage';
const Scene=dynamic(()=>import('./Scene'),{ssr:false});
export function ContactCorners(){const mount=useRef<HTMLDivElement>(null);const host=useRef<HTMLElement|null>(null);const supported=useSceneSupport();const [corner,setCorner]=useState<number|null>(null);const [failed,setFailed]=useState(false);const fail=useCallback(()=>setFailed(true),[]);
  useEffect(()=>{const section=mount.current?.closest('section');if(!section||!supported||failed)return;host.current=section;
    const hide=()=>setCorner(null);const move=(e:PointerEvent)=>{if((e.target as Element).closest('h1,h2,h3,p,a,button,input,label')){hide();return;}const r=section.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;const w=Math.min(230,r.width*.22),h=Math.min(150,r.height*.25);const left=x<w,right=x>r.width-w,top=y<h,bottom=y>r.height-h;setCorner(top&&left?0:top&&right?1:bottom&&left?2:bottom&&right?3:null);};
    section.addEventListener('pointermove',move);section.addEventListener('pointerleave',hide);['scroll','resize','blur'].forEach(e=>window.addEventListener(e,hide,{passive:true}));document.addEventListener('visibilitychange',hide);
    return()=>{section.removeEventListener('pointermove',move);section.removeEventListener('pointerleave',hide);['scroll','resize','blur'].forEach(e=>window.removeEventListener(e,hide));document.removeEventListener('visibilitychange',hide);};
  },[supported,failed]);
  return <div ref={node=>{mount.current=node;host.current=node?.closest("section")??null;}} aria-hidden="true" className="contact-decor">{supported&&!failed&&<div style={{display:corner===null?"none":undefined}} className={`corner-object corner-${corner??0}`}><Scene kind="corner" host={host} paused={false} onFailure={fail} corner={corner??0}/></div>}</div>;
}


