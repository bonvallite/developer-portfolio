'use client';
import {useState} from 'react';
// Build-time source strings are passed by the server; React never executes Liquid.
export default function ReferenceExplorer({sources}:{sources:Record<string,string>}){
 const [file,setFile]=useState(Object.keys(sources)[0]);
 return <section id="reference-source" className="te-explorer"><h2>Inspect the actual Shopify reference source</h2><p>Original educational Liquid and JSON files from the repository, separate from the interactive simulations. Static Theme Check passed on the initial reference candidate; store execution is not verified.</p><div className="te-tabs" aria-label="Reference source files">{Object.keys(sources).map(path=><button key={path} aria-pressed={file===path} onClick={()=>setFile(path)}>{path}</button>)}</div><h3>{file}</h3><pre tabIndex={0} aria-label="Reference source code"><code>{sources[file]}</code></pre><p><a href="https://github.com/bonvallite/developer-portfolio/tree/main/examples/shopify/modular-hero">Browse reference repository</a></p></section>;
}
