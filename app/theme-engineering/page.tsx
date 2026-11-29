import type { Metadata } from 'next';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import ReferenceExplorer from './ReferenceExplorer';
import EngineeringLab from './EngineeringLab';
import './theme-engineering.css';
// Route-specific search and social metadata; preview indexing follows sitemap policy.
const description = 'Custom Shopify theme development with reusable Liquid sections, nested blocks, merchant-managed templates and interactive engineering demonstrations.';
export const metadata: Metadata = {
 title:'Custom Shopify Theme Development & Engineering',
 description,
 alternates: { canonical: '/theme-engineering' },
 robots:{index:process.env.VERCEL_ENV !== 'preview',follow:true},
 openGraph:{title:'Custom Shopify Theme Development & Engineering | JRV',description,url:'https://www.jrvallite.com/theme-engineering'}
};
// Explicit allowlist: only original public reference files are bundled at build time.
export const dynamic = 'force-static';
export default function Page(){
 const paths=["sections/custom-hero.liquid","blocks/_hero-group.liquid","blocks/_hero-slide.liquid","templates/index.json","templates/collection.json","templates/page.campaign.json","README.md","pa-theme-changelog.md"];
 const sources=Object.fromEntries(paths.map(path=>[path,readFileSync(join(process.cwd(),'examples/shopify/modular-hero',path),'utf8')]));
 // Describe the visible educational showcase, not a live Shopify app or merchant deployment.
 const schema=JSON.stringify({'@context':'https://schema.org','@type':'WebPage','@id':'https://www.jrvallite.com/theme-engineering#webpage',url:'https://www.jrvallite.com/theme-engineering',name:'Custom Shopify storefronts. Built to evolve.',description,isPartOf:{'@id':'https://www.jrvallite.com/#website'},about:{'@id':'https://www.jrvallite.com/shopify-developer#service'}}).replace(/</g,'\\u003c');
 return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:schema}}/><EngineeringLab/><div className="te-lab"><ReferenceExplorer sources={sources}/></div></main>;
}
