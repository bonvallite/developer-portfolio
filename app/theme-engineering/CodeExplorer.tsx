'use client';
import {useRef,useState} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
gsap.registerPlugin(useGSAP);

// Fictional, minimal Shopify theme-block example; not copied from a client theme.
// The React preview simulates the output, rather than executing Shopify Liquid.
const schema={name:'Collection showcase',settings:[{type:'text',id:'heading',label:'Heading',default:'Explore collections'},{type:'range',id:'columns',label:'Columns',min:2,max:4,step:1,default:3}],blocks:[{type:'_collection-card'}],presets:[{name:'Collection showcase'}]};
const blockSchema={name:'Collection card',settings:[{type:'collection',id:'collection',label:'Collection'},{type:'text',id:'title',label:'Custom title'}],presets:[{name:'Collection card'}]};
const sectionSource='<section class="showcase">\n  <h2>{{ section.settings.heading | escape }}</h2>\n  <div class="showcase-grid" style="--columns: {{ section.settings.columns }}">\n    {% content_for \'blocks\' %}\n  </div>\n</section>\n{% schema %}\n'+JSON.stringify(schema,null,2)+'\n{% endschema %}';
const blockSource='<article {{ block.shopify_attributes }}>\n  {% assign collection = block.settings.collection %}\n  {% if collection != blank %}\n    <a href="{{ collection.url }}">\n      {{ block.settings.title | default: collection.title | escape }}\n    </a>\n  {% else %}\n    <span>{{ block.settings.title | escape }}</span>\n  {% endif %}\n</article>\n{% schema %}\n'+JSON.stringify(blockSchema,null,2)+'\n{% endschema %}';
const cssSource='.showcase-grid {\n  display: grid;\n  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .showcase-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}';
const nodes=['Schema controls','Saved JSON','Liquid rendering','Nested blocks','Storefront'];
export default function CodeExplorer(){
 const root=useRef<HTMLDivElement>(null);
 const timeline=useRef<gsap.core.Timeline|null>(null);
 const [heading,setHeading]=useState('Explore collections');
 const [columns,setColumns]=useState(3);
 const [mobile,setMobile]=useState(false);
 const [tab,setTab]=useState('Section');
 const [phase,setPhase]=useState(-1);
 const [campaign,setCampaign]=useState(false);
 const {contextSafe}=useGSAP(()=>()=>{timeline.current?.kill();},{scope:root});
 const runTrace=contextSafe(()=>{
  timeline.current?.kill();
  setPhase(-1);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setPhase(4);return;}
  const items=root.current?.querySelectorAll('[data-flow-node]');
  if(!items)return;
  const tl=gsap.timeline();timeline.current=tl;
  tl.set(items,{opacity:.45,scale:1});
  items.forEach((el,i)=>{tl.call(()=>setPhase(i)).to(el,{opacity:1,scale:1.035,duration:.25}).to(el,{scale:1,duration:.25});});
 });
 const saved={sections:{showcase:{type:'collection-showcase',settings:{heading,columns},blocks:{card_1:{type:'_collection-card',settings:{title:'Essentials'}},card_2:{type:'_collection-card',settings:{title:'Accessories'}}},block_order:['card_1','card_2']}},order:['showcase']};
 const sources:Record<string,string>={Section:sectionSource,Schema:JSON.stringify(schema,null,2),Block:blockSource,JSON:JSON.stringify(saved,null,2),CSS:cssSource};
 return <section ref={root} className="te-explorer" id="code-explorer"><h2>Inside the code: design to storefront</h2><p>Change a merchant setting, inspect its saved value and trace the rendering journey. The code is a standalone educational example, not a production theme export.</p>
 <div className="te-grid te-flow">{nodes.map((node,i)=><article data-flow-node key={node} className={phase===i?'te-current':''}><small>0{i+1}</small><strong>{node}</strong></article>)}</div><button className="te-action" onClick={runTrace}>Trace data flow</button><p aria-live="polite">{phase<0?'Ready to trace':nodes[phase]}</p>
 <div className="te-editor"><aside><label>Merchant heading<input value={heading} onChange={e=>setHeading(e.target.value)}/></label><label>Desktop columns<select value={columns} onChange={e=>setColumns(Number(e.target.value))}>{[2,3,4].map(n=><option key={n}>{n}</option>)}</select></label><button aria-pressed={!mobile} onClick={()=>setMobile(false)}>Desktop</button><button aria-pressed={mobile} onClick={()=>setMobile(true)}>Mobile</button></aside><div className={'te-preview '+(mobile?'te-phone':'')}><h3>{heading}</h3><div className="te-cards" style={{gridTemplateColumns:'repeat('+ (mobile?2:columns)+',minmax(0,1fr))',gap:16}}>{['Essentials','Accessories'].map(title=><article key={title}><div className="te-art"/><strong>{title}</strong></article>)}</div></div></div>
 <div className="te-tabs" aria-label="Source files">{Object.keys(sources).map(name=><button key={name} aria-pressed={tab===name} onClick={()=>setTab(name)}>{name}</button>)}</div><pre tabIndex={0}><code>{sources[tab]}</code></pre>
 <h3>Custom feature: campaign switching</h3><p>Illustrative simulation of a scheduled campaign condition. A real theme evaluates dates in Liquid and needs timezone and caching validation.</p><button className="te-action" aria-pressed={campaign} onClick={()=>setCampaign(v=>!v)}>{campaign?'Return to regular content':'Simulate active campaign'}</button><div className="te-feature" aria-live="polite"><strong>{campaign?'Seasonal campaign':'Evergreen storefront'}</strong><p>{campaign?'Campaign block selected':'Regular content block selected'}</p></div>
 </section>;
}
