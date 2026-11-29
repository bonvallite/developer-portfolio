'use client';
import {useRef,useState} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(useGSAP,ScrollTrigger);

// Original fictional design study. The same React component illustrates independent
// Shopify section instances; it does not connect to or render a live Shopify theme.
const pages=[
 {name:'Homepage',heading:'Everyday essentials',items:['Linen shirt','Canvas tote','Leather shoe'],tone:'sand'},
 {name:'Campaign',heading:'The weekend edit',items:['Canvas tote','Leather shoe'],tone:'green'},
 {name:'Collection',heading:'Complete your wardrobe',items:['Leather shoe','Linen shirt','Canvas tote'],tone:'cream'}
];
function ProductArt({name}:{name:string}){
 return <svg viewBox="0 0 160 120" role="img" aria-label={name+' illustration'}><rect width="160" height="120" rx="6" fill="#e6dfd0"/>{name==='Linen shirt'?<path d="M58 22L35 35 17 64 40 77 48 63V104H112V63L120 77 143 64 125 35 102 22Q80 46 58 22Z" fill="#b9a58b" stroke="#786b59" strokeWidth="2"/>:name==='Canvas tote'?<><path d="M46 43H114L125 105H35Z" fill="#7e9b87" stroke="#4e6858" strokeWidth="2"/><path d="M61 44V29Q80 5 99 29V44" fill="none" stroke="#4e6858" strokeWidth="5"/></>:<path d="M24 78Q44 74 59 41L84 48 96 73 137 83Q149 97 133 103H26Q12 95 24 78Z" fill="#a56c43" stroke="#714b36" strokeWidth="2"/>}</svg>;
}
function Instance({page,compact}:{page:typeof pages[number],compact:boolean}){
 return <article className={'te-instance te-tone-'+page.tone} data-instance><small>{page.name} / independent settings</small><h3>{page.heading}</h3><div className="te-instance-grid" style={{gridTemplateColumns:'repeat('+ (compact?2:page.items.length)+',minmax(0,1fr))'}}>{page.items.map(name=><div key={name}><ProductArt name={name}/><strong>{name}</strong></div>)}</div></article>;
}
const files=[['Design brief','Layout, spacing, typography'],['sections/collection-showcase.liquid','Markup and settings'],['blocks/_collection-card.liquid','Repeatable card'],['assets/collection-showcase.css','Responsive presentation'],['templates/*.json','Independent instances']];
export default function VisualEngineering(){
 const root=useRef<HTMLDivElement>(null);
 const [compact,setCompact]=useState(false);
 const [mode,setMode]=useState<'merchant'|'developer'>('merchant');
 const [selected,setSelected]=useState(0);
 const {contextSafe}=useGSAP(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.from('[data-visual-stage]',{y:24,opacity:0,stagger:.15,duration:.65,scrollTrigger:{trigger:root.current,start:'top 80%',once:true}});
 },{scope:root});
 const replay=contextSafe(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.fromTo('[data-branch-line]',{scaleY:0},{scaleY:1,transformOrigin:'top',duration:.6,overwrite:true});
  gsap.fromTo('[data-instance]',{opacity:.35,y:14},{opacity:1,y:0,stagger:.14,duration:.5,overwrite:true});
 });
 return <section ref={root} id="visual-engineering"><h2>From design to a reusable storefront</h2><p>Original design study inspired by a Figma-to-Shopify workflow. No client assets or live store data.</p>
 <div className="te-visual-stages">{['Design specification','Component architecture','Merchant-ready storefront'].map((stage,i)=><article data-visual-stage key={stage}><small>0{i+1}</small><h3>{stage}</h3>{i===0?<div className="te-wireframe"><i/><i/><div><i/><i/><i/></div></div>:i===1?<div className="te-mini-files">{files.slice(1).map(f=><span key={f[0]}>{f[0]}</span>)}</div>:<div className="te-mini-products">{pages[0].items.map(name=><ProductArt key={name} name={name}/>)}</div>}</article>)}</div>
 <h3>Exploded component architecture</h3><div className="te-file-layout"><div>{files.map(([name],i)=><button className="te-file-button" key={name} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{name}</button>)}</div><article><strong>{files[selected][0]}</strong><p>{files[selected][1]}</p></article></div>
 <h3>One implementation, three independent instances</h3><button className="te-action" onClick={replay}>Replay component distribution</button><button className="te-action" aria-pressed={compact} onClick={()=>setCompact(v=>!v)}>{compact?'Show wide layouts':'Show compact layouts'}</button><div className="te-source-node">collection-showcase.liquid</div><div className="te-branch-line" data-branch-line/><div className="te-instance-list">{pages.map(page=><Instance key={page.name} page={page} compact={compact}/>)}</div>
 <h3>Developer versus merchant</h3><div className="te-tabs"><button aria-pressed={mode==='developer'} onClick={()=>setMode('developer')}>Developer</button><button aria-pressed={mode==='merchant'} onClick={()=>setMode('merchant')}>Merchant</button></div><div className="te-feature" aria-live="polite">{mode==='developer'?<p>Implement Liquid, define schemas and presets, scope assets, test theme-editor lifecycle and document dependencies.</p>:<p>Choose collections, edit headings, reorder blocks, configure layouts and publish content through the native theme editor.</p>}</div>
 </section>;
}
