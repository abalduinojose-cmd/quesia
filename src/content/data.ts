/**
 * Todo o conteúdo textual do site, centralizado e tipado.
 * Nenhum texto fica hardcoded em componente.
 *
 * Itens marcados com "CONFIRMAR" também aparecem no checklist do README.
 */

export interface Area {
  id: string;
  titulo: string;
  tituloCurto: string;
  lede: string;
  topicos: string[];
}

export interface Etapa {
  titulo: string;
  texto: string;
}

export interface Credencial {
  titulo: string;
  detalhe: string;
  confirmar?: boolean;
}

export interface Avaliacao {
  nome: string;
  texto: string;
  nota: number;
  data: string;
  foto: string | null;
}

export interface PerguntaFaq {
  pergunta: string;
  resposta: string;
}

export const site = {
  nome: 'Quesia Constâncio',
  nomeCapa: ['Quesia', 'Constâncio'],
  sufixo: 'Advocacia',
  tagline: 'Assessoria e Consultoria Jurídica',
  slogan: 'Defendendo seus direitos com paixão',
  oab: 'OAB/RJ 237.540', // CONFIRMAR com a advogada
  whatsapp: {
    numero: '5524993025621',
    display: '(24) 99302-5621',
  },
  email: null as string | null, // CONFIRMAR: e-mail profissional
  endereco: {
    linha1: 'Estrada União e Indústria, 19.328, sobreloja',
    linha2: 'Pedro do Rio, Petrópolis, RJ',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Estrada+Uni%C3%A3o+e+Ind%C3%BAstria+19328+Pedro+do+Rio+Petr%C3%B3polis+RJ',
  },
  social: {
    instagram: 'https://www.instagram.com/advogada_quesiaconstancio/',
    facebook: 'https://www.facebook.com/profile.php?id=100090977194195',
    linkedin:
      'https://br.linkedin.com/in/qu%C3%A9sia-z-s-b-const%C3%A2ncio-6b1815234',
    google: 'https://share.google/wIRGZlInSuFnVsHNw',
  },
  google: {
    nota: '5,0',
    total: 46,
  },
} as const;

export const seo = {
  titulo:
    'Quesia Constâncio Advocacia · Direito Previdenciário, Imobiliário e Sucessório em Petrópolis RJ',
  descricao:
    'Advocacia em Pedro do Rio, Petrópolis RJ. Aposentadorias e benefícios do INSS, compra e regularização de imóveis, inventários e planejamento sucessório. Atendimento presencial e online.',
  palavrasChave: [
    'advogada previdenciária Petrópolis',
    'advogado INSS Pedro do Rio',
    'aposentadoria Petrópolis',
    'BPC LOAS Petrópolis',
    'inventário Petrópolis',
    'usucapião Petrópolis',
    'advogada Pedro do Rio',
  ],
} as const;

export const especialidades = [
  'Direito Previdenciário',
  'Direito Imobiliário',
  'Direito Sucessório',
] as const;

/**
 * Provimento 205/2021 da OAB veda depoimentos de clientes na publicidade.
 * A seção completa fica pronta, porém DESLIGADA: no ar aparece apenas o selo
 * objetivo com nota e quantidade de avaliações públicas do Google.
 * Ligar é decisão da advogada: basta trocar `exibir` para true, e a numeração
 * do sumário se reajusta sozinha.
 */
/**
 * Avaliações reais coletadas do perfil público no Google (01 e 04/08/2026).
 * Fotos por hotlink dos avatares públicos (lh3) com referrerpolicy no-referrer.
 * Exibição LIGADA a pedido do cliente em 02/08/2026, ciente do Provimento
 * 205/2021 da OAB.
 */
