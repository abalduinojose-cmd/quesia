/**
 * Rolagem do site: roda do mouse, links para seções e carrosséis.
 *
 * Com as animações do sistema desligadas, o Chrome desliga também a rolagem
 * animada da roda: cada clique salta uns 100px e tudo o que acompanha a página
 * anda aos pulos. A biblioteca que havia aqui só ligava para quem NÃO tinha
 * esse ajuste, ou seja, para quem não precisava dela.
 *
 * Continuam nativos: toque, trackpad, teclado, barra de rolagem, zoom com Ctrl,
 * rolagem lateral e qualquer caixa que role por dentro.
 */
import { abrirSeForDobra } from '@/lib/dobras';

/** Quanto a página persegue o alvo a cada quadro de 60 Hz. */
const SUAVIDADE = 0.12;
/** Passos menores que isto vêm de trackpad, que já é suave por natureza. */
const PASSO_MINIMO = 40;
const CHAVE_MODO = 'qc-rolagem';

const posicao = (y: number) => window.scrollTo({ top: y, behavior: 'instant' });
const limite = () => document.documentElement.scrollHeight - window.innerHeight;
const cabe = (y: number) => Math.max(0, Math.min(limite(), y));

/* ---------------------------------------------------------------- curvas -- */

const RAMPA = 0.22;
const AREA = RAMPA / 2 + (1 - RAMPA) / 3;
/** Parte do repouso, pega velocidade logo e assenta com cauda longa. */
const assenta = (t: number) =>
  t < RAMPA
    ? (t * t) / (2 * RAMPA) / AREA
    : (RAMPA / 2 + ((1 - RAMPA) / 3) * (1 - Math.pow((1 - t) / (1 - RAMPA), 3))) / AREA;
const acelera = (t: number) => t * t * t;
const freia = (t: number) => 1 - Math.pow(1 - t, 4);

/* ------------------------------------------------------------- percursos -- */

let parar: (() => void) | null = null;

function percorrer(
  de: number,
  ate: number,
  duracao: number,
  curva: (t: number) => number,
  escrever: (v: number) => void
): Promise<boolean> {
  return new Promise((resolver) => {
    let inicio = 0;
    let quadro = 0;
    const fim = (completo: boolean) => {
      cancelAnimationFrame(quadro);
      if (parar === interromper) parar = null;
      resolver(completo);
    };
    const interromper = () => fim(false);
    const passo = (agora: number) => {
      if (!inicio) inicio = agora;
      const t = Math.min(1, (agora - inicio) / duracao);
      escrever(de + (ate - de) * curva(t));
      if (t < 1) quadro = requestAnimationFrame(passo);
      else fim(true);
    };
    parar = interromper;
    quadro = requestAnimationFrame(passo);
  });
}

/**
 * Leva a página até `y`. Perto, desliza de uma vez. Longe, arranca, corta no
 * meio do voo e termina de chegar na mesma direção: atravessar dez telas em um
 * segundo só pintaria borrão, e num computador modesto, nem isso.
 */
export async function irPara(y: number) {
  parar?.();
  const alvo = cabe(y);
  const de = window.scrollY;
  const distancia = Math.abs(alvo - de);
  if (distancia < 2) return;

  const tela = window.innerHeight;
  if (distancia <= tela * 2.6) {
    await percorrer(de, alvo, Math.min(1050, 440 + Math.sqrt(distancia) * 11), assenta, posicao);
    return;
  }
  const sentido = alvo > de ? 1 : -1;
  const saiu = await percorrer(de, de + sentido * tela * 0.5, 220, acelera, posicao);
  if (!saiu) return;
  await percorrer(alvo - sentido * tela * 0.95, alvo, 620, freia, posicao);
}

/** Carrossel: leva até `x` com o encaixe solto, senão ele briga com cada quadro. */
export async function irParaLado(el: HTMLElement, x: number) {
  parar?.();
  const alvo = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, x));
  el.style.scrollSnapType = 'none';
  await percorrer(el.scrollLeft, alvo, 560, assenta, (v) => {
    el.scrollLeft = v;
  });
  el.style.scrollSnapType = '';
}

/**
 * Onde parar para o rótulo da seção ficar logo abaixo da barra do topo. A conta
 * mora no CSS (`scroll-margin-top`), e assim vale igual para quem chega de fora
 * com a seção no endereço, caso em que quem rola é o navegador.
 */
export function pontoDaSecao(secao: HTMLElement): number {
  if (secao.id === 'topo') return 0;
  const margem = parseFloat(getComputedStyle(secao).scrollMarginTop) || 0;
  return secao.getBoundingClientRect().top + window.scrollY - margem;
}

/* --------------------------------------------------------- roda do mouse -- */

