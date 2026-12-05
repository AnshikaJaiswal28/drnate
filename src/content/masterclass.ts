// Masterclass curriculum. Add a `youtubeId` to a lesson once it is uploaded
// (Unlisted on YouTube works), or a `vimeo` link (e.g. 'https://vimeo.com/123456789/abcdef'); lessons without one show a "coming soon" state.
export type Lesson = { id: string; title: string; summary: string; youtubeId?: string; vimeo?: string; vertical?: boolean };
export type Track = { id: string; label: string; lessons: Lesson[] };

export const masterclassTracks: Track[] = [
  {
    id: 'preview',
    label: 'Start Here',
    lessons: [{ id: 'short-1', title: 'A Message From Dr. Nate', summary: 'A short welcome before you dive into the series.', youtubeId: 'D8-T45uyju4', vertical: true }],
  },
  {
    id: 'intros',
    label: 'Intro Series',
    lessons: Array.from({ length: 7 }, (_, i) => ({ id: `intro-${i + 1}`, title: `Intro ${i + 1}`, summary: 'Short primer setting up the core training modules.' })),
  },
  {
    id: 'modules',
    label: 'Core Training Modules',
    lessons: Array.from({ length: 8 }, (_, i) => ({ id: `module-${i + 1}`, title: `Module ${i + 1}`, summary: 'Full-length training on mindset, AI and business building.' })),
  },
  {
    id: 'master',
    label: 'Master Presentation',
    lessons: [{ id: 'long-plg', title: 'The Full Presentation', summary: 'The complete long-form presentation from Dr. Nate.' }],
  },
];
