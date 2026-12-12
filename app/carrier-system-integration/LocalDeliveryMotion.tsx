'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Play, Pause, RotateCcw } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

// Fictional walkthrough only. React owns the selected path and bounded step;
// GSAP draws attention to that stage, never advances operational state.
// Server-rendered diagram children remain readable even without JavaScript.
// Keep action labels short at 320px; the named walkthrough group supplies context.
type Step = readonly [target: string, label: string];
type Scenario = { name: string; steps: readonly Step[] };
const checkout: Step = ['checkout', 'Standard shipping preserves normal editing rules.'];
const routeGate: Step = ['route-gate', 'Validate the current delivery destination.'];
const shared: Step = ['shared-order', 'Illustrated order data is available for customer updates.'];
const staff: Step = ['milestone-0', 'Staff confirm a genuine physical milestone.'];
const request: Step = ['milestone-1', 'Staff explicitly request the corresponding Shopify Flow.'];
const validate: Step = ['milestone-2', 'Revalidate order eligibility and existing event history.'];
const process: Step = ['milestone-3', 'Process the accepted job; queue acceptance is not a completed write.'];
const confirm: Step = ['milestone-4', 'Confirm the stored result before clearing the request.'];
const routing: readonly Scenario[] = [
  { name: 'Local delivery', steps: [checkout, routeGate,
    ['local-0', 'Exclude the eligible local order from carrier routing.'],
    ['local-1', 'Defer classification independently of gift processing.'],
    ['local-2', 'Refresh the order and store classification and ETA.'],
    ['local-3', 'Keep genuine delivery milestones under staff control.'], shared] },
  { name: 'Carrier shipping', steps: [checkout, routeGate,
    ['carrier-0', 'Retain the existing shipping route.'],
    ['carrier-1', 'Submit the eligible fulfilment to the carrier system.'],
    ['carrier-2', 'Receive and map carrier events.'],
    ['carrier-3', 'Update Shopify-facing status and estimates.'], shared] },
  { name: 'Address cannot be verified', steps: [checkout, routeGate,
    ['route-review', 'Stop for review. Neither delivery path is claimed.']] },
];
const milestones: readonly Scenario[] = [
  { name: 'Dispatch request', steps: [staff, request, validate, process, confirm,
    ['state-out', 'Illustrated out-for-delivery event. Physical delivery and email receipt are not established.']] },
  { name: 'Confirmed delivery request', steps: [staff, request, validate, process, confirm,
    ['state-delivered', 'Illustrated delivered event after confirmed delivery. Email receipt is a separate check.']] },
  { name: 'Conflicting or invalid request', steps: [staff, request, validate,
    ['recovery', 'Stop for reconciliation. No new delivery event is represented.']] },
  { name: 'Exhausted queue retries', steps: [staff, request, validate, process,
    ['recovery', 'Inspect the dead-letter queue. No successful write is represented.']] },
];

export default function LocalDeliveryMotion({ mode, children }: { mode: 'routing' | 'milestones'; children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const scenarios = mode === 'routing' ? routing : milestones;
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const steps = scenarios[scenario].steps;
  const last = steps.length - 1;
  const [target, label] = steps[step];

  // Keep a static manual alternative, including when the OS preference changes
  // mid-playback. Never start again automatically after a preference change.
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReduced(preference.matches);
      if (preference.matches) setPlaying(false);
    };
    sync();
    setReady(true);
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setPlaying(false);
        return;
      }
      setStep(index => Math.min(index + 1, last));
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [playing, reduced, step, last]);

  // Imperative decoration is confined to this wrapper's server-rendered nodes.
  // The active marker survives reduced motion; transforms never hide text,
  // move controls, intercept scrolling or affect the underlying selected step.
  useGSAP(() => {
    if (!started || !scope.current) return;
    const node = scope.current.querySelector<HTMLElement>('[data-local-stage="' + target + '"]');
    if (!node) return;
    node.dataset.localActive = 'true';
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const marker = node.querySelector<HTMLElement>('[data-local-marker]') ?? node;
      const signal = scope.current?.querySelector<HTMLElement>('.cc-local-trace-signal');
      const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });
      timeline.fromTo(marker, { scale: 0.96 }, { scale: 1, duration: 0.32, clearProps: 'transform' });
      if (signal) timeline.fromTo(signal, { scale: 0.75 }, { scale: 1, duration: 0.32, clearProps: 'transform' }, 0);
    });
    return () => {
      media.revert();
      delete node.dataset.localActive;
    };
  }, { scope, dependencies: [scenario, step, started, target], revertOnUpdate: true });

  function selectStep(index: number) {
    setPlaying(false);
    setStarted(true);
    setStep(Math.max(0, Math.min(index, last)));
  }

  return (
    <div ref={scope} className="cc-local-trace" data-trace-mode={mode}>
      <div className="cc-local-trace-controls" role="group" aria-label={mode === 'routing' ? 'Routing walkthrough' : 'Milestone walkthrough'}>
        <label className="cc-local-trace-select">
          <span>{mode === 'routing' ? 'Explore a delivery path' : 'Explore a staff request'}</span>
          <select value={scenario} disabled={!ready} onChange={event => {
            setPlaying(false); setStarted(true); setScenario(Number(event.target.value)); setStep(0);
          }}>
            {scenarios.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
          </select>
        </label>
        <p className="cc-local-trace-status" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <span className="cc-local-trace-signal" aria-hidden="true"/>
          <span><strong>Illustrative step {step + 1} of {steps.length}</strong> {label}</span>
        </p>
        <div className="cc-local-trace-actions">
          <button type="button" disabled={!ready || reduced} aria-pressed={playing} onClick={() => {
            if (!ready || reduced) return;
            if (playing) { setPlaying(false); return; }
            if (step === last) setStep(0);
            setStarted(true); setPlaying(true);
          }}>{playing ? <Pause size={16} aria-hidden="true"/> : <Play size={16} aria-hidden="true"/>}{playing ? 'Pause' : 'Play'}</button>
          <button type="button" disabled={!ready || step === 0} onClick={() => selectStep(step - 1)}><ArrowLeft size={16} aria-hidden="true"/>Previous</button>
          <button type="button" disabled={!ready || step === last} onClick={() => selectStep(step + 1)}>Next<ArrowRight size={16} aria-hidden="true"/></button>
          <button type="button" disabled={!ready} onClick={() => {setPlaying(false);setStarted(false);setStep(0);}}><RotateCcw size={16} aria-hidden="true"/>Reset</button>
        </div>
        <p className="cc-local-trace-caption">{ready && reduced ? 'Reduced motion: use Previous and Next to inspect each step without animation. ' : ''}Optional walkthrough; the full diagram remains visible. No live order or request is used.</p>
      </div>
      {children}
    </div>
  );
}
