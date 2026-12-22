/**
 * Conteúdo que abre e fecha: as dobras do celular, as perguntas frequentes e o
 * submenu de áreas no menu do celular.
 *
 * O texto está sempre no HTML. Sem JavaScript tudo aparece aberto; a dobra só
 * existe para encurtar o caminho no celular.
 */

const ENTRA = 'cubic-bezier(0.16, 1, 0.3, 1)';
const SAI = 'cubic-bezier(0.4, 0, 0.2, 1)';

function alternar(dobra: Element, abrir = !dobra.classList.contains('aberta')) {
  dobra.classList.toggle('aberta', abrir);
  const botao = dobra.querySelector('.dobra-botao');
  botao?.setAttribute('aria-expanded', String(abrir));
  const rotulo = botao?.querySelector('[data-rotulo-aberto]');
  if (rotulo instanceof HTMLElement) {
    rotulo.dataset.rotuloFechado ??= rotulo.textContent ?? '';
    rotulo.textContent = abrir
      ? (rotulo.dataset.rotuloAberto ?? '')
      : rotulo.dataset.rotuloFechado;
  }
}

/** Quem chega por um link que aponta para uma dobra já a encontra aberta. */
export function abrirSeForDobra(alvo: Element | null) {
  if (alvo?.matches('.dobra')) alternar(alvo, true);
}

function ligarDobras() {
  document.addEventListener('click', (e) => {
    const dobra = (e.target as Element | null)?.closest?.('.dobra-botao')?.closest('.dobra');
    if (dobra) alternar(dobra);
  });
  if (location.hash.length > 1) {
    abrirSeForDobra(document.getElementById(decodeURIComponent(location.hash.slice(1))));
  }
}

/* <details> de verdade, para funcionar sem script e na busca do navegador. O
   script só dá altura animada à abertura, que sozinha é um salto. */
function ligarAcordeoes() {
  const animacoes = new WeakMap<HTMLDetailsElement, Animation>();

  const mover = (d: HTMLDetailsElement, abrir: boolean) => {
    const corpo = d.querySelector<HTMLElement>('.suave-corpo');
    if (!corpo) return;
    const de = d.open ? corpo.getBoundingClientRect().height : 0;
    animacoes.get(d)?.cancel();
    if (abrir) d.open = true;
    d.classList.toggle('fechando', !abrir);
    const ate = abrir ? corpo.scrollHeight : 0;
    const anima = corpo.animate(
      { height: [`${de}px`, `${ate}px`], opacity: abrir ? [0.2, 1] : [1, 0] },
      { duration: abrir ? 400 : 280, easing: abrir ? ENTRA : SAI }
    );
    animacoes.set(d, anima);
    anima.onfinish = () => {
      if (!abrir) d.open = false;
      d.classList.remove('fechando');
      animacoes.delete(d);
    };
  };

  /* Cada uma abre e fecha por conta própria. Fechar as outras junto empurraria
     para fora da tela justo a pergunta que a pessoa acabou de tocar. */
  document.querySelectorAll<HTMLDetailsElement>('details.suave').forEach((d) => {
    d.querySelector('summary')?.addEventListener('click', (e) => {
      e.preventDefault();
      mover(d, !d.open || d.classList.contains('fechando'));
    });
  });
}

export function iniciarDobras() {
  ligarDobras();
  ligarAcordeoes();
}
