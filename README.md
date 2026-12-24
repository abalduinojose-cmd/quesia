# Quesia Constâncio Advocacia · site

https://quesiaconstancio.com.br

Site estático (Astro 5 + Tailwind CSS v4) com agendamento e painel ligados ao
Supabase. Cada assunto tem a sua página, e as páginas funcionam como abas: menu em
cima no computador, barra de abas embaixo no celular.

| Aba                 | Endereço                   | O que tem                                             |
| ------------------- | -------------------------- | ----------------------------------------------------- |
| Início              | `/`                        | capa, temas em pasta, prévia do cálculo, avaliações, equipe |
| Áreas               | `/areas/`                  | todos os temas, cada um já leva ao agendamento        |
| Cálculo INSS        | `/calculo-previdenciario/` | pré-simulação da aposentadoria, que segue no WhatsApp |
| Sobre               | `/sobre/`                  | a advogada, formação, como funciona, Instagram        |
| Equipe              | `/equipe/`                 | quem trabalha no escritório                           |
| Contato             | `/contato/`                | endereço, mapa, canais e perguntas frequentes         |
| Agendar             | `/agendar/`                | o formulário, em cinco passos                         |
| Termos e privacidade | `/termos/`, `/privacidade/` | só no rodapé                                        |
| Painel da equipe    | `/admin/`                  | fora do menu, pede login                              |
| Anúncio             | `/precatorios/`            | fora do menu e do Google, só para campanha            |

Os links de quando o site era uma página só (`/#agendamento`, `/#sobre`...) levam
sozinhos para a aba certa.

## Comandos

```bash
npm install          # dependências
npm run dev          # desenvolvimento na porta 5206
npm run check        # confere os tipos
npm run teste:inss   # confere a conta da aposentadoria (rode sempre que mexer nela)
npm run build        # gera o site em docs/ e fecha a política de segurança
```

As imagens têm scripts próprios: `npm run fonts | logo | fotos | equipe | video | og | reels | fachada`,
ou `npm run assets` para todas. Os originais ficam em `src-assets/`. Specs ficam em
`design/specs/`, nunca em `docs/`, que o build limpa.

## Publicar

```bash
npm run build
git add <arquivos que mudaram> docs
git commit
git push
```

A Action **Publicar site** entrega a pasta `docs/` ao GitHub Pages.

- Liste os arquivos no `git add`. Nada de `git add -A`: este repositório é público.
- O domínio principal é `quesiaconstancio.com.br`; o `www` redireciona para ele. O
  arquivo `public/CNAME` viaja no build de propósito: sem ele um deploy pode apagar
  o domínio nas configurações do repositório.
- `public/.nojekyll` é obrigatório, e em Settings → Pages a origem é **GitHub Actions**.

## Link de agendamento

https://quesiaconstancio.com.br/agendar/

É o link para mandar por mensagem. Aceita a área e o tema já escolhidos:
`/agendar/?area=Sucessório&assunto=Inventário judicial e extrajudicial`. O
painel tem um botão que copia o endereço.

## Equipe

- Nomes, funções e a ordem ficam em `equipe`, no `src/content/data.ts`. O número da OAB
  só aparece quando está preenchido.
- As fotos ficam em `src-assets/equipe/`: a das três juntas e, de cada uma, o
  retrato solto do fundo (`-solta.webp`), que é o que vai para a capa da aba. Trocou
  alguma, `npm run equipe`.

## Cálculo da aposentadoria

- A conta inteira está em `src/lib/previdencia.ts`, sem nada de tela. A tela é
  `src/components/calculo/Calculadora.astro`.
- Fontes: Emenda Constitucional 103/2019 (artigos 3º, 15 a 20 e 26) e a tabela do
  INSS para 2026 a 2033, conferida em dezembro de 2026.
- `npm run teste:inss` compara com casos conhecidos e com uma segunda conta, feita de
  outro jeito, em centenas de casos sorteados.
- **Todo janeiro** muda o piso e o teto do INSS: `calculo.valores`, em
  `src/content/data.ts`. Os pontos e as idades sobem sozinhos.
- Ficam de fora, e a página avisa: professor, atividade especial, pessoa com
  deficiência, trabalhador rural, servidor público e benefícios que não são
  aposentadoria.
- É uma **pré-simulação**: mostra a estimativa, o que falta conferir e termina no
  WhatsApp da advogada, com as respostas já escritas na mensagem. Não leva ao
  simulador do INSS: o tempo que o cadastro mostra pode não valer na hora do pedido.
- Quem não sabe o tempo de contribuição também chega ao fim: aí a conta é só pela
  idade.
- Os textos de "O que falta conferir" ficam em `calculo.certeza` e `calculo.situacoes`,
  em `src/content/data.ts`.
