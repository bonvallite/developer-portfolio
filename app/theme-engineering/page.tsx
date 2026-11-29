import type { Metadata } from 'next';
import EngineeringLab from './EngineeringLab';
import './theme-engineering.css';
export const metadata: Metadata = {title:'Custom Shopify Theme Engineering',description:'Explore reusable Liquid sections, schema settings, nested blocks and a GSAP-powered theme editor demonstration.',alternates:{canonical:'/theme-engineering'}};
export default function Page(){return <main><EngineeringLab/></main>;}
