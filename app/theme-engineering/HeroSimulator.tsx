'use client';
import {useRef,useState} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
gsap.registerPlugin(useGSAP);
// Original educational model: local state represents saved JSON, not a Shopify runtime.
// Static group IDs must match the section's content_for calls. These are illustrative Shopify sources.
const sectionSchema={name:'Custom hero',settings:[{type:'checkbox',id:'show_campaign',label:'Show campaign',default:false}],blocks:[{type:'_hero-group'}],presets:[{name:'Custom hero'}]};
const groupSchema={name:'Hero group',blocks:[{type:'_hero-slide'}],presets:[{name:'Hero group'}]};
const sectionLiquid="{% if section.settings.show_campaign %}\n  {% content_for 'block', type: '_hero-group', id: 'campaign' %}\n{% else %}\n  {% content_for 'block', type: '_hero-group', id: 'regular' %}\n{% endif %}\n{% schema %}\n"+JSON.stringify(sectionSchema,null,2)+"\n{% endschema %}";
const groupLiquid="<div {{ block.shopify_attributes }}>\n  {% content_for 'blocks' %}\n</div>\n{% schema %}\n"+JSON.stringify(groupSchema,null,2)+"\n{% endschema %}";
const stages=['Theme editor','Saved JSON','Section Liquid','Nested slide','Storefront'];
const schema={name:'Hero slide',settings:[{type:'text',id:'heading',label:'Heading'},{type:'image_picker',id:'image',label:'Image'},{type:'video',id:'video',label:'Video'},{type:'text',id:'button_label',label:'Button label'},{type:'url',id:'button_link',label:'Button link'}],presets:[{name:'Hero slide'}]};
const liquid="{% if block.settings.video != blank %}\n  {{ block.settings.video | video_tag }}\n{% elsif block.settings.image != blank %}\n  {{ block.settings.image | image_url: width: 2000 | image_tag }}\n{% endif %}\n<h2>{{ block.settings.heading | escape }}</h2>\n{% if block.settings.button_link != blank %}\n  <a href=\"{{ block.settings.button_link }}\">{{ block.settings.button_label | escape }}</a>\n{% endif %}";
type Slide={id:string;heading:string;label:string;media:string};
type Group='regular'|'campaign';
const initialGroups:Record<Group,Slide[]>={regular:[{id:'slide_1',heading:'Discover the new collection',label:'Explore collection',media:'image'},{id:'slide_2',heading:'Made for everyday living',label:'Discover more',media:'video'}],campaign:[{id:'slide_3',heading:'Seasonal collection',label:'Shop the edit',media:'image'}]};
export default function HeroSimulator(){
 const root=useRef<HTMLDivElement>(null);
 const timeline=useRef<gsap.core.Timeline|null>(null);
 // Stable local identifiers survive reordering; fixed groups cannot be deleted.
 const [groups,setGroups]=useState(initialGroups);
 const [campaign,setCampaign]=useState(false);
 const [selected,setSelected]=useState('slide_1');
 const nextId=useRef(4);
 const key:Group=campaign?'campaign':'regular';
 const slides=groups[key];
 const current=slides.find(s=>s.id===selected)??slides[0];
 const {heading,label,media}=current;
 function update(patch:Partial<Slide>){setGroups(old=>({...old,[key]:old[key].map(s=>s.id===current.id?{...s,...patch}:s)}));}
 function move(delta:number){const index=slides.findIndex(s=>s.id===current.id);const target=index+delta;if(target<0||target>=slides.length)return;const copy=[...slides];[copy[index],copy[target]]=[copy[target],copy[index]];setGroups(old=>({...old,[key]:copy}));}
 function add(){const id='slide_'+nextId.current++;setGroups(old=>({...old,[key]:[...old[key],{id,heading:'New slide',label:'Explore',media:'image'}]}));setSelected(id);}
 function remove(){if(slides.length<=1)return;const remaining=slides.filter(s=>s.id!==current.id);setGroups(old=>({...old,[key]:remaining}));setSelected(remaining[0].id);}

 const [mobile,setMobile]=useState(false);
 const [tab,setTab]=useState('JSON');
 const [phase,setPhase]=useState(-1);
 const {contextSafe}=useGSAP(()=>()=>{timeline.current?.kill();},{scope:root});
 const replay=contextSafe(()=>{timeline.current?.kill();if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setPhase(4);setTab('Block');return;}const nodes=root.current?.querySelectorAll('[data-hero-stage]');if(!nodes)return;const tl=gsap.timeline();timeline.current=tl;tl.set(nodes,{opacity:.45});nodes.forEach((node,i)=>tl.call(()=>{setPhase(i);setTab(['Schema','JSON','Section','Block','Block'][i]);}).to(node,{opacity:1,duration:.4}));});
 const group=(id:Group)=>({type:'_hero-group',static:true,settings:{},blocks:Object.fromEntries(groups[id].map(s=>[s.id,{type:'_hero-slide',settings:{heading:s.heading,button_label:s.label,button_link:'/collections/all',image:s.media==='image'?'shopify://shop_images/example.jpg':'',video:s.media==='video'?'shopify://files/videos/example.mp4':''}}])),block_order:groups[id].map(s=>s.id)});
 const saved={sections:{hero:{type:'custom-hero',settings:{show_campaign:campaign},blocks:{regular:group('regular'),campaign:group('campaign')}}},order:['hero']};
 const sources:Record<string,string>={JSON:JSON.stringify(saved,null,2),Schema:JSON.stringify(schema,null,2),Section:sectionLiquid,Group:groupLiquid,Block:liquid+"\n{% schema %}\n"+JSON.stringify(schema,null,2)+"\n{% endschema %}"};
 return <section ref={root} id="hero-simulator"><p className="te-kicker">HERO ENGINEERING / NESTED BLOCKS</p><h2>Trace a merchant setting into the storefront</h2><p>Original simulation of a reusable hero with regular and campaign groups. Media references are fictional placeholders, not uploaded assets. Each group has independent slide settings and stable local block identifiers.</p><div className="te-grid te-flow">{stages.map((stage,i)=><article data-hero-stage key={stage} className={phase===i?'te-current':''}><strong>{stage}</strong><small>{i+1} / 5</small></article>)}</div><button className="te-action" onClick={replay}>Replay hero rendering</button><p aria-live="polite">{phase<0?'Ready to trace':stages[phase]}</p><div className="te-editor"><aside><label>Content group<select value={key} onChange={e=>{const k=e.target.value as Group;setCampaign(k==='campaign');setSelected(groups[k][0].id);}}><option value="regular">Regular</option><option value="campaign">Campaign</option></select></label><label>Selected slide<select value={current.id} onChange={e=>setSelected(e.target.value)}>{slides.map(s=><option key={s.id} value={s.id}>{s.heading} ({s.id})</option>)}</select></label><button onClick={add} disabled={slides.length>=8}>Add slide</button><button onClick={remove} disabled={slides.length<=1}>Remove slide</button><button onClick={()=>move(-1)} disabled={slides[0].id===current.id}>Move slide up</button><button onClick={()=>move(1)} disabled={slides[slides.length-1].id===current.id}>Move slide down</button><label>Hero heading<input value={heading} onChange={e=>update({heading:e.target.value})}/></label><label>CTA label<input value={label} onChange={e=>update({label:e.target.value})}/></label><label>Media<select value={media} onChange={e=>update({media:e.target.value})}><option value="image">Image</option><option value="video">Video</option></select></label><button aria-pressed={mobile} onClick={()=>setMobile(v=>!v)}>{mobile?'Desktop preview':'Mobile preview'}</button></aside><div className={'te-preview te-dark '+(mobile?'te-phone':'')}><small>{current.id} / {campaign?'Campaign':'Regular'} / {media} placeholder</small><div className="te-feature"><h3>{heading}</h3><span className="te-action">{label}</span></div></div></div><div className="te-tabs">{Object.keys(sources).map(name=><button key={name} aria-pressed={tab===name} onClick={()=>setTab(name)}>{name}</button>)}</div><p aria-live="polite">Inspecting: {tab==='JSON'?'templates/index.json':tab==='Section'?'sections/custom-hero.liquid':tab==='Group'?'blocks/_hero-group.liquid':'blocks/_hero-slide.liquid'}</p><pre tabIndex={0}><code>{sources[tab].split('\n').map((line,i)=><span key={i} style={{display:'block',background:((tab==='JSON'&&line.includes(current.id))||(tab==='Section'&&line.includes("id: '"+key+"'"))||(tab==='Group'&&line.includes('content_for'))||(tab==='Block'&&line.includes('block.settings.heading')))?'color-mix(in srgb, var(--jrv-teal) 20%, transparent)':undefined}}>{String(i+1).padStart(2,'0')}  {line}</span>)}</code></pre><p>The section example delegates rendering to nested blocks. Static group examples select regular or campaign content using a merchant toggle. Production implementation requires Shopify validation, media fallbacks and responsive assets. This React preview does not execute Liquid.</p></section>;
}