export const avaliacoes = {
  exibir: true,
  nota: '5,0',
  total: 46,
  url: site.social.google,
  itens: [
    {
      nome: 'Érica Bastos',
      nota: 5,
      data: '11 meses atrás',
      texto:
        'Ótima. Minha solicitação foi resolvida muito rápido, não precisei comparecer. Tudo resolvido pelo celular, muito mais confortável.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjUydi_xQGAK15XAJuwUJLOn3c70msA7-dqV3wPcD-pwFuqp9u4r=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Pr. Bruno Castelo',
      nota: 5,
      data: '9 meses atrás',
      texto:
        'Excelente profissional, atendimento de alta confiança, disponibilidade para esclarecer dúvidas. Nos acompanhou em todo processo nos auxiliando e realizando todas as demandas necessárias e o resultado foi que saímos vitoriosos, graças a Deus e sua competência. Muito obrigado.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjXU3brRwITLlxRPDJP3EqHbkyVmusBMzoA0qc3GlXcY9QpTdnQD=w96-h96-p-rp-mo-ba12-br100',
    },
    {
      nome: 'Maria das Graças Rosa de Oliveira',
      nota: 5,
      data: '8 meses atrás',
      texto:
        'Foi muito bom, foram dias que aprendi muito. Dra. Quesia é extraordinária, excelente profissional, eu amei ter ela ao meu lado advogando minhas causas.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocLOWEPFL8mkMfL2H-zaNQ5sd7MwNK9oEKD7cGdads3Qtob2OA=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Pamela Souza',
      nota: 5,
      data: '8 meses atrás',
      texto:
        'Profissional extremamente competente e cuidadosa com o cliente. Tirou minhas dúvidas, me ajudou no meu caso alcançando meu objetivo.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjXYR7N-Pf-Mq_upVxlW-urOFwnCIfbBjoBsV9cZnuNL69jzjX4=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Elaine Guimarães',
      nota: 5,
      data: 'um ano atrás',
      texto:
        'Então o que falar dessa advogada maravilhosa, guerreira, carinhosa, extraordinária, competente. Ela é um anjo que Deus enviou em nossas vidas, pegou nossa causa, lutou, correu atrás e saímos com a vitória. É uma mulher que eu admiro muito.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocJD1A-U-se56mLApPzs76YaPKVR2zHSJpj34V__DIQKSE700A=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Wiil Costa',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Ótima profissional! Resolveu meu problema com rapidez e excelência. Sempre vou recomendar para quem estiver precisando.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVztiyZWgLzTtI1-PUh3bDk8i9zqFso5we3Ymed3EXLwk8zIIA=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Ana Schmdt',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Só tenho que agradecer muito a Deus e à Dra. Quesia por tudo que ela fez e está fazendo por mim. Super recomendo, excelente profissional.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjXIYV9MSvvMYMFB-mw3_E0QBkh_vjLxMjNVBjreVC7m5A9XMpUGfA=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Gabriela Segadas',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Quesia é uma advogada super profissional, atenciosa, cuidadosa e, uma das qualidades que mais prezo, preocupada em estar sempre nos atualizando do que está acontecendo. Eternamente agradecida por seu profissionalismo!',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVcWaA3eyZhdOXNIjrcLH4cbzC3cLcnV4hg42CFgbPQ9pjBZUKiFA=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Felipe Souza',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Excelente profissional, dedicada e focada para melhor atender seus clientes. Super indico.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjUOJ5CHUikh-k9rNHOfSl5yq53lsP5aeeuXtNBKqmkCkRKNNDGdhA=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Priscila Sabino',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Ela é uma excelente advogada, de confiança, leva seu trabalho a sério e se preocupa com cliente. Super recomendo!',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocJNtCOTLL84V6ejI0yMVhAHTQP8g5I6eJudrwYvtMKMAMHsoA=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Rodrigo Medeiros',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Excelente profissional, dedicada, sempre pronta a atender. Rapidez e agilidade nos processos, solução garantida.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocJLOmytviSAEE_ePxbdCGy5on-MurRLZ5Rrnu2nKPd34iNH6g=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Jonatas Correa',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Uma advogada de confiança, excelente e realmente sabe o que está fazendo. Resolveu meu problema com maestria. Recomendo de olhos fechados.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjX0IGS7m1dSnP3_aQynvJGd926Ne4TNyie-h7ODtxWNJ2cjc2M=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Renata Blog',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Pessoa de caráter, pessoa de confiança. Pode contratar, pois fez um excelente trabalho para mim, tudo certo e com confiança.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjUr7XbOELn0vjw6EO9RYjktYRarnSpcymg9N_JDu7Hayb-AdY7u=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Vitor Freitas',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Dra. Quesia, profissional de excelência, atenciosa e super competente. Indico a todos. Obrigado por todo suporte!',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVly5zykNyI7WFTM4PWEFqfdY83MIHXnMXux2Rwa_6lkrNePR4p=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Vanessa Viana Fidelis Fonseca',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Uma profissional de excelência! Super indico! Tive êxito com o serviço prestado.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjU_UzxAgNM7F6V7PiC3Wd7Fcj5qDlaEu1wN9aMxbcj1zLQFsZU=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Soraia Santos',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Ela é ótima, explica muito bem. Atenciosa e honesta. Deus continue abençoando.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocLg4X4SIWGwjblqPH7d65J0Sfkh-i65kwqbvF9lNApVXL1A9g=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Érika Ferreira',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'A melhor, tem minha total confiança. Eu recomendo a todos, essa faz a diferença.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocJeq5SLFsyfB7vE5juUh43yQUyH8AkOOntVU2sLlfFweGZUYA=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Adriana C. D. Araujo',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Confiabilidade, responsabilidade, transparência, atendimento humanitário. Excelente profissional, super indico.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjXRhPhIpXvpgkA2JOi0N83lU-SYV4NJIYdTVuVURR-b3yo_ojlAuw=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Elaine Portes',
      nota: 5,
      data: '2 anos atrás',
      texto: 'Muito competente! Excelente profissional! Eu indico.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjWE2dateX3-oal5lzRvqJ6p1xE9UoLqVmnwLTl0J2OYkxJBW46r=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Peterson Vieira',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Advogada ótima, me ajudou. Só tenho a agradecer pelo seu trabalho, excelente advogada. Obrigado por tudo e super indico.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjUNKVFv677zW8eCHzFZTc-517iBQMItUQvbZDjghJZ19m10F1iTjw=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Cláudia C. G.',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Quesia é uma advogada super profissional, atenciosa e cuidadosa. Que Deus abençoe grandemente.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocIr42YDmep2Z66zLvDDZvGUuBU0h9ct00OHYUozi8Te4Gkp7EU=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'João Pedro Pereira',
      nota: 5,
      data: '2 anos atrás',
      texto: 'Ótima no que faz, me ajudou a resolver a multa da minha moto!',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjWKK2mAYXdwG4EXVgxcpoTgeVvWwuliM36v3O9aOUaTN27ql_e8=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Alison Muniz',
      nota: 5,
      data: '2 anos atrás',
      texto:
        'Competência, comprometimento e confiabilidade, esses são os três C que definem essa profissional.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocIUKsK3tQRtvN7AmSf3qVzClDvxzb7OOVoO2D5XTvonDazMYw=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Camila Andrade',
      nota: 5,
      data: '2 anos atrás',
      texto: 'A melhor advogada, excelente, com clareza em tudo que faz. Sensacional!',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocLr8UJmPuvn-rFd98oTN9q4Z9rPUuHPk8VcbTDOazjuBkS0Qg=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Odir Areas',
      nota: 5,
      data: '2 anos atrás',
      texto: 'Profissional e confiável, faz um excelente trabalho!',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocJA6zpz1FdyAiZRLfJOhODjq9xP5rU0x9iyQpbjIOs0-eDqlw=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Carlinha Souza',
      nota: 5,
      data: '2 anos atrás',
      texto: 'Excelente advogada, me prestou um ótimo trabalho.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocItdEG-SUY_-zsa2P4CXr7T7sF0_VzNO1XlczVbtnQ8_HpGEQ=w96-h96-p-rp-mo-br100',
    },
    /* Segunda leva, coletada em 04/08/2026 */
    {
      nome: 'Lia Marcia Segadas Vianna',
      nota: 5,
      data: '2 anos atrás',
      texto: 'Advogada excelente. Dedicada, atenciosa e competente!',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVB8Av5a8Bj3ziSrjJdsdCXJy7bbKaG0PcqMyNZxoKhVSMWid0=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Aliane Alcantara',
      nota: 5,
      data: 'um ano atrás',
      texto: 'Excelente profissional, recomendo de olhos fechados.',
      foto: 'https://lh3.googleusercontent.com/a/ACg8ocLfBSZyLs-DvEBur6HAwU0XDItuM0Ab692W7OoP57xxDPGo3g=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Rogério Rosa',
      nota: 5,
      data: '2 anos atrás',
      texto: 'Simplesmente competente no que faz. Parabéns.',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjW9uZxpqyrQV0CuUZhvqR3UqEZPV8C993FEsSIWFZKwsoGXWnnA=w96-h96-p-rp-mo-ba12-br100',
    },
    {
      nome: 'Ana Flávia Lima',
      nota: 5,
      data: '2 anos atrás',
      texto: 'A melhor! Muito eficiente!',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjXvi091aK8kwA3il7W2Am_ZhbIhZkQqxlFgDaCu6qPfROyRHmf6YQ=w96-h96-p-rp-mo-br100',
    },
    {
      nome: 'Marcos Toneli Goulard',
      nota: 5,
      data: '2 anos atrás',
      texto: 'Excelente, muito profissional!',
      foto: 'https://lh3.googleusercontent.com/a-/ALV-UjXozTOlozaEWo8nVPPB7E4J4jVQCKrYVKvJ4-f7rkqdEU_cRXPveg=w96-h96-p-rp-mo-br100',
    },
  ] as Avaliacao[],
};

