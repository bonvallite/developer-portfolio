import { Quote } from 'lucide-react';
import StoryMotion from './StoryMotion';
import './home-client-reviews.css';

// Excerpts retain the wording and attribution in the original client reviews.
const supportingReviews = [
  {
    author: 'Milinda',
    date: '2018-02-27',
    label: '27 February 2018',
    quote: 'He helped with creating my store, selecting a bespoke theme, downloading all the apps I will need to run my store.',
  },
  {
    author: 'Gary',
    date: '2017-12-01',
    label: '1 December 2017',
    quote: 'He did great in providing customer services like a pro.',
  },
  {
    author: 'Paula R',
    date: '2018-01-18',
    label: '18 January 2018',
    quote: 'Very organized, knowledgeable and efficient.',
  },
  {
    author: 'John B',
    date: '2017-08-14',
    label: '14 August 2017',
    quote: 'Fast, efficient, helpful. Best VA.',
  },
];

export default function HomeClientReviews() {
  return (
    <section className="jrv2-section jrv2-reviews" id="testimonials" aria-labelledby="jrv2-reviews-title">
      <div className="jrv2-wrap">
        <StoryMotion story="reviews" replayLabel="Replay review highlights" stepDelay={0.16}>
          <div className="jrv2-section-head">
            <div><h2 id="jrv2-reviews-title">What clients say</h2></div>
          </div>
          {/* Animate the accent rules in reading order. Quotes, dates and reviewer notes stay readable. */}
          <div className="jrv2-reviews-layout">
            <figure className="jrv2-reviews-feature">
              <span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true" />
              <Quote size={36} aria-hidden="true" />
              <blockquote>
                <p>“This guy is a <strong>Shopify Genius</strong> … Worth every penny.”</p>
              </blockquote>
              <figcaption><strong>Alan A</strong> <time dateTime="2018-05-23">23 May 2018</time></figcaption>
            </figure>
            <div className="jrv2-reviews-support">
              {supportingReviews.map(({ author, date, label, quote }) => (
                <figure key={author}>
                  <span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true" />
                  <blockquote><p>“{quote}”</p></blockquote>
                  <figcaption><strong>{author}</strong> <time dateTime={date}>{label}</time></figcaption>
                </figure>
              ))}
            </div>
          </div>
          {/* Credit the portfolio author's reflection in the UI, alongside the separate client quotes above. */}
          <section className="jrv2-reviews-manager" aria-labelledby="jrv2-reviews-manager-title">
            <span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true" />
            <h3 id="jrv2-reviews-manager-title">Performance review feedback</h3>
            <p className="jrv2-reviews-manager-intro">JR’s reflection on his performance reviews, with examples from his work.</p>
            <div className="jrv2-reviews-manager-grid">
              <div>
                <h4>John</h4>
                <ul>
                  <li>JR consistently met performance expectations and went beyond them when tackling complex technical challenges.</li>
                  <li>He demonstrated strong problem-solving skills by designing API and webhook integrations that connected Shopify fulfilment, carrier systems and shipment tracking.</li>
                </ul>
              </div>
              <div>
                <h4>Leanne</h4>
                <ul>
                  <li>JR works independently, takes ownership of his responsibilities and delivers with minimal supervision.</li>
                  <li>He turns complex requirements into polished, scalable systems that adapt as business needs change.</li>
                  <li>He is dependable, brings a high standard of professionalism to his work and follows through on his commitments.</li>
                </ul>
              </div>
            </div>
          </section>
        </StoryMotion>
      </div>
    </section>
  );
}