function rolaPorDentro(alvo: EventTarget | null, sentido: number): boolean {
  let el = alvo instanceof Element ? alvo : null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el.scrollHeight > el.clientHeight + 1) {
      const oy = getComputedStyle(el).overflowY;
      if (oy === 'auto' || oy === 'scroll') {
        const resta = el.scrollHeight - el.clientHeight - el.scrollTop;
        if (sentido > 0 ? resta > 1 : el.scrollTop > 0) return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

function ligarRoda() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  /* Cada navegador decide se anima o scrollTo suave. O primeiro clique da roda
     descobre, e a resposta vale para as próximas páginas da visita. */
  let modo: 'testando' | 'navegador' | 'proprio' = 'testando';
  try {
    const guardado = sessionStorage.getItem(CHAVE_MODO);
    if (guardado === 'navegador' || guardado === 'proprio') modo = guardado;
  } catch {
    /* sem armazenamento, testa de novo */
  }

  let alvo = window.scrollY;
  let atual = window.scrollY;
  let escrito = -1;
  let quadro = 0;
  let ultimo = 0;
  let animando = false;
  let fim = 0;

  const largar = () => {
    if (quadro) cancelAnimationFrame(quadro);
    quadro = 0;
    ultimo = 0;
  };

  const perseguir = (agora: number) => {
    const dt = ultimo ? Math.min(64, agora - ultimo) : 16.67;
    ultimo = agora;
    atual += (alvo - atual) * (1 - Math.pow(1 - SUAVIDADE, dt / 16.67));
    if (Math.abs(alvo - atual) < 0.5) atual = alvo;
    posicao(atual);
    escrito = window.scrollY;
    if (atual !== alvo) quadro = requestAnimationFrame(perseguir);
    else largar();
  };

  window.addEventListener(
    'wheel',
    (e) => {
      parar?.();
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (document.body.style.overflow === 'hidden') return;
      const dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (!dy || rolaPorDentro(e.target, dy)) return;
      if (Math.abs(dy) < PASSO_MINIMO) {
        largar();
        animando = false;
        return;
      }

      e.preventDefault();
      if (!(modo === 'proprio' ? quadro : animando)) atual = alvo = window.scrollY;
      alvo = cabe(alvo + dy);

      if (modo === 'proprio') {
        if (!quadro) quadro = requestAnimationFrame(perseguir);
        return;
      }

      animando = true;
      window.clearTimeout(fim);
      fim = window.setTimeout(() => (animando = false), 700);
      window.scrollTo({ top: alvo, behavior: 'smooth' });

      if (modo === 'testando') {
        const de = atual;
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (modo !== 'testando') return;
            const saltou =
              Math.abs(window.scrollY - de) > 1 &&
              Math.abs(alvo - window.scrollY) < 1 &&
              Math.abs(alvo - de) > PASSO_MINIMO;
            modo = saltou ? 'proprio' : 'navegador';
            try {
              sessionStorage.setItem(CHAVE_MODO, modo);
            } catch {
              /* sem armazenamento, sem problema */
            }
          })
        );
      }
    },
    { passive: false }
  );

  window.addEventListener(
    'scroll',
    () => {
      if (modo === 'proprio') {
        /* Veio do teclado, da barra ou de um link: segue quem rolou */
        if (quadro && Math.abs(window.scrollY - escrito) > 2) largar();
        if (!quadro) atual = alvo = window.scrollY;
      } else if (!animando) {
        atual = alvo = window.scrollY;
      }
    },
    { passive: true }
  );

  const soltar = () => {
    animando = false;
    largar();
  };
  window.addEventListener('keydown', soltar);
  window.addEventListener('pointerdown', soltar);
}

/* ------------------------------------------------- links para as seções -- */

function ligarAncoras() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
      return;
    const link = (e.target as Element | null)?.closest?.('a[href*="#"]');
    if (!(link instanceof HTMLAnchorElement) || link.target === '_blank') return;
    if (link.pathname !== location.pathname || link.hash.length < 2) return;
    const secao = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!secao) return;

    e.preventDefault();
    abrirSeForDobra(secao);
    const y = pontoDaSecao(secao);
    /* Pelo menu do celular, a página troca atrás do painel que está fechando:
       ele mesmo é a transição. */
    if (link.closest('#painel-menu')) posicao(cabe(y));
    else void irPara(y);

    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    secao.setAttribute('tabindex', '-1');
    secao.focus({ preventScroll: true });
  });

  /* Quem toca, clica ou digita no meio do caminho manda na página */
  const desistir = () => parar?.();
  window.addEventListener('touchstart', desistir, { passive: true });
  window.addEventListener('keydown', desistir);
}

export function iniciarRolagem() {
  ligarRoda();
  ligarAncoras();
}