/**
 * As abas do site: cada assunto tem a sua página. Quem monta o menu do topo, a
 * barra de baixo do celular, o rodapé e o sentido da passagem entre as páginas é
 * esta lista.
 */
export const paginas = {
  inicio: { href: '/', titulo: 'Início', curto: 'Início' },
  areas: { href: '/areas/', titulo: 'Áreas de atuação', curto: 'Áreas' },
  calculo: {
    href: '/calculo-previdenciario/',
    titulo: 'Cálculo da aposentadoria',
    curto: 'Cálculo INSS',
  },
  agendar: { href: '/agendar/', titulo: 'Agendar atendimento', curto: 'Agendar' },
  sobre: { href: '/sobre/', titulo: 'Sobre a advogada', curto: 'Sobre' },
  equipe: { href: '/equipe/', titulo: 'Nossa equipe', curto: 'Equipe' },
  contato: { href: '/contato/', titulo: 'Contato e dúvidas', curto: 'Contato' },
} as const;

export type IdPagina = keyof typeof paginas;

/** Ordem no menu do topo. "Agendar" fica por último: é o botão, e não um link. */
export const ordemMenu: IdPagina[] = [
  'inicio',
  'areas',
  'calculo',
  'sobre',
  'equipe',
  'contato',
  'agendar',
];

/** Barra de baixo do celular: cinco cabem, com o agendamento no meio. */
export const ordemDoca: { id: IdPagina; rotulo: string; icone: string }[] = [
  {
    id: 'inicio',
    rotulo: 'Início',
    icone: 'M4 11.3 12 4.6l8 6.7M6.3 9.6v9.9h11.4V9.6M10 19.5v-5.2h4v5.2',
  },
  {
    id: 'areas',
    rotulo: 'Áreas',
    icone:
      'M12 4v16M8.4 20h7.2M5 7.2h14M5 7.2l-2.5 6a2.65 2.65 0 0 0 5 0L5 7.2Zm14 0-2.5 6a2.65 2.65 0 0 0 5 0L19 7.2Z',
  },
  {
    id: 'agendar',
    rotulo: 'Agendar',
    icone:
      'M8 3v3m8-3v3M3.5 9.5h17M5 6h14a1.5 1.5 0 0 1 1.5 1.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7.5A1.5 1.5 0 0 1 5 6Zm3.8 8.6 2.1 2.1 4.2-4.2',
  },
  {
    id: 'calculo',
    rotulo: 'Cálculo',
    icone:
      'M6.6 3.5h10.8A1.6 1.6 0 0 1 19 5.1v13.8a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 18.9V5.1a1.6 1.6 0 0 1 1.6-1.6ZM8.2 6.9h7.6v2.7H8.2zM8.6 13.2h.01M12 13.2h.01M15.4 13.2h.01M8.6 16.8h.01M12 16.8h.01M15.4 16.8h.01',
  },
  {
    id: 'contato',
    rotulo: 'Contato',
    icone:
      'M12 3.6a6.3 6.3 0 0 1 6.3 6.3c0 4.2-4.3 8.5-6.3 10.5-2-2-6.3-6.3-6.3-10.5A6.3 6.3 0 0 1 12 3.6Zm0 4.1a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z',
  },
];

