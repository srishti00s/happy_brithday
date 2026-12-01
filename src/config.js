// Central place for routes and media.
// To swap media later, just replace/add files in src/assets (no code changes):
//   src/assets/photos/nive.(jpg|png|webp)   -> the main photograph (portrait + featured gallery frame)
//   src/assets/gallery/*                    -> every image here appears in the gallery
//   src/assets/audio/*.(mp3|wav|ogg|m4a)    -> the song for the sound toggle (first file by name)
const urls = (m) => Object.keys(m).sort().map((k) => m[k]);

const photo = import.meta.glob('./assets/photos/nive.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });
const gallery = import.meta.glob('./assets/gallery/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });
const audio = import.meta.glob('./assets/audio/*.{mp3,wav,ogg,m4a}', { eager: true, query: '?url', import: 'default' });

export const PHOTO = urls(photo)[0];
export const GALLERY = urls(gallery);
export const SONG = urls(audio)[0];

export const PAGES = [
  { path: '/', label: 'Introduction' },
  { path: '/birthday', label: 'Celebration' },
  { path: '/portrait', label: 'Portrait' },
  { path: '/letter', label: 'Letter' },
  { path: '/memories', label: 'Moments' },
  { path: '/final', label: 'Finale' },
];
