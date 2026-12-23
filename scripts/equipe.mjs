/**
 * Fotos da equipe, em AVIF + WebP.
 *
 * Os originais ficam em src-assets/equipe/. Os três retratos já estão soltos do
 * fundo nos arquivos "-solta.webp" (transparentes, com os olhos na mesma altura):
 * na aba Equipe as três ficam de pé no mesmo escuro da capa. Aqui eles são só
 * enquadrados, somem embaixo e saem nos tamanhos da tela.
 *
 * Para trocar o retrato de alguém: recortar a foto nova, salvar no mesmo formato
 * (1100 x 1390, olhos a 400 px do alto, corpo no centro) e rodar `npm run equipe`.
 */
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const origem = join(raiz, 'src-assets', 'equipe');
const destino = join(raiz, 'public', 'equipe');
mkdirSync(destino, { recursive: true });

const salvar = async (imagem, nome, qualidade) => {
  const a = await imagem.clone().avif({ quality: qualidade, effort: 6 }).toFile(join(destino, `${nome}.avif`));
  const w = await imagem.clone().webp({ quality: qualidade + 22, alphaQuality: 90, effort: 6 }).toFile(join(destino, `${nome}.webp`));
  console.log(`${nome}  ${a.width}x${a.height}  avif ${Math.round(a.size / 1024)} KB, webp ${Math.round(w.size / 1024)} KB`);
};

/* Retratos: 920 x 1200, do alto do cabelo à altura dos braços */
const QUADRO = { left: 90, top: 85, width: 920, height: 1200 };
const some = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${QUADRO.width}" height="${QUADRO.height}">
    <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.62" stop-color="#fff"/>
      <stop offset="0.74" stop-color="#fff" stop-opacity="0.8"/>
      <stop offset="0.88" stop-color="#fff" stop-opacity="0.28"/>
      <stop offset="0.985" stop-color="#fff" stop-opacity="0"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#s)"/>
  </svg>`
);
for (const nome of ['quesia', 'patricia', 'vanessa']) {
  const inteiro = await sharp(join(origem, `${nome}-solta.webp`))
    .extract(QUADRO)
    .composite([{ input: some, blend: 'dest-in' }])
    .png()
    .toBuffer();
  await Promise.all(
    [460, 690, 920].map((l) => salvar(sharp(inteiro).resize({ width: l }), `${nome}-${l}`, 58))
  );
}

/* As três juntas: sai só um pouco da parede vazia de cima */
const grupo = await sharp(join(origem, 'grupo.jpg'))
  .extract({ left: 0, top: 96, width: 1104, height: 1360 })
  .toBuffer();
await Promise.all(
  [640, 1104].map((l) => salvar(sharp(grupo).resize({ width: l }), `grupo-${l}`, 56))
);
