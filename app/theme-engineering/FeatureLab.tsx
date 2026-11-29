'use client';
import {useRef,useState} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
gsap.registerPlugin(useGSAP);

// Synthetic catalogue and UTC campaign window. No external commerce requests.
const products=[{name:'Linen shirt',group:'Clothing',material:'Linen',care:'Cold gentle wash'},{name:'Canvas tote',group:'Accessories',material:'Cotton canvas',care:'Spot clean'},{name:'Leather shoe',group:'Accessories',material:'Leather',care:'Use leather conditioner'}];
const lifecycle=['shopify:section:load','shopify:section:unload','shopify:block:select','shopify:block:deselect'];
export default function FeatureLab(){
 const root=useRef<HTMLDivElement>(null);
 const [group,setGroup]=useState('All');
 const [selected,setSelected]=useState(0);
 const [date,setDate]=useState('2026-12-05');
 const [events,setEvents]=useState<string[]>([]);
 const [mounted,setMounted]=useState(true);
 const active=date>='2026-12-01'&&date<'2026-12-09';
 const product=products[selected];
 useGSAP(()=>{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.fromTo('[data-feature-product]',{opacity:.35,y:12},{opacity:1,y:0,stagger:.08,duration:.35});},{scope:root,dependencies:[group],revertOnUpdate:true});
 useGSAP(()=>{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.fromTo('[data-campaign-preview]',{opacity:.4,y:8},{opacity:1,y:0,duration:.4});},{scope:root,dependencies:[active],revertOnUpdate:true});
 function simulate(event:string){setEvents(old=>[event,...old].slice(0,6));if(event===lifecycle[0])setMounted(true);if(event===lifecycle[1])setMounted(false);}
 return <section ref={root} id="feature-lab"><h2>Advanced Shopify functionality</h2><p>Interactive engineering simulations with fictional data. No live theme or customer records.</p>
 <h3>01 / Dynamic collection tabs</h3><div className="te-tabs">{['All','Clothing','Accessories'].map(g=><button key={g} aria-pressed={group===g} onClick={()=>setGroup(g)}>{g}</button>)}</div><div className="te-grid">{products.filter(p=>group==='All'||p.group===group).map(p=><article data-feature-product key={p.name}><strong>{p.name}</strong><p>{p.material}</p></article>)}</div><pre>{'{% for product in block.settings.collection.products limit: 8 %}\n  {% render \'product-card\', product: product %}\n{% endfor %}'}</pre>
 <h3>02 / Structured product content</h3><div className="te-tabs">{products.map((p,i)=><button key={p.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{p.name}</button>)}</div><div className="te-editor"><div className="te-feature"><strong>Product metafield</strong><p>custom.material: {product.material}</p><strong>Referenced care metaobject</strong><p>{product.care}</p></div><div className="te-preview"><h3>{product.name}</h3><p>Material: {product.material}</p><p>Care: {product.care}</p></div></div><pre>{'{{ product.metafields.custom.material.value | escape }}\n{% assign care = product.metafields.custom.care_guide.value %}\n{{ care.instructions.value | escape }}'}</pre><p>Example assumes a text material metafield and a metaobject reference with a text instructions field.</p>
 <h3>03 / Scheduled campaign</h3><label>Simulated UTC date <input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><p>Campaign window: 1 December inclusive to 9 December exclusive, 2026 (UTC).</p><div data-campaign-preview className="te-feature" aria-live="polite"><strong>{active?'Seasonal collection campaign':'Evergreen collection'}</strong><p>{active?'Campaign content selected':'Default content selected'}</p></div><pre>{'{% assign now_ts = \'now\' | date: \'%s\' | plus: 0 %}\n{% assign start_ts = section.settings.starts_at | date: \'%s\' | plus: 0 %}\n{% assign end_ts = section.settings.ends_at | date: \'%s\' | plus: 0 %}\n{% if now_ts >= start_ts and now_ts < end_ts %}\n  {% render \'campaign-banner\' %}\n{% else %}\n  {% render \'evergreen-banner\' %}\n{% endif %}'}</pre><p>Production requires validated timezone-bearing dates, blank-value handling and cache-aware testing.</p>
 <h3>04 / Theme editor lifecycle</h3><p>Shopify replaces section markup in the editor. Initialise on load, dispose on unload, and reveal selected blocks. These controls simulate events locally.</p><div className="te-tabs">{lifecycle.map(e=><button key={e} onClick={()=>simulate(e)}>{e}</button>)}</div><div className="te-feature" aria-live="polite"><strong>{mounted?'Section mounted':'Section disposed'}</strong><ol>{events.map((e,i)=><li key={i}>{e}</li>)}</ol></div><pre>{'document.addEventListener(\'shopify:section:load\', event => mount(event.target));\ndocument.addEventListener(\'shopify:section:unload\', event => dispose(event.target));'}</pre><p>Illustrative handlers: mount and dispose must be implemented with scoped, idempotent listeners and GSAP cleanup.</p>
 </section>;
}
