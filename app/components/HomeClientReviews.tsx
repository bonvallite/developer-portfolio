import { Quote } from 'lucide-react';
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
        <div className="jrv2-section-head">
          <div><h2 id="jrv2-reviews-title">What clients say</h2></div>
        </div>
        <div className="jrv2-reviews-layout">
          <figure className="jrv2-reviews-feature">
            <Quote size={36} aria-hidden="true" />
            <blockquote>
              <p>“This guy is a <strong>Shopify Genius</strong> … Worth every penny.”</p>
            </blockquote>
            <figcaption><strong>Alan A</strong> <time dateTime="2018-05-23">23 May 2018</time></figcaption>
          </figure>
          <div className="jrv2-reviews-support">
            {supportingReviews.map(({ author, date, label, quote }) => (
              <figure key={author}>
                <blockquote><p>“{quote}”</p></blockquote>
                <figcaption><strong>{author}</strong> <time dateTime={date}>{label}</time></figcaption>
              </figure>
            ))}
          </div>
        </div>
        {/* These summaries paraphrase performance review notes and sit below the client quotes. */}
        <section className="jrv2-reviews-manager" aria-labelledby="jrv2-reviews-manager-title">
          <h3 id="jrv2-reviews-manager-title">Performance review feedback</h3>
          <div className="jrv2-reviews-manager-grid">
            <div>
              <h4>John</h4>
              <ul>
                <li>John is pleased with JR’s progress and believes JR is consistently meeting expectations.</li>
                <li>John plans to meet with JR to discuss key performance indicators, clarify expectations and set development goals for the six- and nine-month milestones.</li>
              </ul>
            </div>
            <div>
              <h4>Leanne</h4>
              <ul>
                <li>Leanne encouraged John to provide regular coaching and feedback over the next three months so JR can work towards his performance targets with confidence.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
