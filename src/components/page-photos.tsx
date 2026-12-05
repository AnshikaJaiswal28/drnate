import type { ReactNode } from 'react';
import aiBriefing from '@/assets/nate-ai-briefing.jpg';
import teamWorkshop from '@/assets/nate-team-workshop.jpg';
import stageReflective from '@/assets/nate-stage-reflective.jpg';
import mentoring from '@/assets/nate-mentoring.jpg';
import whiteboard from '@/assets/nate-whiteboard.jpg';
import studioRecording from '@/assets/nate-studio-recording.jpg';
import planReview from '@/assets/nate-plan-review.jpg';
import dubaiMeeting from '@/assets/nate-dubai-meeting.jpg';
import keynote from '@/assets/nate-keynote.jpg';
import advisory from '@/assets/nate-advisory.jpg';
import conference from '@/assets/nate-conference.jpg';

/** Single registry of page photos so alt text and captions stay consistent. */
export const pagePhotos = {
  aiBriefing: { src: aiBriefing, alt: 'Dr. Nate Schott briefing executives on a Human + AI workflow', caption: 'Leadership briefing' },
  teamWorkshop: { src: teamWorkshop, alt: 'Dr. Nate Schott working alongside a team at their laptops', caption: 'Working session' },
  stageReflective: { src: stageReflective, alt: 'Dr. Nate Schott speaking on stage, hand on heart', caption: 'On stage' },
  mentoring: { src: mentoring, alt: 'Dr. Nate Schott mentoring a business owner over coffee', caption: 'One-to-one' },
  whiteboard: { src: whiteboard, alt: 'Dr. Nate Schott mapping a framework on a whiteboard', caption: 'Framework mapping' },
  studioRecording: { src: studioRecording, alt: 'Dr. Nate Schott recording a masterclass lesson in the studio', caption: 'Behind the scenes' },
  planReview: { src: planReview, alt: 'Dr. Nate Schott reviewing an action plan with a founder', caption: 'Plan review' },
  dubaiMeeting: { src: dubaiMeeting, alt: 'Dr. Nate Schott meeting business leaders in Dubai', caption: 'Dubai, UAE' },
  keynote: { src: keynote, alt: 'Dr. Nate Schott delivering a keynote', caption: 'Keynote stage' },
  advisory: { src: advisory, alt: 'Dr. Nate Schott at the executive table', caption: 'Executive table' },
  conference: { src: conference, alt: 'Dr. Nate Schott addressing a conference', caption: 'Conference' },
} as const;
export type PagePhotoKey = keyof typeof pagePhotos;

export function HeroSplit({ photo, children }: { photo: PagePhotoKey; children: ReactNode }) {
  const p = pagePhotos[photo];
  return <div className="hero-split">
    <div className="min-w-0">{children}</div>
    <figure className="hero-photo">
      <img src={p.src} alt={p.alt} width={1600} height={1067} fetchPriority="high" />
      <figcaption>{p.caption}</figcaption>
    </figure>
  </div>;
}

export function PhotoStory({ photo, eyebrow, title, children, reverse }: { photo: PagePhotoKey; eyebrow: string; title: ReactNode; children: ReactNode; reverse?: boolean }) {
  const p = pagePhotos[photo];
  return <div className={`photo-story ${reverse ? 'is-reverse' : ''}`}>
    <figure className="photo-frame"><img src={p.src} alt={p.alt} width={1600} height={1067} loading="lazy" decoding="async" /></figure>
    <div className="min-w-0">
      <p className="hos-eyebrow">{eyebrow}</p>
      <h3 className="hos-title photo-story-title mt-3">{title}</h3>
      <div className="hos-body mt-4">{children}</div>
    </div>
  </div>;
}

export function PhotoStrip({ photos }: { photos: PagePhotoKey[] }) {
  return <div className="photo-strip">
    {photos.map(k => { const p = pagePhotos[k]; return <figure key={k} className="photo-tile">
      <img src={p.src} alt={p.alt} width={1600} height={1067} loading="lazy" decoding="async" />
      <figcaption>{p.caption}</figcaption>
    </figure>; })}
  </div>;
}
