import keynote from '@/assets/nate-keynote.jpg';
import podcast from '@/assets/nate-podcast.jpg';
import webinar from '@/assets/nate-webinar.jpg';
import advisory from '@/assets/nate-advisory.jpg';
import conference from '@/assets/nate-conference.jpg';
import interview from '@/assets/nate-interview.jpg';

export const editorialImages = {
  keynote: { src: keynote, label: 'On the keynote stage', position: '65% 38%' },
  podcast: { src: podcast, label: 'Inside the podcast studio', position: '50% 35%' },
  webinar: { src: webinar, label: 'Leading the webinar', position: '50% 35%' },
  advisory: { src: advisory, label: 'At the executive table', position: '50% 35%' },
  conference: { src: conference, label: 'Addressing the conference', position: '50% 35%' },
  interview: { src: interview, label: 'In conversation', position: '45% 35%' },
};

export const pageImageSlots: Record<string, Partial<Record<number, keyof typeof editorialImages>>> = {
  home: { 1: 'keynote', 2: 'advisory', 3: 'webinar', 6: 'podcast' },
  about: { 2: 'advisory' },
  keynotes: { 0: 'conference' },
  media: { 0: 'podcast' },
  frameworks: { 0: 'webinar' },
};