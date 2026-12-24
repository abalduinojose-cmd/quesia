/**
 * Conta da aposentadoria pelo INSS (Regime Geral), regra por regra.
 *
 * Fonte: Emenda Constitucional 103/2019, artigos 3º, 15 a 20 e 26. O cronograma
 * de 2026 a 2033 foi conferido com a tabela publicada pelo INSS em 26/11/2026:
 * https://www.gov.br/inss/pt-br/noticias/inss-2027-conheca-as-novas-regras-para-se-aposentar
 *
 * Fica de fora, de propósito, tudo que muda a conta: professor, atividade
 * especial, pessoa com deficiência, trabalhador rural e servidor público.
 *
 * Só contas aqui: nada de tela. Rode `npm run teste:inss` depois de mexer.
 */

export type Sexo = 'mulher' | 'homem';

/** Dia inteiro desde 1970. Sem hora e sem fuso, que só dariam erro de um dia. */
export type Dia = number;

const DIA_MS = 86_400_000;

export const dia = (ano: number, mes: number, d: number): Dia =>
  Math.round(Date.UTC(ano, mes - 1, d) / DIA_MS);

export function partes(x: Dia) {
  const t = new Date(x * DIA_MS);
  return { ano: t.getUTCFullYear(), mes: t.getUTCMonth() + 1, dia: t.getUTCDate() };
}

export function diaDeHoje(agora = new Date()): Dia {
  return dia(agora.getFullYear(), agora.getMonth() + 1, agora.getDate());
}

/** Mesmo dia, n meses depois. 31 de janeiro mais um mês cai no fim de fevereiro. */
export function somaMeses(x: Dia, n: number): Dia {
  const p = partes(x);
  const total = p.ano * 12 + (p.mes - 1) + n;
  const ano = Math.floor(total / 12);
  const mes = total - ano * 12 + 1;
  const ultimo = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
  return dia(ano, mes, Math.min(p.dia, ultimo));
}

/** Meses de `a` até `b`, com a fração do mês em dias, como o INSS conta. */
export function mesesEntre(a: Dia, b: Dia): number {
  if (b <= a) return 0;
  const A = partes(a);
  const B = partes(b);
  let m = (B.ano - A.ano) * 12 + (B.mes - A.mes);
  let marco = somaMeses(a, m);
  if (marco > b) {
    m -= 1;
    marco = somaMeses(a, m);
  }
  return m + (b - marco) / (somaMeses(a, m + 1) - marco);
}

/* ---------------------------------------------------------------- regras -- */

/** Dia em que a Reforma da Previdência entrou em vigor. */
export const REFORMA: Dia = dia(2019, 11, 13);

type PorSexo<T> = Record<Sexo, T>;

/** Contribuição mínima das regras por tempo, em anos. */
export const TEMPO_MINIMO: PorSexo<number> = { mulher: 30, homem: 35 };
/** Pedágio de 50%: só para quem já passava disto em 13/11/2019, em anos. */
export const PORTA_PEDAGIO_50: PorSexo<number> = { mulher: 28, homem: 33 };
export const IDADE_PEDAGIO_100: PorSexo<number> = { mulher: 57, homem: 60 };
/** Regra geral, para quem começou depois da reforma. */
export const GERAL: PorSexo<{ idade: number; tempo: number }> = {
  mulher: { idade: 62, tempo: 15 },
  homem: { idade: 65, tempo: 20 },
};
/** Exigido antes da reforma, para o direito adquirido. */
const ANTIGA_IDADE: PorSexo<number> = { mulher: 60, homem: 65 };
const CARENCIA_ANOS = 15;

const sobe = (de: number, ate: number, passo: number, ano: number) =>
  Math.min(ate, de + passo * Math.max(0, ano - 2019));

/** O que sobe a cada 1º de janeiro. Pontos em anos, idades em meses. */
export function cronograma(ano: number) {
  return {
    pontos: { mulher: sobe(86, 100, 1, ano), homem: sobe(96, 105, 1, ano) },
    progressiva: {
      mulher: sobe(56 * 12, 62 * 12, 6, ano),
      homem: sobe(61 * 12, 65 * 12, 6, ano),
    },
    porIdade: { mulher: sobe(60 * 12, 62 * 12, 6, ano), homem: 65 * 12 },
  };
}