- Nada do que a pessoa digita sai do aparelho, a não ser na mensagem que ela envia.

## Banco de dados (Supabase)

| Tabela         | Guarda                                     | Quem lê          | Quem escreve                     |
| -------------- | ------------------------------------------ | ---------------- | -------------------------------- |
| `agenda`       | horários da semana, bloqueios, antecedência | o site           | só a equipe                      |
| `agendamentos` | os pedidos e as fichas                     | só a equipe      | o site cria, só a equipe altera  |
| `equipe`       | quem pode entrar no painel                 | cada um, a sua   | só pelo SQL Editor               |

Para montar do zero: criar o projeto, colar `supabase.sql` inteiro no SQL Editor
(há uma linha para editar, com o e-mail de quem entra no painel; pode rodar quantas
vezes quiser), criar o usuário em Authentication → Users, desligar o cadastro
público e copiar `.env.example` para `.env` com a URL e a chave `anon`. Ela é
pública por natureza; a `service_role` nunca entra neste projeto.

O plano grátis pausa o banco depois de 7 dias sem uso. A Action **Manter o banco
acordado** faz uma consulta por dia para isso não acontecer. O GitHub desliga essa
rotina se o repositório ficar 60 dias sem movimento: se o agendamento parar, olhe
primeiro em Actions.

## Painel

https://quesiaconstancio.com.br/admin/ com o e-mail e a senha criados no Supabase.
Para trocar a senha: Supabase → Authentication → Users.

- **Calendário**: o mês, com o que está livre, marcado e bloqueado.
- **Cadastros**: pedidos que chegaram e atendimentos marcados.
- **Grade fixa**: os horários que se repetem toda semana.
- **Ajustes**: antecedência mínima e quantos dias mostrar.

Sem as chaves no `.env`, o mesmo endereço abre um painel de demonstração, que só
guarda dados no navegador.

## Regras da casa

- Todo texto do site mora em `src/content/data.ts`.
- Animações e vídeo não dependem de `prefers-reduced-motion`: muito Windows vem com
  as animações desligadas, e o site parecia parado. As entradas andam com a rolagem,
  em CSS (`animation-timeline: view()`), e onde não há suporte entra um observador.
- React só no agendamento e no funil de precatórios. O resto é Astro com scripts
  pequenos, para a página inicial abrir rápido no celular.
- Botões levam ao agendamento. WhatsApp, só no rodapé e no fim da pré-simulação.
- Publicidade da advocacia (Provimento 205/2021): sem promessa de resultado nem de
  prazo, e a simulação sempre se apresenta como informativa.

## Para confirmar com a advogada

- [ ] OAB/RJ 237.540 (fonte: Previdenciarista).
- [ ] **Equipe**: número da OAB da Dra. Patricia Becker, grafia dos nomes e a função de
      cada uma.
- [ ] **Termos de uso** (`/termos/`): ler e aprovar o texto.
- [ ] **Pré-simulação da aposentadoria**: aprovar as frases de "O que falta conferir" e a
      mensagem que chega no WhatsApp.
- [ ] **Avaliações no site** e **valor da consulta (R$ 150)** no passo 4 do
      agendamento: os dois estão no ar a pedido, e o Provimento 205/2021 tem
      restrições sobre os dois assuntos. Para desligar as avaliações,
      `avaliacoes.exibir = false`; para o valor, o passo 3 em `Agendamento.tsx`.
- [ ] E-mail profissional: `site.email` está vazio e o bloco só aparece preenchido.
- [ ] Facebook: o perfil do site não é o mesmo que aparece no Google.
- [x] Endereço: Estrada União e Indústria, 19.328, sobreloja, Pedro do Rio.

## Estrutura

```
src/
├── content/data.ts          todo o texto, tipado
├── layouts/                 BaseLayout (SEO, segurança, fontes) · SiteLayout (abas)
├── pages/                   uma por aba, mais admin, precatorios, privacidade e termos
├── components/
│   ├── nav/                 Navbar (topo) · Doca (abas do celular)
│   ├── capa/                Hero (início) · CapaPagina (demais abas) · Selo
│   ├── sections/            os blocos das páginas
│   ├── calculo/             PreviaCalculo (início) · Calculadora
│   ├── equipe/              Friso (as três na capa) · NoEscritorio · FotoGrupo
│   ├── agendamento/         Agenda (moldura) · Agendamento.tsx (os cinco passos)
│   ├── admin/               painel da equipe
│   └── precatorios/         funil da página de anúncio
├── lib/                     previdencia · supabase · grade · rolagem · dobras · schema
└── styles/                  global (base) · secoes (abas) · calculo
scripts/                     imagens, testar-previdencia e csp
supabase.sql                 estrutura e segurança do banco
```