/** Partes de página que o menu do celular e o rodapé também alcançam. */
export const atalhosDoMenu: { rotulo: string; href: string }[] = [
  ...(avaliacoes.exibir ? [{ rotulo: 'Avaliações', href: '/#avaliacoes' }] : []),
  { rotulo: 'Como funciona', href: '/sobre/#como-funciona' },
  { rotulo: 'Consultoria e holding', href: '/areas/#consultoria' },
  { rotulo: 'Perguntas frequentes', href: '/contato/#faq' },
];

/**
 * Endereços de quando o site era uma página só. Quem ainda tiver um link desses
 * (WhatsApp, Instagram, Google) cai na aba certa.
 */
export const enderecosAntigos: Record<string, string> = {
  '#agendamento': '/agendar/',
  '#sobre': '/sobre/',
  '#formacao': '/sobre/#formacao',
  '#como-funciona': '/sobre/#como-funciona',
  '#instagram': '/sobre/#instagram',
  '#areas': '/areas/',
  '#holding': '/areas/#consultoria',
  '#faq': '/contato/#faq',
  '#contato': '/contato/',
};

/** Endereço do agendamento com a área, e se quiser o tema, já escolhidos. */
export const linkAgendar = (area?: string, assunto?: string): string => {
  const q = new URLSearchParams();
  if (area) q.set('area', area);
  if (assunto) q.set('assunto', assunto);
  const busca = q.toString().replace(/\+/g, '%20');
  return paginas.agendar.href + (busca ? `?${busca}` : '');
};

/** Título e descrição de cada aba no Google. */
export const seoPaginas = {
  areas: {
    titulo: 'Direito Previdenciário, Imobiliário e Sucessório em Petrópolis RJ · Quesia Constâncio',
    descricao:
      'Aposentadorias e benefícios do INSS, compra e regularização de imóveis, inventários, testamentos e holding familiar. Veja os temas de cada área e agende direto no assunto.',
  },
  calculo: {
    titulo: 'Cálculo da aposentadoria do INSS, regra por regra · Quesia Constâncio Advocacia',
    descricao:
      'Pré-simulação da aposentadoria pelo INSS: pontos, idade mínima, pedágio e idade, com as regras de 2026 e 2027. Depois, a advogada confere o seu tempo de contribuição.',
  },
  agendar: {
    titulo: 'Agendar atendimento · Quesia Constâncio Advocacia',
    descricao:
      'Escolha a área, o assunto e o melhor horário para falar com a advogada Quesia Constâncio. Atendimento presencial em Pedro do Rio e online para todo o Brasil.',
  },
  sobre: {
    titulo: 'Dra. Quesia Constâncio, advogada em Pedro do Rio, Petrópolis RJ',
    descricao:
      'Conheça a advogada Quesia Constâncio, OAB/RJ 237.540: como trabalha, como é o atendimento presencial e online e o dia a dia do escritório em Pedro do Rio.',
  },
  equipe: {
    titulo: 'Equipe · Quesia Constâncio Advocacia, Pedro do Rio, Petrópolis RJ',
    descricao:
      'Conheça quem trabalha no escritório: Dra. Quesia Constâncio, OAB/RJ 237.540, Dra. Patricia Becker e Vanessa Oliveira. Atendimento presencial em Pedro do Rio e online para todo o Brasil.',
  },
  contato: {
    titulo: 'Contato e endereço em Pedro do Rio, Petrópolis · Quesia Constâncio Advocacia',
    descricao:
      'Escritório na Estrada União e Indústria, 19.328, em Pedro do Rio, Petrópolis RJ. Rota no mapa, redes sociais e respostas para as dúvidas mais comuns.',
  },
} as const;

export const hero = {
  /* Duas linhas fixas, na ordem em que aparecem sob o título. */
  subLinha1: 'Dra. Quesia Constâncio | OAB/RJ 237.540',
  subLinha2: 'Direito Previdenciário, Imobiliário e Sucessório.',
} as const;


export const sobre = {
  headline: 'Um direito que enxerga pessoas antes de processos',
  paragrafos: [
    'Construí minha carreira alicerçada na premissa de ouvir antes de peticionar. Para mim, cada caso não é apenas um processo, mas uma vida que precisa de suporte. Minha atuação é conduzida com técnica, transparência e uma proximidade rara, acompanhando pessoalmente cada etapa da jornada de quem atendo, seja presencialmente ou de forma digital para todo o Brasil.',
    'Acredito que o Direito é uma ferramenta de proteção e justiça, visão que transborda também para o meu papel como mãe de um casal de filhos e minha dedicação ao ministério pastoral. É essa mesma paixão que me move na defesa dos direitos de cada cliente, oferecendo orientação franca sobre caminhos e riscos, sempre com um atendimento profundamente humanizado.',
    'Minha prática concentra-se em três frentes que sustentam a vida das famílias: o benefício previdenciário que garante a segurança, o imóvel que abriga e o patrimônio que passa de geração em geração.',
  ],
  especialista: 'Especialista em Previdenciário, Imobiliário e Sucessório.',
  fecho: 'Defendendo seus direitos com paixão.',
  legendaFoto: 'Advogada · Pedro do Rio, Petrópolis RJ',
} as const;

