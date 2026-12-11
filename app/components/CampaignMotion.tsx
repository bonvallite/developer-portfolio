'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const timing = { ease: 'power3.out', immediateRender: false };
const metricDuration = 1.8;
const metricStagger = 0.1;
const leadDuration = 2.2;
const doughnutDuration = 2.2;

type Selection = { previous: number; selected: number };

function addMetric(
  timeline: gsap.core.Timeline, number: HTMLElement, start: number, duration: number, muted: string, teal: string,
) {
  const final = number.dataset.campaignNumber!;
  const value = Number.parseFloat(final);
  const decimals = final.match(/\.(\d+)/)?.[1].length ?? 0;
  const sign = final.startsWith('+') ? '+' : '';
  const unit = final.endsWith('%') ? '%' : '';
  const counter = { value: 0 };
  timeline.call(() => { number.textContent = sign + (0).toFixed(decimals) + unit; }, [], 0);
  const endColour = getComputedStyle(number).color;
  const ember = number.parentElement?.classList.contains('is-ember');

  timeline.fromTo(counter, { value: 0 }, {
    ...timing, value, duration,
    onUpdate: () => { number.textContent = sign + counter.value.toFixed(decimals) + unit; },
  }, start);
  timeline.fromTo(number, { color: muted }, {
    ...timing, color: ember ? teal : endColour, duration: ember ? duration * 0.45 : duration,
    clearProps: ember ? undefined : 'color',
  }, start);
  if (ember) timeline.to(number, {
    ...timing, color: endColour, duration: duration * 0.55, clearProps: 'color',
  }, start + duration * 0.45);
}

function addCalendar(timeline: gsap.core.Timeline, group: HTMLElement) {
  const days = [...group.querySelectorAll<HTMLElement>('[data-campaign-calendar-day]')];
  const caption = group.querySelector<HTMLElement>('[data-campaign-calendar-caption]');
  const progress = group.querySelector<HTMLElement>('[data-campaign-calendar-progress]');
  if (!caption || !progress || !days.length) return () => {};

  const finalCaption = caption.textContent;
  const dayClock = { day: 0 };
  let active: HTMLElement | undefined;
  const showDay = () => {
    const day = days[Math.min(Math.floor(dayClock.day), days.length - 1)];
    if (day === active) return;
    active?.removeAttribute('data-calendar-active');
    day.setAttribute('data-calendar-active', '');
    caption.textContent = day.dataset.campaignCalendarDay + ' November · ' + day.dataset.stageLabel;
    active = day;
  };

  // Advance one day every 220 ms. The caption is a visual cue; the dated
  // milestone legend stays readable and never announces each clock tick.
  const duration = days.length * 0.22;
  timeline.fromTo(dayClock, { day: 0 }, {
    day: days.length, duration, ease: 'none', immediateRender: false, onUpdate: showDay,
  }, 0);
  timeline.fromTo(progress, { scaleX: 0 }, {
    scaleX: 1, duration, ease: 'none', immediateRender: false, clearProps: 'transform',
  }, 0);

  return () => {
    active?.removeAttribute('data-calendar-active');
    active = undefined;
    caption.textContent = finalCaption;
  };
}

