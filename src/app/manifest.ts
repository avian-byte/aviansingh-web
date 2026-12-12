import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return { name: 'Avian Singh', short_name: 'Avian Singh', description: 'Build the team. Close the deal. Show the work.', start_url: '/', display: 'standalone', background_color: '#F6F1E7', theme_color: '#0A0A0A', icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }, { src: '/apple-icon', sizes: '180x180', type: 'image/png' }] };
}
