import type { Metadata } from 'next';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import ReferenceExplorer from './ReferenceExplorer';
import EngineeringLab from './EngineeringLab';
import './theme-engineering.css';
export const metadata: Metadata = {title:'Custom Shopify Theme Engineering',description:'Explore reusable Liquid sections, schema settings, nested blocks and a GSAP-powered theme editor demonstration.',alternates:{canonical:'/theme-engineering'}};
// Explicit allowlist: only original public reference files are bundled at build time.
export const dynamic = 'force-static';
export default function Page(){
 const paths=["sections/custom-hero.liquid","blocks/_hero-group.liquid","blocks/_hero-slide.liquid","templates/index.json","templates/collection.json","templates/page.campaign.json","README.md","pa-theme-changelog.md"];
 const sources=Object.fromEntries(paths.map(path=>[path,readFileSync(join(process.cwd(),'examples/shopify/modular-hero',path),'utf8')]));
 return <main><EngineeringLab/><div className="te-shell"><ReferenceExplorer sources={sources}/></div></main>;
}