/** Progressive, finite playback with one scoped timeline and observer per group. */
export default function CampaignMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const played = useRef(new Set<string>());

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const root = scope.current;
      if (!root) return;
      const palette = getComputedStyle(root);
      const muted = palette.getPropertyValue('--jrv-muted').trim();
      const teal = palette.getPropertyValue('--jrv-teal').trim();
      const disposers: (() => void)[] = [];
      let leadTimeline: gsap.core.Timeline | undefined;

      for (const group of root.querySelectorAll<HTMLElement>('[data-campaign-motion-group]')) {
        const key = group.dataset.campaignMotionGroup;
        const replay = group.querySelector<HTMLButtonElement>('[data-campaign-replay]');
        if (!key || !replay) continue;
        const pause = group.querySelector<HTMLButtonElement>('[data-campaign-pause]');
        const find = (part: string) => [...group.querySelectorAll<HTMLElement | SVGElement>('[data-campaign-' + part + ']')];

        const numbers = group.querySelectorAll<HTMLElement>('[data-campaign-number]');
        const price = group.querySelector<HTMLElement>('[data-campaign-price-readout]');
        let selection: Selection | undefined;
        const restoreNumbers = () => {
          for (const number of numbers) number.textContent = number.dataset.campaignNumber!;
          if (price) price.textContent = price.dataset.campaignPriceReadout!;
        };
        const timeline = gsap.timeline({
          paused: true,
          onComplete: () => {
            restoreNumbers();
            group.dataset.campaignMotionState = 'settled';
            if (pause) pause.disabled = true;
          },
        });
        if (key === 'lead') leadTimeline = timeline;
        const resetCalendar = addCalendar(timeline, group);

        // The doughnut labels follow the same angular sequence as their
        // slices. All other evidence counts use the approved metric cadence.
        const arcs = find('arc');
        if (arcs.length) timeline.set(arcs, { attr: { 'stroke-dasharray': '0 100' }, immediateRender: false }, 0);
        let arcStart = 0;
        let arcIndex = 0;
        numbers.forEach((number, index) => {
          if (number.hasAttribute('data-campaign-period-number')) {
            const arc = arcs[arcIndex++];
            const length = Number(arc.dataset.campaignArc);
            const duration = doughnutDuration * length / 100;
            timeline.to(arc, {
              ...timing, attr: { 'stroke-dasharray': length + ' 100' }, duration, ease: 'none',
            }, arcStart);
            addMetric(timeline, number, arcStart, duration, muted, teal);
            arcStart += duration;
            return;
          }
          const duration = key === 'lead' ? leadDuration : key === 'periods' ? doughnutDuration : metricDuration;
          addMetric(timeline, number, index * metricStagger, duration, muted, teal);
        });

        // Static marks are complete before playback. Apply start values
        // only when the timeline runs and grow existing geometry by transform.
        for (const [part, property, stagger, duration] of [
          ['bar', 'scaleX', metricStagger, metricDuration],
          ['column', 'scaleY', 0.025, 0.62],
          ['connector', 'scaleY', 0.15, 0.36],
          ['node', 'scale', 0.13, 0.42],
        ] as const) {
          const targets = find(part);
          if (!targets.length) continue;
          const start = part === 'node' ? 0.2 : 0;
          timeline.set(targets, { [property]: part === 'node' ? 0.75 : 0, immediateRender: false }, 0);
          timeline.to(targets, {
            ...timing, [property]: 1, duration, stagger, clearProps: 'transform',
          }, start);
          if (part === 'bar') targets.forEach((bar, index) => {
            const ember = bar.classList.contains('is-ember');
            timeline.fromTo(bar, { backgroundColor: muted }, {
              ...timing, backgroundColor: teal, duration: ember ? duration * 0.45 : duration,
              clearProps: ember ? undefined : 'backgroundColor',
            }, index * stagger);
            if (ember) timeline.to(bar, {
              ...timing, backgroundColor: getComputedStyle(bar).backgroundColor,
              duration: duration * 0.55, clearProps: 'backgroundColor',
            }, index * stagger + duration * 0.45);
          });
        }

        const signals = find('signal');
        if (signals.length) {
          const duration = 1.4 / signals.length;
          timeline.set(signals, { attr: { 'stroke-dashoffset': 100 }, immediateRender: false }, 0);
          signals.forEach((signal, index) => {
            timeline.to(signal, { attr: { 'stroke-dashoffset': 0 }, ease: 'none', duration }, index * duration);
          });
        }
        const previews = find('preview');
        if (previews.length) timeline.fromTo(previews, { opacity: 0.68, y: 4 }, {
          ...timing, opacity: 1, y: 0, duration: 0.5, clearProps: 'opacity,transform',
        }, 1.4);

        const steps = find('step');
        if (steps.length) {
          timeline.set(steps, { '--jrv-campaign-cue': 0, immediateRender: false }, 0);
          timeline.to(steps, {
            ...timing, '--jrv-campaign-cue': 1, duration: 0.42, stagger: 0.28,
            clearProps: '--jrv-campaign-cue',
          }, 0);
        }

        if (price) {
          // A fictional index illustrates storefront states only. Manual
          // selection uses the previous/next stage; replay traces the cycle.
          const stages = find('price').map(step => Number(step.dataset.campaignPrice));
          const clock = { time: 0 };
          const transition = 1.4;
          timeline.fromTo(clock, { time: 0 }, {
            ...timing, time: transition * 2, duration: transition * 2, ease: 'none',
            onUpdate: () => {
              const time = clock.time;
              const [start, end] = selection
                ? [stages[selection.previous], stages[selection.selected]]
                : time < transition ? [100, 75] : [75, 100];
              const elapsed = selection ? time : time % transition;
              const progress = Math.min(elapsed / transition, 1);
              const value = !selection && time === transition * 2 ? 100 : gsap.utils.interpolate(start, end, progress);
              price.textContent = String(Math.round(value));
            },
          }, 0);
        }

        const play = (automatic = false) => {
          observer?.disconnect();
          played.current.add(key);
          group.dataset.campaignMotionState = 'playing';
          if (pause) {
            pause.disabled = false;
            pause.textContent = 'Pause calendar';
          }
          const delay = automatic && key === 'scoreboard' && leadTimeline?.isActive()
            ? leadDuration - leadTimeline.time() : 0;
          timeline.delay(Math.max(0, delay)).restart(true);
        };
        const replayGroup = () => { selection = undefined; play(); };
        const selectStage = (event: Event) => { selection = (event as CustomEvent<Selection>).detail; play(); };
        const togglePause = () => {
          const paused = timeline.paused();
          timeline.paused(!paused);
          group.dataset.campaignMotionState = paused ? 'playing' : 'paused';
          if (pause) pause.textContent = paused ? 'Pause calendar' : 'Resume calendar';
        };
        const observer: IntersectionObserver | null = typeof IntersectionObserver === 'undefined' ? null :
          new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting) && !played.current.has(key)) play(true);
          }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

        if (!played.current.has(key)) observer?.observe(group);
        replay.hidden = false;
        replay.addEventListener('click', replayGroup);
        group.addEventListener('campaign-selection', selectStage);
        if (pause) {
          pause.hidden = false;
          pause.disabled = true;
          pause.addEventListener('click', togglePause);
        }
        disposers.push(() => {
          observer?.disconnect();
          replay.removeEventListener('click', replayGroup);
          group.removeEventListener('campaign-selection', selectStage);
          replay.hidden = true;
          if (pause) {
            pause.removeEventListener('click', togglePause);
            pause.hidden = true;
          }
          restoreNumbers();
          resetCalendar();
          delete group.dataset.campaignMotionState;
        });
      }

      // GSAP restores inline styles and SVG attributes. This cleanup owns
      // native listeners, observers and text updates.
      return () => disposers.forEach(dispose => dispose());
    }, scope.current ?? undefined);
    return () => media.revert();
  }, { scope });

  return <div ref={scope} className="jrv2-wrap jrv2-campaign-layout">{children}</div>;
}