export const instagram = {
  usuario: '@advogada_quesiaconstancio',
  url: site.social.instagram,
  titulo: 'O dia a dia de quem defende você',
  texto:
    'Bastidores do escritório, dicas em vídeo e novidades sobre direitos. Acompanhe de perto no Instagram.',
  reels: [
    { arquivo: 'reel-01', legenda: 'Direitos na prática' },
    { arquivo: 'reel-02', legenda: 'Dicas do escritório' },
    { arquivo: 'reel-03', legenda: 'Bastidores' },
  ],
} as const;

export const areas: Area[] = [
  {
    id: 'previdenciario',
    titulo: 'Direito Previdenciário',
    tituloCurto: 'Previdenciário',
    lede: 'Benefícios do INSS analisados com estratégia: da organização dos documentos ao requerimento, do indeferimento ao recurso.',
    topicos: [
      'Aposentadoria por idade e por tempo de contribuição',
      'Aposentadoria especial e da pessoa com deficiência',
      'Auxílio por incapacidade temporária e permanente',
      'BPC LOAS para idosos e pessoas com deficiência',
      'Pensão por morte e salário-maternidade',
      'Revisões e planejamento previdenciário',
    ],
  },
  {
    id: 'imobiliario',
    titulo: 'Direito Imobiliário',
    tituloCurto: 'Imobiliário',
    lede: 'Segurança jurídica para comprar, vender, regularizar e proteger o imóvel da sua família.',
    topicos: [
      'Contratos de compra e venda de imóveis',
      'Análise de riscos antes da assinatura (due diligence)',
      'Usucapião judicial e extrajudicial',
      'Regularização de imóveis e registros',
      'Locação e questões condominiais',
    ],
  },
  {
    id: 'sucessorio',
    titulo: 'Direito Sucessório',
    tituloCurto: 'Sucessório',
    lede: 'Organização do patrimônio e condução de inventários com serenidade, técnica e respeito ao momento da família.',
    topicos: [
      'Inventário judicial e extrajudicial',
      'Testamentos e disposições de última vontade',
      'Planejamento sucessório em vida',
      'Partilha de bens e sobrepartilha',
      'Doações com reserva de usufruto',
    ],
  },
];

export const processo: Etapa[] = [
  {
    titulo: 'Primeira conversa',
    texto:
      'Você conta o seu caso pelo WhatsApp ou no escritório. É o momento de entender o contexto, os documentos existentes e o que você busca.',
  },
  {
    titulo: 'Análise e estratégia',
    texto:
      'A documentação é estudada com calma e você recebe uma orientação clara sobre os caminhos possíveis, prazos e custos envolvidos.',
  },
  {
    titulo: 'Condução do caso',
    texto:
      'Definida a estratégia, a advogada conduz cada etapa e mantém você informado do início ao fim, sem juridiquês.',
  },
];

export const formacao: Credencial[] = [
  {
    titulo: 'Inscrição na Ordem dos Advogados do Brasil',
    detalhe: 'OAB/RJ 237.540',
  },
  {
    titulo: 'Atendimento presencial e online',
    detalhe: 'Petrópolis, região serrana e todo o Brasil',
  },
];

export const faq: PerguntaFaq[] = [
  {
    pergunta: 'Como funciona a primeira conversa?',
    resposta:
      'Você pode chamar no WhatsApp ou usar o agendamento aqui do site. Na conversa, a advogada entende o seu caso, orienta sobre os documentos necessários e explica os próximos passos, sem juridiquês.',
  },
  {
    pergunta: 'A doutora atende online?',
    resposta:
      'Sim. Todo o acompanhamento pode ser feito a distância, por videochamada e WhatsApp, e os processos do INSS tramitam de forma digital. O atendimento presencial acontece no escritório de Pedro do Rio, em Petrópolis.',
  },
  {
    pergunta: 'Quais documentos devo separar para uma consulta previdenciária?',
    resposta:
      'Documento de identidade, CPF, carteiras de trabalho, carnês de contribuição, extrato CNIS (disponível no Meu INSS) e laudos médicos, quando houver. Se algo estiver faltando, a advogada orienta como conseguir.',
  },
  {
    pergunta: 'Meu benefício foi negado pelo INSS. E agora?',
    resposta:
      'O indeferimento não é o fim do caminho. Conforme o caso, é possível apresentar recurso administrativo ou levar a questão ao Judiciário. O primeiro passo é analisar a carta de indeferimento e o processo administrativo.',
  },
  {
    pergunta: 'Inventário precisa sempre ir à Justiça?',
    resposta:
      'Não. Quando há consenso entre herdeiros maiores e capazes, o inventário pode ser feito em cartório, de forma extrajudicial, em geral mais rápida. Havendo menores, incapazes ou divergência, a via é a judicial.',
  },
  {
    pergunta: 'O que é usucapião e quando ela cabe?',
    resposta:
      'É a forma de adquirir a propriedade pelo uso prolongado, contínuo e sem oposição de um imóvel, cumpridos os prazos e requisitos da lei. É o caminho usual para regularizar imóveis ocupados há muitos anos sem escritura.',
  },
];

