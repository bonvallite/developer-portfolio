'use client';
import {useRef,useState} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
gsap.registerPlugin(useGSAP);
// Original educational model: local state represents saved JSON, not a Shopify runtime.
const stages=['Theme editor','Saved JSON','Section Liquid','Nested slide','Storefront'];
const schema={name:'Hero slide',settings:[{type:'text',id:'heading',label:'Heading'},{type:'image_picker',id:'image',label:'Image'},{type:'video',id:'video',label:'Video'},{type:'text',id:'button_label',label:'Button label'},{type:'url',id:'button_link',label:'Button link'}],presets:[{name:'Hero slide'}]};
const liquid="{% if block.settings.video != blank %}\n  {{ block.settings.video | video_tag }}\n{% elsif block.settings.image != blank %}\n  {{ block.settings.image | image_url: width: 2000 | image_tag }}\n{% endif %}\n<h2>{{ block.settings.heading | escape }}</h2>\n{% if block.settings.button_link != blank %}\n  <a href=\"{{ block.settings.button_link }}\">{{ block.settings.button_label | escape }}</a>\n{% endif %}";
export default function HeroSimulator(){
 const root=useRef<HTMLDivElement>(null);
 const timeline=useRef<gsap.core.Timeline|null>(null);
 const [heading,setHeading]=useState('Discover the new collection');
 const [label,setLabel]=useState('Explore collection');
 const [media,setMedia]=useState('image');
 const [campaign,setCampaign]=useState(false);
 const [mobile,setMobile]=useState(false);
 const [tab,setTab]=useState('JSON');
 const [phase,setPhase]=useState(-1);
 const {contextSafe}=useGSAP(()=>()=>{timeline.current?.kill();},{scope:root});
 const replay=contextSafe(()=>{timeline.current?.kill();if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setPhase(4);return;}const nodes=root.current?.querySelectorAll('[data-hero-stage]');if(!nodes)return;const tl=gsap.timeline();timeline.current=tl;tl.set(nodes,{opacity:.45});nodes.forEach((node,i)=>tl.call(()=>setPhase(i)).to(node,{opacity:1,duration:.4}));});
 const slide={type:'_hero-slide',settings:{heading,button_label:label,button_link:'/collections/all',image:media==='image'?'shopify://shop_images/example.jpg':'',video:media==='video'?'shopify://files/videos/example.mp4':''}};
 const group=(id:string)=>({type:'_hero-group',blocks:{[id]:slide},block_order:[id]});
 const saved={sections:{hero:{type:'custom-hero',settings:{show_campaign:campaign},blocks:{regular:group('regular_slide'),campaign:group('campaign_slide')},block_order:['regular','campaign']}},order:['hero']};
 const sources:Record<string,string>={JSON:JSON.stringify(saved,null,2),Schema:JSON.stringify(schema,null,2),Section:"{% content_for 'blocks' %}",Block:liquid};
 return <section ref={root} id="hero-simulator"><p className="te-kicker">HERO ENGINEERING / NESTED BLOCKS</p><h2>Trace a merchant setting into the storefront</h2><p>Original simulation of a reusable hero with regular and campaign groups. Media references are fictional placeholders, not uploaded assets. Both groups share the sample slide settings in this demonstration.</p><div className="te-grid te-flow">{stages.map((stage,i)=><article data-hero-stage key={stage} className={phase===i?'te-current':''}><strong>{stage}</strong><small>{i+1} / 5</small></article>)}</div><button className="te-action" onClick={replay}>Replay hero rendering</button><p aria-live="polite">{phase<0?'Ready to trace':stages[phase]}</p><div className="te-editor"><aside><label>Hero heading<input value={heading} onChange={e=>setHeading(e.target.value)}/></label><label>CTA label<input value={label} onChange={e=>setLabel(e.target.value)}/></label><label>Media<select value={media} onChange={e=>setMedia(e.target.value)}><option value="image">Image</option><option value="video">Video</option></select></label><label><input type="checkbox" checked={campaign} onChange={e=>setCampaign(e.target.checked)}/> Campaign group</label><button aria-pressed={mobile} onClick={()=>setMobile(v=>!v)}>{mobile?'Desktop preview':'Mobile preview'}</button></aside><div className={'te-preview te-dark '+(mobile?'te-phone':'')}><small>{campaign?'Campaign':'Regular'} / {media} placeholder</small><div className="te-feature"><h3>{heading}</h3><span className="te-action">{label}</span></div></div></div><div className="te-tabs">{Object.keys(sources).map(name=><button key={name} aria-pressed={tab===name} onClick={()=>setTab(name)}>{name}</button>)}</div><pre tabIndex={0}>{sources[tab]}</pre><p>The section example delegates rendering to nested blocks. Production implementation also requires group schemas, campaign selection logic, media fallbacks and responsive assets. This React preview does not execute Liquid.</p></section>;
}
