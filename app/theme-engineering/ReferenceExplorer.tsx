'use client';
import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
gsap.registerPlugin(useGSAP);
const section='sections/custom-hero.liquid',slide='blocks/_hero-slide.liquid';
const stages=[
 {title:'Theme Editor',file:section,match:'"id": "campaign_enabled"',detail:'Schema exposes merchant controls.'},
 {title:'Saved JSON',file:'templates/index.json',match:'"campaign_enabled"',detail:'Template stores independent settings.'},
 {title:'Section Liquid',file:section,match:'assign show_campaign = false',detail:'Render-time scheduling resolves the active group.'},
 {title:'Static group',file:section,match:"id: 'regular'",detail:'Fixed group ID identifies evergreen content in this example.'},
 {title:'Nested blocks',file:'blocks/_hero-group.liquid',match:"content_for 'blocks'",detail:'Group renders its ordered slide blocks.'},
 {title:'Resource resolution',file:slide,match:'assign heading =',detail:'Merchant settings override resource defaults.'},
 {title:'Storefront',file:slide,match:'<h2>',detail:'Liquid renders the resolved heading, media and CTA.'}
];
// Build-time public source strings only. The source trace illustrates render order using static files.
export default function ReferenceExplorer({sources}:{sources:Record<string,string>}){
 const root=useRef<HTMLElement>(null),panel=useRef<HTMLPreElement>(null),timeline=useRef<gsap.core.Timeline|null>(null);
 const [file,setFile]=useState(section),[phase,setPhase]=useState(-1);
 const {contextSafe}=useGSAP(()=>()=>{timeline.current?.kill();},{scope:root});
 const select=(i:number)=>{setPhase(i);setFile(stages[i].file);};
 const stop=()=>{timeline.current?.kill();timeline.current=null;};
 const runTrace=contextSafe(()=>{
  stop();
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){select(stages.length-1);return;}
  const nodes=root.current?.querySelectorAll('[data-reference-stage]');
  if(!nodes)return;
  const tl=gsap.timeline();timeline.current=tl;
  stages.forEach((_,i)=>{tl.call(()=>select(i)).fromTo(nodes[i],{scale:1},{scale:1.025,duration:.2,yoyo:true,repeat:1}).to({},{duration:.85});});
 });
 const lines=(sources[file]??'').split('\n');
 const highlighted=phase>=0&&stages[phase].file===file?lines.findIndex(line=>line.includes(stages[phase].match)):-1;
 // Scroll only the bounded code panel; never move page focus during playback.
 useEffect(()=>{const p=panel.current;const line=p?.querySelector<HTMLElement>('[data-reference-highlight]');if(p&&line)p.scrollTop=line.offsetTop-p.offsetTop-p.clientHeight/3;else if(p)p.scrollTop=0;},[file,highlighted]);
 return <section ref={root} id="reference-source" className="te-explorer"><h2>Inspect the actual Shopify reference source</h2><p>Original educational Liquid and JSON files from the repository. Static Theme Check passed on the initial reference candidate; store execution is not verified.</p><div className="te-grid te-flow">{stages.map((stage,i)=><button data-reference-stage key={stage.title} className={phase===i?'te-current':''} aria-pressed={phase===i} onClick={()=>{stop();select(i);}}><small>{i+1}</small><strong>{stage.title}</strong></button>)}</div><button className="te-action" onClick={runTrace}>Run reference trace</button> <button className="te-action" onClick={stop}>Stop trace</button><p aria-live="polite">{phase<0?'Select a stage or run the trace.':stages[phase].detail}</p><div className="te-tabs" aria-label="Reference source files">{Object.keys(sources).map(path=><button key={path} aria-pressed={file===path} onClick={()=>{stop();setPhase(-1);setFile(path);}}>{path}</button>)}</div><h3>{file}</h3><pre ref={panel} tabIndex={0} aria-label="Reference source code"><code>{lines.map((line,i)=><span key={i} className={'te-reference-line'+(i===highlighted?' te-reference-highlight':'')} data-reference-highlight={i===highlighted?true:undefined}><span aria-hidden="true" className="te-reference-number">{i+1}</span>{line||' '}</span>)}</code></pre><p><a href="https://github.com/bonvallite/developer-portfolio/tree/main/examples/shopify/modular-hero">Browse reference repository</a></p></section>;
}