export type IdRegra =
  | 'adquirido'
  | 'pontos'
  | 'progressiva'
  | 'pedagio50'
  | 'pedagio100'
  | 'idade'
  | 'geral';

/** Tudo em meses. */
export interface Exigencia {
  contribuicao: number;
  idade?: number;
  pontos?: number;
}

export interface Caso {
  sexo: Sexo;
  nascimento: Dia;
  /** Já contribuía até 13/11/2019 */
  antesDaReforma: boolean;
  /** Tempo de contribuição até hoje, em meses */
  tempo: number;
  /** Quanto desse tempo veio depois de 13/11/2019, em meses */
  depois: number;
  /** Segue contribuindo todos os meses daqui para a frente */
  continua: boolean;
  hoje: Dia;
}

export interface Regra {
  id: IdRegra;
  /** Primeiro dia em que tudo se cumpre. Nulo: não se cumpre com estes dados. */
  data: Dia | null;
  cumprida: boolean;
  /** Idade e contribuição no dia da regra (hoje, se já cumprida), em meses */
  idade: number;
  tempo: number;
  exige: Exigencia;
  /** Fração da média dos salários. Nulo quando a lei manda usar outra fórmula. */
  percentual: number | null;
}

export interface Resultado {
  /** Em ordem: já cumpridas, depois por data, e no fim as que não se cumprem */
  regras: Regra[];
  /** A primeira data possível, ou nulo */
  primeira: Regra | null;
  idadeHoje: number;
}

/** Folga para arredondamento de fração: bem menos que um dia. */
const FOLGA = 1e-6;
const ANOS_A_FRENTE = 70;

/** 60% da média, mais 2% por ano completo acima de 15 (mulher) ou 20 (homem). */
export function percentualDaMedia(sexo: Sexo, tempo: number): number {
  const anos = Math.floor((tempo + FOLGA) / 12);
  return (60 + 2 * Math.max(0, anos - (sexo === 'mulher' ? 15 : 20))) / 100;
}

/**
 * Só a idade, para quem ainda não sabe o tempo de contribuição: o dia em que ela se
 * completa e quantos anos de contribuição a lei pede junto. As idades menores da
 * transição, de 2020 a 2022, já ficaram para trás.
 */
export function soPelaIdade(sexo: Sexo, nascimento: Dia, antesDaReforma: boolean) {
  const g = GERAL[sexo];
  return {
    data: somaMeses(nascimento, g.idade * 12),
    anosMinimos: antesDaReforma ? CARENCIA_ANOS : g.tempo,
  };
}

