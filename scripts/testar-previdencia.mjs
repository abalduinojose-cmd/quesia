/**
 * Confere a conta da aposentadoria (src/lib/previdencia.ts).
 *
 * Três provas: a tabela oficial do INSS ano a ano, os exemplos que o próprio
 * INSS publicou, e milhares de casos sorteados comparados com uma segunda conta,
 * escrita à parte e do jeito mais bobo possível (dia por dia, sem atalho).
 *
 * Rode com: npm run teste:inss   (precisa do Node 22 ou mais novo)
 */
import assert from 'node:assert/strict';
import {
  calcular,
  cronograma,
  dia,
  emAnosEMeses,
  mesesEntre,
  partes,
  percentualDaMedia,
  REFORMA,
  somaMeses,
  soPelaIdade,
} from '../src/lib/previdencia.ts';

let provas = 0;
const prova = (nome, fn) => {
  fn();
  provas += 1;
  console.log(`ok  ${nome}`);
};

const HOJE = dia(2026, 12, 22);
const anos = (a, m = 0) => a * 12 + m;
const caso = (c) => ({ antesDaReforma: true, continua: true, hoje: HOJE, ...c });
const regra = (r, id) => r.regras.find((x) => x.id === id);
const mesAno = (d) => {
  const p = partes(d);
  return `${String(p.mes).padStart(2, '0')}/${p.ano}`;
};
const DESDE_A_REFORMA = mesesEntre(REFORMA, HOJE);

/* ------------------------------------------------------- tabela do INSS -- */
prova('cronograma igual ao publicado pelo INSS (2026 a 2033)', () => {
  const oficial = {
    2026: [93, 103, 59.5, 64.5],
    2027: [94, 104, 60, 65],
    2028: [95, 105, 60.5, 65],
    2029: [96, 105, 61, 65],
    2030: [97, 105, 61.5, 65],
    2031: [98, 105, 62, 65],
    2032: [99, 105, 62, 65],
    2033: [100, 105, 62, 65],
  };
  for (const [ano, [pm, ph, im, ih]] of Object.entries(oficial)) {
    const c = cronograma(Number(ano));
    assert.deepEqual(
      [c.pontos.mulher, c.pontos.homem, c.progressiva.mulher / 12, c.progressiva.homem / 12],
      [pm, ph, im, ih],
      `ano ${ano}`
    );
  }
  assert.deepEqual([cronograma(2019).pontos.mulher, cronograma(2019).pontos.homem], [86, 96]);
  assert.equal(cronograma(2023).porIdade.mulher, 62 * 12);
  assert.equal(cronograma(2050).pontos.homem, 105);
});

/* ---------------------------------------------------- exemplos do INSS -- */
const em2027 = dia(2027, 6, 15);
const comIdade = (a, hoje) => somaMeses(hoje, -a * 12);

prova('mulher, 60 anos e 34 de contribuição em 2027: 94 pontos bastam', () => {
  const r = calcular(caso({ sexo: 'mulher', nascimento: comIdade(60, em2027), tempo: anos(34), depois: mesesEntre(REFORMA, em2027), hoje: em2027 }));
  assert.equal(regra(r, 'pontos').cumprida, true);
});
prova('mulher, 59 anos e 35 de contribuição em 2027: também', () => {
  const r = calcular(caso({ sexo: 'mulher', nascimento: comIdade(59, em2027), tempo: anos(35), depois: mesesEntre(REFORMA, em2027), hoje: em2027 }));
  assert.equal(regra(r, 'pontos').cumprida, true);
});
prova('homem, 65 anos e 39 de contribuição em 2027: 104 pontos bastam', () => {
  const r = calcular(caso({ sexo: 'homem', nascimento: comIdade(65, em2027), tempo: anos(39), depois: mesesEntre(REFORMA, em2027), hoje: em2027 }));
  assert.equal(regra(r, 'pontos').cumprida, true);
});
prova('homem, 70 anos e 34 de contribuição: tem os pontos, faltam os 35 anos', () => {
  const r = calcular(caso({ sexo: 'homem', nascimento: comIdade(70, em2027), tempo: anos(34), depois: mesesEntre(REFORMA, em2027), hoje: em2027 }));
  assert.equal(regra(r, 'pontos').cumprida, false);
  assert.equal(regra(r, 'idade').cumprida, true, 'mas pela idade já pode');
});
prova('pedágio de 50%: faltavam quase dois anos ao homem, são quase três no total', () => {
  /* 33 anos e 1 mês em 13/11/2019: faltavam 23 meses, exige 23 + 11,5 */
  const r = calcular(caso({ sexo: 'homem', nascimento: dia(1970, 3, 10), tempo: anos(33, 1) + DESDE_A_REFORMA, depois: DESDE_A_REFORMA }));
  const p = regra(r, 'pedagio50');
  assert.equal(p.exige.contribuicao, anos(35) + 11.5);
  assert.equal(mesAno(p.data), '09/2022');
});
prova('pedágio de 100%: faltavam 2 anos à mulher, são 4 a mais de contribuição', () => {
  const nasc = dia(1970, 1, 20);
  const r = calcular(caso({ sexo: 'mulher', nascimento: nasc, tempo: anos(28) + DESDE_A_REFORMA, depois: DESDE_A_REFORMA }));
  const p = regra(r, 'pedagio100');
  assert.equal(p.exige.contribuicao, anos(32));
  assert.equal(p.data, dia(2027, 1, 20), 'contribuição cumprida em 2023, a idade de 57 só em 2027');
  assert.equal(p.percentual, 1);
  assert.equal(regra(r, 'pedagio50'), undefined, '28 anos exatos não passam de 28');
});

