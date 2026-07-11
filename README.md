# UdiRooms

O **UdiRooms** é um MVP de uma plataforma de moradia voltada à comunidade da Universidade Federal de Uberlândia (UFU). A proposta é reunir, em um único ambiente, estudantes que procuram um lugar para morar, moradores de repúblicas com vagas disponíveis e proprietários que alugam para o público universitário.

Este repositório contém um **protótipo navegável**, criado para validar a proposta de valor, a compreensão das telas e o interesse dos usuários. Os dados, perfis, anúncios e conversas exibidos são simulados e não representam uma plataforma em produção.

![Logo do UdiRooms](public/Logo-cropped.png)

## O problema

A mobilidade promovida pelo ENEM e pelo SISU faz com que muitos estudantes cheguem a Uberlândia sem conhecer a cidade ou ter uma rede local de apoio. Nesse momento, a procura por moradia costuma acontecer em grupos de WhatsApp e Facebook, com informações fragmentadas, anúncios desatualizados e poucos critérios para comparação.

Essa informalidade dificulta encontrar imóveis próximos aos campi, entender custos e comodidades e avaliar a compatibilidade com outros moradores. Calouros e estudantes migrantes também ficam mais expostos a golpes, moradias precárias e decisões tomadas sob pressão, com possíveis impactos financeiros, acadêmicos e emocionais.

## Proposta de valor

O UdiRooms busca tornar a procura por moradia universitária mais simples, centralizada e confiável. No protótipo, o usuário pode explorar anúncios contextualizados para Uberlândia, filtrar opções de acordo com suas necessidades, conhecer perfis de possíveis moradores, administrar vagas e simular o contato entre interessados e anunciantes.

## Público-alvo

- **Calouros e estudantes migrantes:** procuram uma moradia segura, compatível com seu perfil e próxima à universidade.
- **Veteranos e moradores de repúblicas:** precisam divulgar vagas ociosas e encontrar novos moradores.
- **Proprietários:** desejam anunciar imóveis para o nicho de moradia universitária da UFU.

## O que o MVP permite avaliar

O protótipo reproduz a jornada principal planejada para a plataforma:

- página inicial com proposta de valor, busca geral e anúncios em destaque;
- cadastro e login simulados;
- busca por campus, tipo de vaga, preço, comodidades e perfil da casa;
- perfil acadêmico e preferências de estilo de vida;
- painel de anúncios com status, visualizações e ações de edição ou pausa;
- criação de anúncio direcionada ao formulário de validação;
- caixa de mensagens e conversa simulada;
- navegação responsiva para computadores e dispositivos móveis;
- coleta de feedback por meio de formulário externo.

## Hipóteses de validação

O MVP foi construído para observar se:

1. o usuário entende rapidamente que o UdiRooms é uma plataforma de moradia para estudantes da UFU;
2. estudantes conseguem localizar e combinar filtros relevantes sem dificuldade;
3. preço, localização, tipo de vaga e comodidades são compreendidos diretamente nos cards;
4. perfis e informações de estilo de vida ajudam a avaliar a compatibilidade de convivência;
5. estudantes demonstram interesse em conversar com anunciantes;
6. veteranos e proprietários demonstram interesse em publicar uma vaga.

Cliques em ações como **Criar novo anúncio**, **Mensagens**, **Entrar** e **Cadastrar** são usados como sinais de intenção e levam ao formulário de feedback do teste.

## Limitações atuais

Esta versão é intencionalmente limitada ao teste de experiência e interesse. Ainda não há:

- autenticação ou contas persistidas;
- banco de dados e API próprios;
- cadastro, edição ou exclusão real de anúncios;
- envio real de mensagens;
- verificação de vínculo com a UFU ou de anunciantes;
- sistema de favoritos, visitas ou notificações;
- validação dos imóveis e das identidades exibidas;
- integração com mapas, pagamentos ou contratos.

Os anúncios, métricas, perfis e conversas estão definidos localmente no front-end. Algumas ações encaminham o participante para um Google Forms usado na validação do MVP.

## Tecnologias

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- ESLint

## Como executar

### Pré-requisitos

- Node.js 20.9 ou superior
- npm

### Instalação

```bash
git clone <URL_DO_REPOSITORIO>
cd udirooms
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Outros comandos

```bash
npm run lint   # verifica a qualidade do código
npm run build  # gera a versão de produção
npm run start  # executa a versão de produção após o build
```

## Estrutura do projeto

```text
udirooms/
├── public/                    # logotipo e recursos estáticos
├── src/
│   ├── app/
│   │   ├── globals.css       # estilos globais e configuração visual
│   │   ├── layout.tsx        # layout e metadados da aplicação
│   │   └── page.tsx          # telas, componentes e interações do MVP
│   └── data/
│       └── udirooms-seed.json # dados demonstrativos de anúncios
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Roteiro sugerido para o teste

1. Observe a página inicial e explique, com suas palavras, qual problema a plataforma resolve.
2. Procure uma moradia usando mais de um filtro.
3. Avalie se os anúncios apresentam informações suficientes para uma primeira decisão.
4. Abra o perfil e observe as informações de compatibilidade.
5. Visite as áreas **Meus Anúncios** e **Mensagens**.
6. Tente criar um anúncio ou iniciar uma interação.
7. Envie suas impressões pelo formulário exibido no protótipo.

## Próximos passos

Após a validação das hipóteses, a evolução natural do produto inclui persistência de dados, autenticação, publicação real de anúncios, chat, favoritos, mecanismos de verificação e moderação, além de testes com estudantes, moradores de repúblicas e proprietários.

## Contexto acadêmico

O projeto foi desenvolvido como trabalho da disciplina de **Empreendedorismo da UFU**. O recorte do MVP e seu roteiro de avaliação foram definidos a partir dos materiais do projeto sobre problema, propósito, público-alvo e apresentação da solução.

## Aviso

O UdiRooms não possui vínculo institucional oficial com a Universidade Federal de Uberlândia. Esta versão tem finalidade exclusivamente acadêmica e de validação.
