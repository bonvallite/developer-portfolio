'use client';

import { useEffect, useState } from 'react';
import { CalendarDays, Database, FileCheck2, TriangleAlert } from 'lucide-react';
import ProjectStoryCue from '../components/ProjectStoryCue';
import StoryMotion from '../components/StoryMotion';
import './extraction-coverage.css';

// Fictional fixture. GA4 returns three pages from one query; Search Console runs
// three inclusive 30-day windows, each of which can have its own row pagination.
const pages = [
  { offset: 0, rows: 100, total: 100 },
  { offset: 100, rows: 100, total: 200 },
  { offset: 200, rows: 40, total: 240 },
];
const chunks = ['1–30 April', '1–30 May', '31 May–29 June'];
const missingChunk = chunks[1];

export default function ExtractionCoverage() {
  const [missing, setMissing] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const StatusIcon = missing ? TriangleAlert : FileCheck2;

  return (
    <section className="extraction-coverage" id="extraction-coverage" aria-labelledby="extraction-coverage-title">
      <h2 id="extraction-coverage-title">From API requests to verified coverage</h2>
      <p className="extraction-coverage-intro">Compare two fictional exports and see how a missing date range changes the handover.</p>
      <label className="extraction-coverage-option">
        <input type="checkbox" checked={missing} disabled={!hydrated}
          onChange={event => setMissing(event.target.checked)} />
        Simulate a missing Search Console chunk
      </label>
      <StoryMotion surface="project" story="extraction-coverage" selection={String(missing)}
        stepDelay={0.25} replayLabel="Replay extraction coverage">
        <div className="extraction-coverage-lanes">
          <section aria-labelledby="extraction-ga4-title">
            <h3 id="extraction-ga4-title"><Database size={19} aria-hidden="true" /> GA4 row pagination</h3>
            <p>Keep the date range fixed. Advance the offset by the number of rows returned.</p>
            <ol className="extraction-coverage-steps" role="list">
              {pages.map(({ offset, rows, total }) => (
                <li className="jrv-project-story-step" key={offset}>
                  <ProjectStoryCue />
                  <strong>Offset {offset}</strong>
                  <span>{rows} rows received</span>
                  <small>{total} of 240 rows</small>
                </li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="extraction-search-console-title">
            <h3 id="extraction-search-console-title"><CalendarDays size={19} aria-hidden="true" /> Search Console date chunks</h3>
            <p>Move the date window forward 30 days. Check that every requested range returned.</p>
            <ol className="extraction-coverage-steps" role="list">
              {chunks.map(chunk => {
                const gap = missing && chunk === missingChunk;
                return (
                  <li className="jrv-project-story-step" key={chunk} data-story-emphasis={gap ? '' : undefined}>
                    <ProjectStoryCue />
                    <strong>{chunk}</strong>
                    <span className={gap ? 'extraction-coverage-gap' : undefined}>{gap ? 'Missing' : 'Received'}</span>
                    <small>{gap ? 'Retry this window' : '30 days covered'}</small>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
        <div className="extraction-coverage-manifest jrv-project-story-step" data-story-emphasis={missing ? '' : undefined}>
          <ProjectStoryCue />
          <div className="extraction-coverage-manifest-label">
            <StatusIcon size={20} aria-hidden="true" />
            <h3 aria-live="polite" aria-atomic="true">{missing ? 'Partial extraction' : 'Complete extraction'}</h3>
          </div>
          <p><strong>Handover manifest.</strong> GA4 {pages.length} of {pages.length} pages. Search Console {missing ? '2 of 3' : '3 of 3'} chunks.</p>
          <p>{missing ? `Keep the received files, list ${missingChunk} as missing and retry that window before marking coverage complete.` : 'All requested date windows and GA4 pages are accounted for in this run.'}</p>
        </div>
      </StoryMotion>
    </section>
  );
}
