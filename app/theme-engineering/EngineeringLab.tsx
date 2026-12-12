'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import HeroSimulator from './HeroSimulator';
import StoryMotion from '../components/StoryMotion';
import ProjectStoryCue from '../components/ProjectStoryCue';
import { SlidersHorizontal, FileJson, Code2, Layers3, Paintbrush } from 'lucide-react';
import CodeExplorer from './CodeExplorer';
import VisualEngineering from './VisualEngineering';
import FeatureLab from './FeatureLab';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(useGSAP, ScrollTrigger);

const layers = [
 ['Schema','Defines merchant-editable controls','section and block schemas',SlidersHorizontal],
 ['JSON','Persists instances, values and ordering','templates/index.json',FileJson],
 ['Liquid','Renders HTML and business logic','sections/collection-showcase.liquid',Code2],
 ['Blocks','Reusable cards with independent settings','blocks/_collection-card.liquid',Layers3],
 ['CSS + JS','Responsive layout and interactions','assets/collection-showcase.*',Paintbrush],
] as const;
const steps = ['Audit requirements and existing theme','Create a development theme and rollback point','Build Liquid sections and nested blocks','Expose schema settings and presets','Integrate templates and responsive assets','Test accessibility, performance and editor behaviour','Document, approve and release'];
const initial = ['Essentials','Accessories','New arrivals','Seasonal edits'];
export default function EngineeringLab(){
 const root=useRef<HTMLDivElement>(null);
 const [heading,setHeading]=useState('Explore our collections');
 const [columns,setColumns]=useState(3);
 const [gap,setGap]=useState(16);
 const [cards,setCards]=useState(initial);
 const [dark,setDark]=useState(false);
 const [active,setActive]=useState(0);
 // Scoped animations are reverted on unmount. Reduced-motion visitors retain all content.
 useGSAP(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.from('[data-intro]',{y:16,stagger:.12,duration:.65,ease:'power2.out'});
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el=>gsap.from(el,{y:22,opacity:0,duration:.6,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
 },{scope:root});
 useGSAP(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.fromTo('[data-card]',{y:10,opacity:.65},{y:0,opacity:1,duration:.35,stagger:.045,overwrite:'auto'});
 },{scope:root,dependencies:[columns,cards,dark],revertOnUpdate:true});
 const config={type:'collection-showcase',settings:{heading,columns,gap,colour_scheme:dark?'dark':'light'},blocks:Object.fromEntries(cards.map((title,i)=>['card_'+i,{type:'_collection-card',settings:{title}}])),block_order:cards.map((_,i)=>'card_'+i)};
 return <div ref={root} className="te-lab">
 <header className="te-hero"><a href="/">← Portfolio</a><p data-intro className="te-kicker">JRV / SHOPIFY THEME ENGINEERING</p><h1 data-intro>Custom Shopify storefronts.<br/>Built to evolve.</h1><p data-intro>I build reusable Shopify sections, custom templates and nested blocks so your marketing team can manage content independently while your storefront remains maintainable.</p><div data-intro className="te-hero-actions"><a className="te-primary" href="#hero-simulator">Explore the hero simulator</a><a href="/#contact">Discuss your Shopify project</a></div><div className="te-proof" data-intro>{["Reusable architecture","Merchant-controlled content","Documented releases"].map(v=><span key={v}>{v}</span>)}</div></header><nav className="te-nav" aria-label="Engineering showcase sections">{[['Architecture','#merchant-architecture'],['Hero simulator','#hero-simulator'],['Code explorer','#code-explorer'],['Reusable design','#visual-engineering'],['Advanced features','#feature-lab'],['Actual reference source','#reference-source']].map(([label,url])=><a key={url} href={url}>{label}</a>)}</nav>
 <section data-architecture>
  <h2>How I build Shopify</h2>
  <p>Schema defines the controls. JSON saves their values. Liquid renders them.</p>
  <StoryMotion surface="project" story="theme-layers" replayLabel="Replay Shopify theme layers" simultaneous>
   <div className="te-grid">
    {layers.map(([name,desc,file,Icon],i) => <button type="button" key={name} className="jrv-project-story-step"
      aria-pressed={active===i} onClick={()=>setActive(i)}>
      <ProjectStoryCue/>
      <strong><Icon size={19} className="jrv-project-story-icon" aria-hidden="true"/>{name}</strong>
      <span>{desc}</span><small>{file}</small>
    </button>)}
   </div>
  </StoryMotion>
  <p aria-live="polite"><strong>{layers[active][0]}:</strong> {layers[active][1]}</p>
 </section>
 <section><h2>From requirement to release</h2><ol>{steps.map(step=><li data-reveal key={step}>{step}</li>)}</ol></section>
 <section id="editor"><h2>Try a reusable section</h2><p>Illustrative theme editor, using fictional content and local state. No Shopify connection.</p><div className="te-editor"><aside><label>Heading<input value={heading} onChange={e=>setHeading(e.target.value)}/></label><label>Columns<select value={columns} onChange={e=>setColumns(Number(e.target.value))}>{[2,3,4].map(n=><option key={n}>{n}</option>)}</select></label><label>Gap: {gap}px<input type="range" min="4" max="32" value={gap} onChange={e=>setGap(Number(e.target.value))}/></label><label><input type="checkbox" checked={dark} onChange={e=>setDark(e.target.checked)}/> Dark colour scheme</label>{cards.map((card,i)=><label key={i}>Block {i+1}<input value={card} onChange={e=>setCards(old=>old.map((v,j)=>i===j?e.target.value:v))}/><button disabled={i===0} onClick={()=>setCards(old=>{const next=[...old];[next[i-1],next[i]]=[next[i],next[i-1]];return next;})}>Move up</button><button onClick={()=>setCards(old=>old.filter((_,j)=>j!==i))}>Remove</button></label>)}<button disabled={cards.length>=8} onClick={()=>setCards(old=>[...old,'New collection'])}>Add block</button></aside><div className={'te-preview '+(dark?'te-dark':'')}><h3>{heading}</h3><div className="te-cards" style={{gridTemplateColumns:'repeat('+columns+',minmax(0,1fr))',gap}}>{cards.map((card,i)=><article data-card key={i}><div className="te-art" aria-hidden="true"/><strong>{card}</strong><span>Collection preview</span></article>)}</div></div></div><h3>Saved configuration (illustrative)</h3><pre>{JSON.stringify(config,null,2)}</pre></section>
 {/* Public-safe architecture narrative: original examples, not employer theme source. */}
 <section id="merchant-architecture"><p className="te-kicker">MODULAR ONLINE STORE 2.0</p><h2>Build the system once. Let marketing manage the content.</h2><p>I engineer reusable Liquid sections, nested theme blocks and configurable JSON templates instead of hard-coding every campaign banner. Each template instance can retain its own content, layout and block ordering.</p><div className="te-grid">{[['templates/index.json','Stores the merchant’s chosen settings, section instances and block order.'],['sections/custom-hero.liquid','Defines the hero structure, section schema and supported blocks.'],['blocks/_hero-slide.liquid','Renders an independently configurable heading, image, video or button.'],['assets/custom-hero.css + .js','Controls responsive design, carousel behaviour and optional GSAP motion.']].map(([file,description])=><article key={file} data-reveal><strong>{file}</strong><p>{description}</p><i data-wire/></article>)}</div><h3>Developer and merchant responsibilities</h3><div className="te-grid"><article><strong>Marketing team</strong><p>Update campaign copy, choose media, reorder slides and configure existing settings through the Shopify theme editor without editing source code.</p></article><article><strong>Shopify developer</strong><p>Extend schemas when new controls are needed; change Liquid, CSS and JavaScript for new functionality or design behaviour. Validate editor lifecycle, accessibility and performance before release.</p></article></div><p>Illustrative architecture, not a client theme export. Source changes are documented in inline comments and a dated theme changelog, with affected files, theme identifier, rationale and validation recorded before release.</p></section>
 <HeroSimulator/>
 <CodeExplorer/>
 <VisualEngineering/>
 <FeatureLab/>
 <section><h2>Build once. Reuse across templates.</h2><div className="te-grid">{['Homepage','Landing page','Collection page','Campaign page'].map(page=><article data-reveal key={page}><strong>{page}</strong><p>Shared section code, independent instance settings.</p></article>)}</div></section>
 <section><h2>Advanced feature engineering</h2><div className="te-grid">{['Scheduled campaign switching','Dynamic product and collection tabs','Responsive media and accessible carousels','Custom delivery and commerce integrations'].map(feature=><article data-reveal key={feature}>{feature}</article>)}</div><p>New features require implementation and validation, not just schema changes.</p></section>
 <section className="te-closing"><h2>Have a Shopify project in mind?</h2><p>Custom sections, campaign-ready templates, theme extensions and storefront integrations designed around your team’s workflow.</p>{/* Return to the service scope without losing the existing enquiry route. */}<a className="te-primary" href="/#contact">Discuss your project</a> <a href="/shopify-developer">Explore Shopify development services</a></section></div>;
}