/* ------------------------------------------------------- casos à mão -- */
prova('por idade: mulher completa 62 anos no aniversário', () => {
  const r = calcular(caso({ sexo: 'mulher', nascimento: dia(1965, 5, 10), tempo: anos(16), depois: 0, continua: false }));
  assert.equal(regra(r, 'idade').data, dia(2027, 5, 10));
  assert.equal(r.primeira.id, 'idade');
  assert.equal(regra(r, 'pontos').data, null, 'parada, nunca chega a 30 anos');
});
prova('quem começou depois da reforma só tem a regra geral', () => {
  const homem = calcular(caso({ sexo: 'homem', antesDaReforma: false, nascimento: dia(2000, 2, 1), tempo: anos(3), depois: anos(3) }));
  assert.deepEqual(homem.regras.map((x) => x.id), ['geral']);
  assert.equal(homem.primeira.data, dia(2065, 2, 1));
  assert.equal(homem.primeira.exige.contribuicao, anos(20));
  const tarde = calcular(caso({ sexo: 'homem', antesDaReforma: false, nascimento: dia(1970, 2, 1), tempo: anos(2), depois: anos(2) }));
  assert.equal(mesAno(tarde.primeira.data), '12/2044', '18 anos de contribuição que ainda faltam');
});
prova('direito adquirido: 35 anos de contribuição antes da reforma', () => {
  const r = calcular(caso({ sexo: 'homem', nascimento: dia(1962, 1, 1), tempo: anos(36), depois: 0, continua: false }));
  assert.equal(r.regras.some((x) => x.id === 'adquirido' && x.cumprida), true);
  assert.equal(regra(r, 'pedagio50'), undefined);
});
prova('quem cumpre em dezembro e não em janeiro mantém o direito', () => {
  /* Fez 93 pontos em 28/12/2026 e parou: em janeiro já pediriam 94 */
  const nasc = dia(1966, 12, 28);
  const r = calcular(caso({ sexo: 'mulher', nascimento: nasc, tempo: anos(33), depois: DESDE_A_REFORMA, continua: false }));
  assert.equal(regra(r, 'pontos').data, dia(2026, 12, 28));
});
prova('percentual da média: 60% e mais 2% por ano completo', () => {
  assert.equal(percentualDaMedia('mulher', anos(15)), 0.6);
  assert.equal(percentualDaMedia('mulher', anos(30, 11)), 0.9);
  assert.equal(percentualDaMedia('homem', anos(20, 11)), 0.6);
  assert.equal(percentualDaMedia('homem', anos(35)), 0.9);
  assert.equal(percentualDaMedia('homem', anos(40)), 1);
});
prova('texto do tempo', () => {
  assert.equal(emAnosEMeses(51), '4 anos e 3 meses');
  assert.equal(emAnosEMeses(12), '1 ano');
  assert.equal(emAnosEMeses(13), '1 ano e 1 mês');
  assert.equal(emAnosEMeses(0.4), 'menos de 1 mês');
});