/**
 * Serviços complementares, fora das três frentes principais. Ficam no fim da
 * página de propósito, a pedido do cliente em 04/08/2026.
 */
export const servicosExtras = {
  eyebrow: 'Também atendo',
  lede:
    'Não são o foco do escritório, mas chegam com frequência junto dos casos de família e de imóvel. Quando fazem sentido para o seu caso, a condução é a mesma: técnica e conversa franca.',
  itens: [
    {
      id: 'juridico',
      titulo: 'Assessoria e consultoria jurídica',
      tituloCurto: 'Consultoria jurídica',
      lede: 'Para quem prefere um parecer antes de decidir, em vez de um processo depois do problema.',
      icone: 'M6.6 3.6h7.5l3.9 3.9v12.9H6.6V3.6Zm7.5 0v3.9h3.9M9.6 12.2h5.2m-5.2 3.5h5.2',
      topicos: [
        'Leitura de contratos antes da assinatura',
        'Pareceres e orientação preventiva',
        'Acompanhamento de pequenos negócios',
        'Notificações extrajudiciais e acordos',
      ],
    },
    {
      id: 'holding',
      titulo: 'Holding familiar e patrimonial',
      tituloCurto: 'Holding familiar',
      lede: 'Organização do patrimônio da família ainda em vida, com as regras da sucessão combinadas entre todos.',
      icone: 'M9.2 3.6h5.6v3.4H9.2zM3.6 14.9h5.6v3.4H3.6zM14.8 14.9h5.6v3.4h-5.6zM12 7v3.9M6.4 14.9v-4h11.2v4',
      topicos: [
        'Estudo do patrimônio e da estrutura familiar',
        'Constituição da holding e integralização de bens',
        'Doação de quotas com reserva de usufruto',
        'Acordo de sócios e regras de sucessão',
      ],
    },
  ],
} as const;

/**
 * Frentes que entram só nas opções do agendamento, sem painel próprio na
 * página. Pedido do cliente em 04/08/2026.
 */
export const areasSoAgenda = [
  {
    tituloCurto: 'Trabalhista',
    topicos: [
      'Verbas rescisórias e acerto de contas',
      'Horas extras e adicional noturno',
      'Reconhecimento de vínculo de emprego',
      'Rescisão indireta e reversão de justa causa',
      'Acidente de trabalho, insalubridade e periculosidade',
      'Assédio moral e danos morais',
    ],
  },
  {
    tituloCurto: 'Tributário',
    topicos: [
      'Isenção de imposto de renda por doença grave',
      'Restituição de imposto pago a mais',
      'ITBI na compra e venda de imóvel',
      'ITCMD em doação e inventário',
      'Parcelamento e negociação de dívida fiscal',
      'Defesa em autuação e execução fiscal',
    ],
  },
] as const;

/**
 * Submenu de "Áreas" no menu do topo e no do celular. As cinco com cartão levam
 * ao cartão delas; as duas que só existem no agendamento abrem o formulário com a
 * área já marcada.
 */
export const areasDoMenu: { rotulo: string; href: string }[] = [
  ...areas.map((a) => ({ rotulo: a.tituloCurto, href: `${paginas.areas.href}#${a.id}` })),
  ...servicosExtras.itens.map((a) => ({
    rotulo: a.tituloCurto,
    href: `${paginas.areas.href}#${a.id}`,
  })),
  ...areasSoAgenda.map((a) => ({ rotulo: a.tituloCurto, href: linkAgendar(a.tituloCurto) })),
];

/**
 * Pasta com três guias, logo depois da capa: a pessoa acha o assunto dela e cai
 * no formulário com o tema marcado. O nome da guia é o que se fala no balcão, e
 * não o nome da matéria.
 */
export const pasta = {
  eyebrow: 'Comece por aqui',
  guias: { previdenciario: 'INSS', imobiliario: 'Imóvel', sucessorio: 'Herança' } as Record<
    string,
    string
  >,
  convite: 'Toque no seu caso e escolha o horário',
  outros: 'Outros assuntos',
} as const;

/** Resumo de "Sobre" na página inicial. O texto inteiro mora na aba dela. */
export const sobreResumo =
  'Construí minha carreira alicerçada na premissa de ouvir antes de peticionar. Para mim, cada caso não é apenas um processo, mas uma vida que precisa de suporte.';

/**
 * A equipe, na ordem em que aparece na aba. As fotos moram em public/equipe/ com o
 * `id` de cada uma (npm run equipe). `oab` só aparece quando está preenchido.
 */
export interface PessoaEquipe {
  id: 'quesia' | 'patricia' | 'vanessa';
  nome: string;
  funcao: string;
  oab: string | null;
}

