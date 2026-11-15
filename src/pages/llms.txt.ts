import type { APIRoute } from 'astro';
import { site, urunler } from '../data/site';
import { rutin, sss, videolar } from '../data/icerik';

const url = (path: string) => new URL(`/${path}/`, site.url).href;

export const GET: APIRoute = () => {
  const summary = site.aciklama.split('. ')[0] + '.';
  const products = urunler.map((urun) =>
    `- [${urun.ad}](${url(urun.slug)}): ${urun.ozet}, ${urun.miktar}`
  );
  const channels = [...new Set(urunler.flatMap((urun) => urun.kanallar.map((kanal) => kanal.ad)))];
  const pages = [
    ['Kullanım rehberi', 'kullanim-rehberi', `${rutin.length} adımlı rutin: ${rutin[0].metin}`],
    ['Sık sorulan sorular', 'sss', `Konular: ${sss.map((group) => group.kategori).join(', ')}.`],
    ['Videolar', 'videolar', `Videolar: ${videolar.map((video) => video.baslik).join(', ')}.`],
    ['Nereden alınır', 'nereden-alinir', `Satış kanalları: ${channels.join(', ')}.`],
    ['Hakkımızda', 'hakkimizda', site.hakkinda[0]],
    ['İletişim', 'iletisim', `WhatsApp ${site.whatsappGorunen} ve ${site.sosyal[0].ad} üzerinden iletişim.`],
  ].map(([name, path, description]) => `- [${name}](${url(path)}): ${description}`);

  const body = [
    `# ${site.marka}`,
    '',
    `> ${summary}`,
    '',
    '## Marka',
    '',
    site.hakkinda.join(' '),
    '',
    '## Ürünler',
    '',
    ...products,
    '',
    '## Sayfalar',
    '',
    ...pages,
    '',
    '## Notlar',
    '',
    'Ürünler kozmetiktir, ilaç değildir; satış pazaryerleri ve dagcidogal.com üzerinden yapılır.',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};