import c0 from '@/assets/instagram/DKxtVaNhM_7.jpg.asset.json';
import c1 from '@/assets/instagram/DbT0t6KhPsu.jpg.asset.json';
import c2 from '@/assets/instagram/DbKZcTItPc_.jpg.asset.json';
import c3 from '@/assets/instagram/DbMKPi3Bai1.jpg.asset.json';
import c4 from '@/assets/instagram/DbHVm7wPn5r.jpg.asset.json';
import c5 from '@/assets/instagram/DbEwwwetk4m.jpg.asset.json';
// Video gallery catalog. To add a Vimeo video, paste its numeric id (from
// vimeo.com/123456789) into a new entry with source: 'vimeo'.
export type VideoSource = 'instagram' | 'vimeo' | 'youtube';
export type Video = { id: string; source: VideoSource; cover?: string; title: string; hook: string; date: string; category: string; vertical?: boolean };

export const instagramProfile = 'https://www.instagram.com/drnateschott/';
export const instagramHandle = '@drnateschott';

export const videos: Video[] = [
  { id: 'DKxtVaNhM_7', source: 'instagram', cover: c0.url, vertical: true, category: 'Instagram Reels', date: 'Jun 11, 2025', title: "You Can't Fake Your Way Through Prison", hook: 'When everything is stripped away, the only thing left is your word and the honesty to face who you are.' },
  { id: 'DbT0t6KhPsu', source: 'instagram', cover: c1.url, vertical: true, category: 'Instagram Reels', date: 'Jul 27, 2026', title: 'Denial Is Refusing to Face What Is True', hook: 'Growth begins the moment we stop looking for people to tell us what we want to hear and start listening to what we need to hear.' },
  { id: 'DbKZcTItPc_', source: 'instagram', cover: c2.url, vertical: true, category: 'Instagram Reels', date: 'Jul 23, 2026', title: 'Viktor Frankl and the Freedom to Respond', hook: 'Our greatest freedom is not in our circumstances. It is in our response to them.' },
  { id: 'DbMKPi3Bai1', source: 'instagram', cover: c3.url, vertical: true, category: 'Instagram Reels', date: 'Jul 24, 2026', title: 'The Loneliness of a Connected Generation', hook: 'We are more connected than ever, yet many people have never felt more alone.' },
  { id: 'DbHVm7wPn5r', source: 'instagram', cover: c4.url, vertical: true, category: 'Instagram Reels', date: 'Jul 22, 2026', title: 'From What You Feel', hook: 'A short reflection from Dr. Nate on facing what we feel.' },
  { id: 'DbEwwwetk4m', source: 'instagram', cover: c5.url, vertical: true, category: 'Instagram Reels', date: 'Jul 21, 2026', title: 'The Prison of Their Mind', hook: 'A short reflection from Dr. Nate on the walls we build inside.' },
  { id: 'D8-T45uyju4', source: 'youtube', vertical: true, category: 'YouTube', date: '', title: 'A Message From Dr. Nate', hook: 'A short welcome from Dr. Nate on YouTube.' },
];

export function embedUrl(v: Video) {
  if (v.source === 'instagram') return `https://www.instagram.com/reel/${v.id}/embed`;
  if (v.source === 'vimeo') return `https://player.vimeo.com/video/${v.id}?autoplay=1&color=C19752&title=0&byline=0`;
  return `https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`;
}
export function watchUrl(v: Video) {
  if (v.source === 'instagram') return `https://www.instagram.com/reel/${v.id}/`;
  if (v.source === 'vimeo') return `https://vimeo.com/${v.id}`;
  return `https://www.youtube.com/shorts/${v.id}`;
}

// Accepts a Vimeo URL (vimeo.com/123 or vimeo.com/123/abcHash) or "123" / "123:hash".
export function vimeoEmbed(ref: string) {
  const m = ref.match(/(\d{5,})(?:[/:?]h?=?([0-9a-f]{6,}))?/i);
  if (!m) return null;
  return `https://player.vimeo.com/video/${m[1]}?${m[2] ? `h=${m[2]}&` : ''}autoplay=1&color=C19752&title=0&byline=0`;
}