export const equipe = {
  pessoas: [
    { id: 'quesia', nome: 'Dra. Quesia Constâncio', funcao: 'Advogada', oab: site.oab },
    // CONFIRMAR: número da OAB
    { id: 'patricia', nome: 'Dra. Patricia Becker', funcao: 'Advogada', oab: null },
    // CONFIRMAR: função no escritório
    { id: 'vanessa', nome: 'Vanessa Oliveira', funcao: 'Equipe do escritório', oab: null },
  ] as PessoaEquipe[],
  /** Da esquerda para a direita na foto das três juntas */
  naFoto: ['patricia', 'vanessa', 'quesia'] as PessoaEquipe['id'][],
  /** Bloco da página inicial */
  resumo: 'Três pessoas prontas para ouvir o seu caso, no escritório em Pedro do Rio ou online.',
  /** Fecho da aba: onde encontrar */
  modos: [
    { titulo: 'Presencial', detalhe: `${site.endereco.linha1}, ${site.endereco.linha2}` },
    { titulo: 'Online', detalhe: 'Por videochamada e WhatsApp, para todo o Brasil' },
  ],
} as const;

/**
 * Cálculo da aposentadoria. A conta mora em src/lib/previdencia.ts.
 *
 * `valores` muda todo começo de ano, quando saem o salário mínimo e o teto novos
 * do INSS. Trocar os três juntos: a tela sempre diz de que ano eles são.
 */
export const calculo = {
  valores: { ano: 2026, piso: 1621, teto: 8475.55 },
  conferidoEm: 'dezembro de 2026',
  regras: {
    adquirido: {
      nome: 'Direito adquirido',
      explica: 'Os requisitos antigos já estavam cumpridos em 13/11/2019 e continuam valendo.',
    },
    pontos: {
      nome: 'Regra dos pontos',
      explica: 'Soma a idade com o tempo de contribuição. O total exigido sobe 1 ponto por ano.',
    },
    progressiva: {
      nome: 'Idade mínima progressiva',
      explica: 'Pede tempo de contribuição e uma idade mínima que sobe 6 meses por ano.',
    },
    pedagio50: {
      nome: 'Pedágio de 50%',
      explica:
        'Sem idade mínima. Só para quem estava a menos de 2 anos de se aposentar em 13/11/2019: completa o que faltava e mais metade.',
    },
    pedagio100: {
      nome: 'Pedágio de 100%',
      explica:
        'Completa o que faltava em 13/11/2019 e mais outro tanto igual. Em troca, o valor é a média inteira dos salários.',
    },
    idade: {
      nome: 'Aposentadoria por idade',
      explica: 'Para quem tem ao menos 15 anos de contribuição e completa a idade.',
    },
    geral: {
      nome: 'Regra geral',
      explica: 'É a regra de quem começou a contribuir depois de 13/11/2019.',
    },
  },
  /**
   * Quanto a pessoa sabe do próprio tempo. Muita gente só sabe por alto, e mesmo quem
   * sabe ao certo pode ter período que o INSS mostra no cadastro e depois não aceita:
   * em todos os casos o resultado diz o que falta conferir.
   */
  certeza: [
    {
      id: 'sei',
      rotulo: 'Ao certo',
      titulo: 'O tempo que vale',
      conferir: 'Um período pode aparecer no cadastro do INSS e não contar na hora do pedido.',
    },
    {
      id: 'alto',
      rotulo: 'Por alto',
      titulo: 'O tempo exato',
      conferir: 'Cada mês a mais ou a menos muda a data.',
    },
    {
      id: 'naosei',
      rotulo: 'Não sei',
      titulo: 'O seu tempo',
      conferir: 'Quanto você já tem de contribuição, período por período.',
    },
  ],
  /** Casos que mudam a contagem do tempo. O rótulo vai também na mensagem do WhatsApp. */
  situacoes: [
    {
      id: 'mei',
      rotulo: 'Período como MEI',
      conferir: 'Pode precisar de complementação para valer em todas as regras.',
    },
    {
      id: 'minimo',
      rotulo: 'Mês com menos de um salário mínimo',
      conferir: 'Pode não contar até ser acertado.',
    },
    {
      id: 'semregistro',
      rotulo: 'Trabalho sem registro',
      conferir: 'Só entra na conta depois de comprovado.',
    },
    {
      id: 'rural',
      rotulo: 'Trabalho na roça',
      conferir: 'Pode somar, com provas e regras próprias.',
    },
    {
      id: 'risco',
      rotulo: 'Trabalho insalubre ou de risco',
      conferir: 'Pode ter regra própria ou aumentar o tempo.',
    },
    {
      id: 'publico',
      rotulo: 'Serviço público',
      conferir: 'Para somar aqui, pode depender de certidão do órgão.',
    },
  ],
  conferencia:
    'Essa conferência é feita no planejamento previdenciário, com os seus documentos.',
  botao: 'Continuar no WhatsApp',
  botaoNota: 'O resumo já vai pronto. Você lê e envia.',
  aviso:
    'Esta é uma pré-simulação informativa, feita com o que você digitou. Não é consulta jurídica nem garante o benefício: quem reconhece o direito é o INSS, e o histórico de cada pessoa pode mudar a conta.',
  privacidade:
    'A conta é feita no seu aparelho. A advogada só recebe o que você enviar pelo WhatsApp.',
  foraDaConta: [
    'Professor da educação básica',
    'Trabalho com risco ou insalubridade',
    'Pessoa com deficiência',
    'Trabalhador rural',
    'Servidor público',
    'BPC LOAS, auxílio por incapacidade e pensão',
  ],
  /** Só o nome das fontes, sem link: a página não manda ninguém para fora daqui */
  fontes: 'a Emenda Constitucional 103/2019 e a tabela do INSS para 2027',
} as const;