export function calcular(caso: Caso): Resultado {
  const { sexo, nascimento, hoje } = caso;
  const tempoNaReforma = caso.antesDaReforma ? Math.max(0, caso.tempo - caso.depois) : 0;

  const idadeEm = (d: Dia) => mesesEntre(nascimento, d);

  /* Para trás a história não é toda conhecida, então vale o mínimo garantido:
     entre um dia e hoje ninguém contribui mais do que o tempo que passou. */
  const tempoEm = (d: Dia) =>
    d >= hoje
      ? caso.tempo + (caso.continua ? mesesEntre(hoje, d) : 0)
      : Math.max(tempoNaReforma, caso.tempo - mesesEntre(d, hoje));

  const cumpre = (d: Dia, e: Exigencia) => {
    const tempo = tempoEm(d);
    if (tempo + FOLGA < e.contribuicao) return false;
    const idade = idadeEm(d);
    if (e.idade !== undefined && idade + FOLGA < e.idade) return false;
    return e.pontos === undefined || idade + tempo + FOLGA >= e.pontos;
  };

  /* A exigência muda só na virada do ano, e dentro do ano idade e tempo só
     crescem: basta achar o primeiro ano que serve e procurar o dia nele. Quem
     cumpre em dezembro e não em janeiro mantém o direito (artigo 3º). */
  const primeiroDia = (exige: (ano: number) => Exigencia): Dia | null => {
    const ultimo = partes(hoje).ano + ANOS_A_FRENTE;
    for (let ano = 2019; ano <= ultimo; ano++) {
      const e = exige(ano);
      let b = dia(ano, 12, 31);
      if (!cumpre(b, e)) continue;
      let a = Math.max(REFORMA, dia(ano, 1, 1));
      while (a < b) {
        const meio = Math.floor((a + b) / 2);
        if (cumpre(meio, e)) b = meio;
        else a = meio + 1;
      }
      return a;
    }
    return null;
  };

  const montar = (
    id: IdRegra,
    exige: (ano: number) => Exigencia,
    percentual: (tempo: number) => number | null
  ): Regra => {
    const data = primeiroDia(exige);
    const cumprida = data !== null && data <= hoje;
    const quando = data === null ? hoje : Math.max(data, hoje);
    const tempo = tempoEm(quando);
    return {
      id,
      data,
      cumprida,
      idade: idadeEm(quando),
      tempo,
      exige: exige(partes(data ?? dia(2033, 1, 1)).ano),
      percentual: percentual(tempo),
    };
  };

  const pelaMedia = (tempo: number) => percentualDaMedia(sexo, tempo);
  const regras: Regra[] = [];

  if (!caso.antesDaReforma) {
    const g = GERAL[sexo];
    regras.push(
      montar('geral', () => ({ idade: g.idade * 12, contribuicao: g.tempo * 12 }), pelaMedia)
    );
  } else {
    const minimo = TEMPO_MINIMO[sexo] * 12;
    const faltava = Math.max(0, minimo - tempoNaReforma);

    const porTempo = tempoNaReforma + FOLGA >= minimo;
    const porIdade =
      idadeEm(REFORMA) + FOLGA >= ANTIGA_IDADE[sexo] * 12 &&
      tempoNaReforma + FOLGA >= CARENCIA_ANOS * 12;
    if (porTempo || porIdade) {
      regras.push({
        id: 'adquirido',
        data: REFORMA,
        cumprida: true,
        idade: idadeEm(hoje),
        tempo: tempoEm(hoje),
        exige: porTempo
          ? { contribuicao: minimo }
          : { contribuicao: CARENCIA_ANOS * 12, idade: ANTIGA_IDADE[sexo] * 12 },
        /* Vale a fórmula de antes da reforma, que depende do histórico inteiro */
        percentual: null,
      });
    }

    regras.push(
      montar(
        'pontos',
        (ano) => ({ contribuicao: minimo, pontos: cronograma(ano).pontos[sexo] * 12 }),
        pelaMedia
      ),
      montar(
        'progressiva',
        (ano) => ({ contribuicao: minimo, idade: cronograma(ano).progressiva[sexo] }),
        pelaMedia
      )
    );

    if (faltava > 0 && tempoNaReforma > PORTA_PEDAGIO_50[sexo] * 12 + FOLGA) {
      /* O valor passa pelo fator previdenciário, que não cabe numa simulação */
      regras.push(montar('pedagio50', () => ({ contribuicao: minimo + faltava * 0.5 }), () => null));
    }

    regras.push(
      montar(
        'pedagio100',
        () => ({ contribuicao: minimo + faltava, idade: IDADE_PEDAGIO_100[sexo] * 12 }),
        () => 1
      ),
      montar(
        'idade',
        (ano) => ({ contribuicao: CARENCIA_ANOS * 12, idade: cronograma(ano).porIdade[sexo] }),
        pelaMedia
      )
    );
  }

  /* As já cumpridas empatam em "hoje"; entre elas, a de maior percentual na frente */
  const peso = (r: Regra) => (r.data === null ? Infinity : r.cumprida ? 0 : r.data);
  regras.sort((a, b) => peso(a) - peso(b) || (b.percentual ?? 0) - (a.percentual ?? 0));

  return {
    regras,
    primeira: regras[0]?.data != null ? regras[0] : null,
    idadeHoje: idadeEm(hoje),
  };
}

/* ----------------------------------------------------------------- texto -- */

export const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
] as const;

/** "4 anos e 3 meses", "1 ano", "7 meses". Menos de um mês vira "menos de 1 mês". */
export function emAnosEMeses(meses: number): string {
  const total = Math.floor(meses + FOLGA);
  const anos = Math.floor(total / 12);
  const resto = total % 12;
  const a = anos ? `${anos} ${anos === 1 ? 'ano' : 'anos'}` : '';
  const m = resto ? `${resto} ${resto === 1 ? 'mês' : 'meses'}` : '';
  return [a, m].filter(Boolean).join(' e ') || 'menos de 1 mês';
}
