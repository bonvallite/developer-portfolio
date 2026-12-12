// A decorative signal for one labelled project stage. This marker is never
// used as evidence of an event succeeding or a simulation changing state.
export default function ProjectStoryCue() {
  return <i className="jrv-project-story-cue" data-project-story-cue aria-hidden="true"/>;
}