/**
 * Ícone de cada área nas opções do agendamento. Traço fino de 1,5, mesmo
 * desenho dos cartões de área, para não destoar do resto do site.
 */
export const iconeArea: Record<string, string> = {
  /* escudo com visto: o benefício que protege */
  'Previdenciário':
    'M12 3c3.5 2.2 6.8 2.6 9 2.6 0 7.8-3.4 13-9 15.4C6.4 18.6 3 13.4 3 5.6c2.2 0 5.5-.4 9-2.6Zm-3 9.2 2.2 2.2L15 10.6',
  /* casa */
  'Imobiliário': 'M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M9.8 20v-6h4.4v6',
  /* geração que se ramifica */
  'Sucessório':
    'M12 4.5a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2ZM5.5 14.3a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8Zm13 0a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8ZM12 9.7v3m0 0-4.6 2.6M12 12.7l4.6 2.6',
  /* parecer em folha timbrada */
  'Consultoria jurídica':
    'M6.6 3.6h7.5l3.9 3.9v12.9H6.6V3.6Zm7.5 0v3.9h3.9M9.6 12.2h5.2m-5.2 3.5h5.2',
  /* organograma da holding */
  'Holding familiar':
    'M9.2 3.6h5.6v3.4H9.2zM3.6 14.9h5.6v3.4H3.6zM14.8 14.9h5.6v3.4h-5.6zM12 7v3.9M6.4 14.9v-4h11.2v4',
  /* maleta de trabalho */
  'Trabalhista':
    'M9.2 6.8V5.7A1.7 1.7 0 0 1 10.9 4h2.2a1.7 1.7 0 0 1 1.7 1.7v1.1M4.5 8.5A1.7 1.7 0 0 1 6.2 6.8h11.6a1.7 1.7 0 0 1 1.7 1.7v9.8a1.7 1.7 0 0 1-1.7 1.7H6.2a1.7 1.7 0 0 1-1.7-1.7V8.5Zm0 4.3h15',
  /* recibo com valores */
  'Tributário':
    'M6.8 3.8h10.4v16.4l-2.1-1.3-2.1 1.3-2.1-1.3-2.1 1.3-2-1.3V3.8Zm2.6 4.4h5.2m-5.2 3.6h5.2m-5.2 3.6h3.2',
  /* pergunta em aberto */
  'Outro assunto':
    'M12 3.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4Zm-1.85 6.05a1.85 1.85 0 1 1 2.6 1.7c-.5.3-.75.7-.75 1.25v.5m0 2.6h.01',
};

/** Assuntos de cada área, para o segundo filtro do agendamento. */
export const assuntosPorArea: Record<string, string[]> = Object.fromEntries([
  ...areas.map((a) => [a.tituloCurto, [...a.topicos, `Outro tema de ${a.tituloCurto}`]]),
  ...servicosExtras.itens.map((s) => [
    s.tituloCurto,
    [...s.topicos, `Outro tema de ${s.tituloCurto}`],
  ]),
  ...areasSoAgenda.map((a) => [
    a.tituloCurto,
    [...a.topicos, `Outro tema de ${a.tituloCurto}`],
  ]),
  ['Outro assunto', []],
]);

export const preAgendamento = {
  titulo: 'Agendamento',
  intro:
    'Escolha a área, o tipo de atendimento e o melhor horário. O pedido entra direto na agenda do escritório e a advogada confirma com você.',
  /* As três frentes principais primeiro, depois as complementares */
  areas: [
    ...areas.map((a) => a.tituloCurto),
    ...servicosExtras.itens.map((s) => s.tituloCurto),
    ...areasSoAgenda.map((a) => a.tituloCurto),
    'Outro assunto',
  ],
  modalidades: [
    'Presencial em Pedro do Rio',
    'Online',
    'Qualquer uma das opções',
  ],
  aviso:
    'Seus dados ficam guardados apenas para este atendimento e não são compartilhados com terceiros.',
} as const;

/**
 * Passo do valor da consulta, exibido antes dos dados pessoais.
 * Quem responde "não" recebe os caminhos de atendimento gratuito em vez do
 * formulário, para não ocupar um horário pago sem querer.
 */
export const honorarios = {
  valor: 'R$ 150',
  pergunta: 'A consulta particular custa R$ 150. Podemos seguir?',
  texto:
    'É uma hora de atendimento com a advogada, com análise dos seus documentos e orientação sobre os próximos passos. O pagamento é combinado direto com ela.',
  opcaoSim: 'Sim, entendo o valor do serviço especializado.',
  opcaoNao: 'Não, estou buscando apenas orientações gratuitas.',
  recusaTitulo: 'Sem problema, aqui vão os caminhos gratuitos',
  recusaTexto:
    'Para atendimento sem custo, procure a Defensoria Pública ou o serviço de assistência judiciária da OAB. Se mudar de ideia e quiser a consulta particular, é só voltar e escolher a primeira opção.',
  recusaLinks: [
    { rotulo: 'Defensoria Pública do Rio de Janeiro', href: 'https://www.defensoria.rj.def.br/' },
    { rotulo: 'OAB Petrópolis', href: 'https://www.oabpetropolis.org.br/' },
  ],
} as const;

export const contato = {
  headline: 'Vamos conversar sobre o seu caso?',
  texto:
    'O atendimento é humano do primeiro ao último contato. Escolha um horário na agenda ou visite o escritório em Pedro\u00a0do\u00a0Rio.',
} as const;
