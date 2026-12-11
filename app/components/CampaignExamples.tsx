'use client';

import { useEffect, useState } from 'react';

// 11 Dec 2026: local explanatory simulations, not a live storefront,
// offer engine, subscriber form, catalogue editor or original client UI.
// Native disclosure controls work without JS; the original static diagrams
// remain outside these optional demos. Hide toggle buttons until hydration.
// Release QA checks the opened state, keyboard selection and contrast.
type Phase = {date:string;title:string;detail:string};
type RolloutInput = {label:string;detail:string};

export function CampaignTemplatePreview({ phases }: { phases:readonly Phase[] }) {
  const [ready,setReady]=useState(false);
  const [phaseIndex,setPhaseIndex]=useState(0);
  const [viewport,setViewport]=useState<'desktop'|'mobile'>('desktop');
  useEffect(()=>{setReady(true)},[]);
  const phase=phases[phaseIndex];
  return (
    <details className="jrv2-campaign-disclosure jrv2-campaign-demo" data-campaign-demo="template">
      <summary>Explore the template simulation</summary>
      <p className="jrv2-campaign-demo-note">Illustrative composition and historical content states, not the merchant’s original design.</p>
      {ready && <div className="jrv2-campaign-demo-controls">
        <div role="group" aria-label="Historical campaign phase">
          {phases.map((item,index)=><button key={item.title} type="button" aria-pressed={phaseIndex===index} onClick={()=>setPhaseIndex(index)}>{item.title}</button>)}
        </div>
        <div role="group" aria-label="Illustrative viewport">
          {(['desktop','mobile'] as const).map(item=><button key={item} type="button" aria-pressed={viewport===item} onClick={()=>setViewport(item)}>{item==='desktop'?'Desktop':'Mobile'}</button>)}
        </div>
      </div>}
      <div className="jrv2-campaign-demo-device" data-viewport={viewport}>
        <div className="jrv2-campaign-demo-browser" aria-hidden="true"><span>Collection template</span><span>Illustration</span></div>
        <div className="jrv2-campaign-demo-hero">
          <div aria-live="polite">
            <span>{phase.date}</span>
            <strong data-campaign-phase-title>{phase.title}</strong>
            <p>{phase.detail}</p>
            <span className="jrv2-campaign-demo-cta">Campaign CTA (illustration)</span>
          </div>
          <svg viewBox="0 0 160 100" aria-hidden="true" focusable="false">
            <rect x="1" y="1" width="158" height="98" rx="4" className="jrv2-device-hero"/>
            <path className="jrv2-device-detail" d="M15 78L52 34 77 59 105 24 145 78Z"/>
          </svg>
        </div>
        <div className="jrv2-campaign-demo-products" aria-hidden="true"><span>Range item</span><span>Range item</span><span>Range item</span></div>
      </div>
    </details>
  );
}

export function CampaignRolloutPreview({ inputs }: { inputs:readonly RolloutInput[] }) {
  const [ready,setReady]=useState(false);
  const [index,setIndex]=useState(0);
  useEffect(()=>{setReady(true)},[]);
  const steps=[
    ...inputs,
    {label:'Scheduled activation',detail:'Coordinate prepared catalogue status and the campaign theme in the rollout.'},
    {label:'Public storefront',detail:'The selected range displays prepared promotional prices without requiring a promo code.'},
  ];
  const step=steps[index];
  return (
    <details className="jrv2-campaign-disclosure jrv2-campaign-demo" data-campaign-demo="rollout">
      <summary>Explore the rollout simulation</summary>
      <p className="jrv2-campaign-demo-note">Explanatory sequence only. Nothing is connected to Shopify or applies a discount.</p>
      {ready && <div className="jrv2-campaign-demo-controls" role="group" aria-label="Illustrative rollout stage">
        {steps.map((item,i)=><button key={item.label} type="button" aria-pressed={index===i} onClick={()=>setIndex(i)}>{item.label}</button>)}
      </div>}
      <div className="jrv2-campaign-demo-stage" aria-live="polite">
        <span>Stage {index+1} of {steps.length}</span>
        <strong data-campaign-rollout-stage>{step.label}</strong>
        <p>{step.detail}</p>
      </div>
    </details>
  );
}
