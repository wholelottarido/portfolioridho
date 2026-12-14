"use client";
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { projects, skills } from '@/lib/portfolio-data';
import { chapterAt, workPose, motionConfig, journeyPose, journeyDistance, heroDistance, workDistance } from './timeline';
import { HeadingMotion } from './HeadingMotion';
const Scene=dynamic(()=>import('./Scene'),{ssr:false});
export function useSceneSupport(){const [enabled,setEnabled]=useState(false);useEffect(()=>{const mq=matchMedia('(min-width: 901px) and (min-height: 650px) and (prefers-reduced-motion: no-preference) and (pointer: fine)');const update=()=>setEnabled(mq.matches);update();mq.addEventListener('change',update);return()=>mq.removeEventListener('change',update);},[]);return enabled;}
const descriptions=['The languages behind my applications.','Interfaces for web and mobile.','APIs, structured data, and application services.','Local models, retrieval, and intelligent workflows.','Deployment and infrastructure under local control.','Coordinating people, delivery, and documentation.'];
export function ScrollStage({kind,children}:{kind:'hero'|'works'|'toolkit';children?:ReactNode}){
  const host=useRef<HTMLElement>(null);
  const supported=useSceneSupport();
  const [failed,setFailed]=useState(false),[paused,setPaused]=useState(false),[progress,setProgress]=useState(0);
  const fail=useCallback(()=>setFailed(true),[]);
  const enabled=supported&&!failed;
  const journey=journeyPose(progress);
  const showingWorks=kind==='works'||kind==='hero'&&enabled&&journey.inWorks;
  const localProgress=kind==='hero'?(showingWorks?journey.works:journey.hero):progress;
  const pose=showingWorks?workPose(localProgress):chapterAt(localProgress,6);
  const index=pose.index;
  const dark=kind!=='hero'||enabled&&journey.hero>=.95;
  useEffect(()=>{window.dispatchEvent(new Event('scene-theme'));},[dark]);
  const jump=(i:number)=>{
    const el=host.current;if(!el)return;
    const offset=kind==='hero'?(heroDistance+workDistance*(i+.24)/3)*innerHeight:(el.offsetHeight-innerHeight)*(i+.24)/(kind==='works'?3:6);
    window.scrollTo({top:el.getBoundingClientRect().top+scrollY+offset,behavior:'auto'});
  };
  const screens=kind==='hero'?journeyDistance+1:kind==='works'?motionConfig.workScreens:motionConfig.toolkitScreens;
  return <section ref={host} id={kind==='hero'?'home':kind==='works'?'selected-works':'skills'} className={`scroll-stage ${kind}-stage ${kind==='hero'?'journey-stage':''} ${enabled?'scene-enabled':'scene-fallback'}`} style={enabled?{height:`${screens*100}vh`}:undefined}>
    {kind==='hero'&&<div id="selected-works" className="works-anchor" style={enabled?{top:`${heroDistance*100}vh`}:undefined}/>}
    <div className={`stage-sticky ${showingWorks?'showing-works':''}`} data-header-dark={dark?'true':undefined}>
      {enabled&&<Scene kind={kind} host={host} paused={paused} onProgress={setProgress} onFailure={fail}/>}
      {kind==='hero'&&!showingWorks&&<div className="hero-overlay" style={enabled?{opacity:Math.max(0,1-journey.hero*5),pointerEvents:journey.hero>.2?'none':undefined}:undefined}>{children}</div>}
      {showingWorks&&<>
        <div className="stage-label">01 / SELECTED WORKS <span>Ideas → working systems</span></div>
        {enabled&&<div className="work-copy" key={index}><p className="chapter-number">0{index+1} / 03</p><HeadingMotion text={projects[index].title}/><p>{projects[index].shortDescription}</p><Link href={`/projects/${projects[index].slug}`} className="stage-link">Explore case study ↗</Link></div>}
        {!enabled&&<div className="compact-works"><h2>Selected Works</h2><p>Full-stack execution, local AI, and practical business workflows.</p><a href="#projects">Explore all five projects ↓</a></div>}
      </>}
      {kind==='toolkit'&&<>
        <div className="stage-label">02 / MY TOOLKIT <span>Tools for useful systems</span></div>
        {enabled?<div className="toolkit-copy" key={index}><div><p className="chapter-number">0{index+1} / 06</p><HeadingMotion text={skills[index].category}/><p>{descriptions[index]}</p></div><ul>{skills[index].items.map(item=><li key={item}>{item}</li>)}</ul></div>:<div className="compact-toolkit"><HeadingMotion text="My Toolkit"/><p>Technical breadth with a strong bias toward building useful systems.</p><div className="toolkit-grid">{skills.map((group,i)=><article key={group.category}><span>0{i+1}</span><h3>{group.category}</h3><p>{descriptions[i]}</p><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div>}
      </>}
      {enabled&&<div className="stage-controls" style={kind==='hero'&&!showingWorks?{opacity:1-Math.max(0,(journey.hero-.85)/.14),pointerEvents:journey.hero>.98?'none':undefined}:undefined}><button onClick={()=>setPaused(!paused)} aria-pressed={paused}>{paused?'Resume 3D':'Pause 3D'}</button>{(showingWorks||kind==='toolkit')&&<nav aria-label={`${showingWorks?'works':'toolkit'} chapters`}>{(showingWorks?projects.slice(0,3):skills).map((_,i)=><button key={i} aria-label={`Chapter ${i+1}: ${showingWorks?projects[i].title:skills[i].category}`} aria-current={index===i?'step':undefined} onClick={()=>jump(i)}>0{i+1}</button>)}</nav>}<a href={kind==='toolkit'?'#education':'#projects'}>{kind==='toolkit'?'Education':showingWorks?'All projects':'Skip to projects'} ↓</a><div className="stage-progress" style={{transform:`scaleX(${localProgress})`}}/></div>}
    </div>
  </section>;
}