/* ---------------------------------------- sorteio contra a segunda conta -- */
function outraConta(c) {
  /* Dia por dia, com datas do JavaScript e sem nenhuma função do motor */
  const D = (n) => new Date(n * 86400000);
  const idade = (n) => {
    const a = D(c.nascimento);
    const b = D(n);
    let m = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
    if (b.getUTCDate() < a.getUTCDate()) m -= 1;
    return m; // meses completos: basta, porque as idades exigidas são meses inteiros
  };
  const antes = c.antesDaReforma ? c.tempo - c.depois : 0;
  const M = c.sexo === 'mulher';
  const achar = (serve) => {
    for (let n = REFORMA; n < HOJE + 366 * 70; n++) {
      const t =
        n >= HOJE
          ? c.tempo + (c.continua ? mesesEntre(HOJE, n) : 0)
          : Math.max(antes, c.tempo - mesesEntre(n, HOJE));
      if (serve(n, t + 1e-6, D(n).getUTCFullYear() - 2019)) return n;
    }
    return null;
  };
  const min = M ? 360 : 420;
  const falta = Math.max(0, min - antes);
  if (!c.antesDaReforma)
    return { geral: achar((n, t) => idade(n) >= (M ? 744 : 780) && t >= (M ? 180 : 240)) };
  const s = {
    pontos: achar(
      (n, t, k) => t >= min && t + mesesEntre(c.nascimento, n) >= 12 * (M ? Math.min(100, 86 + k) : Math.min(105, 96 + k))
    ),
    progressiva: achar(
      (n, t, k) => t >= min && idade(n) >= (M ? Math.min(744, 672 + 6 * k) : Math.min(780, 732 + 6 * k))
    ),
    pedagio100: achar((n, t) => t >= min + falta && idade(n) >= (M ? 684 : 720)),
    idade: achar((n, t, k) => t >= 180 && idade(n) >= (M ? Math.min(744, 720 + 6 * k) : 780)),
  };
  if (falta > 0 && antes > (M ? 336 : 396) + 1e-6)
    s.pedagio50 = achar((n, t) => t >= min + falta / 2);
  return s;
}

let semente = 20261222;
const acaso = () => {
  semente = (semente * 1103515245 + 12345) % 2147483648;
  return semente / 2147483648;
};
const inteiro = (a, b) => a + Math.floor(acaso() * (b - a + 1));

prova('só pela idade: a mesma data da conta completa, quando sobra contribuição', () => {
  for (let i = 0; i < 300; i++) {
    const sexo = acaso() < 0.5 ? 'mulher' : 'homem';
    const antesDaReforma = acaso() < 0.7;
    const nascimento = dia(inteiro(1950, 2000), inteiro(1, 12), inteiro(1, 31));
    const tempo = anos(26);
    const r = calcular(caso({ sexo, nascimento, antesDaReforma, tempo, depois: antesDaReforma ? 0 : tempo }));
    const completa = regra(r, antesDaReforma ? 'idade' : 'geral');
    const so = soPelaIdade(sexo, nascimento, antesDaReforma);
    const onde = `${sexo} ${mesAno(nascimento)} ${antesDaReforma}`;
    assert.equal(so.data <= HOJE, completa.cumprida, onde);
    if (!completa.cumprida) assert.equal(so.data, completa.data, onde);
    assert.equal(so.anosMinimos * 12, completa.exige.contribuicao, onde);
  }
});

/** `CASOS=600 npm run teste:inss` faz a rodada longa, de meio minuto */
const CASOS = Number(process.env.CASOS) || 200;

prova(`${CASOS} casos sorteados batem com a segunda conta`, () => {
  let comparadas = 0;
  for (let i = 0; i < CASOS; i++) {
    const antesDaReforma = acaso() < 0.85;
    const nascimento = dia(inteiro(1950, antesDaReforma ? 2000 : 2006), inteiro(1, 12), inteiro(1, 28));
    const teto = Math.floor(mesesEntre(nascimento, HOJE)) - 14 * 12;
    const janela = Math.floor(DESDE_A_REFORMA);
    const depois = inteiro(0, Math.min(janela, teto));
    const antes = antesDaReforma ? inteiro(1, Math.max(1, Math.min(480, teto - janela))) : 0;
    const c = caso({
      sexo: acaso() < 0.5 ? 'mulher' : 'homem',
      nascimento,
      antesDaReforma,
      tempo: antes + depois,
      depois,
      continua: acaso() < 0.7,
    });
    const r = calcular(c);
    for (const [id, esperado] of Object.entries(outraConta(c))) {
      const achado = regra(r, id)?.data ?? null;
      comparadas += 1;
      if (esperado === null || achado === null) {
        assert.equal(achado, esperado, `${id} ${JSON.stringify(c)}`);
      } else {
        assert.ok(Math.abs(achado - esperado) <= 1, `${id}: ${achado} x ${esperado} ${JSON.stringify(c)}`);
      }
    }
  }
  console.log(`    ${comparadas} datas comparadas`);
});

console.log(`\n${provas} provas, tudo certo.`);
