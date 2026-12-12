import StoryMotion from '../components/StoryMotion';
import styles from './performance-review.module.css';

// Keep the author's employment reflections beside the hiring material.
export default function PerformanceReviewFeedback() {
  return (
    <section className="container section" id="performance-review" aria-labelledby="performance-review-title">
      <h2 className="experience-title" id="performance-review-title">Performance review feedback</h2>
      <StoryMotion surface="project" story="performance-review" replayLabel="Replay performance review highlights">
        <p className="experience-intro">JR’s reflection on his performance reviews, with examples from his work.</p>
        <div className={`experience-grid ${styles.feedback}`}>
          <article className="jrv-project-story-step">
            <span className="jrv-project-story-cue" data-project-story-cue aria-hidden="true" />
            <h3>John</h3>
            <ul>
              <li>JR consistently met performance expectations and went beyond them when tackling complex technical challenges.</li>
              <li>He demonstrated strong problem-solving skills by designing API and webhook integrations that connected Shopify fulfilment, carrier systems and shipment tracking.</li>
            </ul>
          </article>
          <article className="jrv-project-story-step">
            <span className="jrv-project-story-cue" data-project-story-cue aria-hidden="true" />
            <h3>Leanne</h3>
            <ul>
              <li>JR works independently, takes ownership of his responsibilities and delivers with minimal supervision.</li>
              <li>He turns complex requirements into polished, scalable systems that adapt as business needs change.</li>
              <li>He is dependable, brings a high standard of professionalism to his work and follows through on his commitments.</li>
            </ul>
          </article>
        </div>
      </StoryMotion>
    </section>
  );
}
