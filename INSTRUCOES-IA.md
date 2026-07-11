# UdiRooms — Instruções para IA

Este documento orienta assistentes de IA que realizarem manutenção ou evolução no **UdiRooms**. Antes de alterar o projeto, leia também `AGENTS.md` e `README.md`.

## Visão do produto

O UdiRooms é um MVP acadêmico de uma plataforma de moradia para a comunidade da Universidade Federal de Uberlândia (UFU). Ele busca centralizar a conexão entre:

- calouros e estudantes migrantes procurando moradia;
- veteranos e moradores de repúblicas com vagas disponíveis;
- proprietários interessados no público universitário.

O problema central é a busca fragmentada e informal em grupos de WhatsApp e Facebook, que dificulta comparar opções e aumenta a exposição a informações desatualizadas, moradias inadequadas e golpes.

## Objetivo desta versão

O projeto atual é um **protótipo navegável para validação**, não uma aplicação em produção. Seu objetivo é testar:

- se a proposta de valor é compreendida rapidamente;
- se os usuários encontram e combinam os filtros relevantes;
- se preço, localização e comodidades ficam claros nos anúncios;
- se informações de perfil ajudam a avaliar a convivência;
- se há intenção de publicar anúncios ou conversar com anunciantes.

Não apresente dados simulados como reais nem sugira que imóveis, identidades ou vínculos com a UFU já são verificados.

## Stack

- Next.js 16 com App Router;
- React 19;
- TypeScript;
- Tailwind CSS 4;
- ESLint.

Consulte a documentação local indicada em `AGENTS.md` antes de alterar APIs ou convenções do Next.js.

## Estado atual

A aplicação está concentrada em uma página cliente e oferece cinco visualizações navegáveis:

1. **Início:** proposta de valor, busca geral e anúncios em destaque;
2. **Buscar:** resultados mockados e filtros combináveis;
3. **Meu Perfil:** perfil acadêmico, estilo de vida e métricas simuladas;
4. **Meus Anúncios:** listagem, status e controles demonstrativos;
5. **Mensagens:** contatos e conversa simulada.

Também existem modais de login, cadastro e instruções do teste. As principais ações de conversão encaminham ao Google Forms definido em `FORM_URL`.

## Limitações que devem permanecer explícitas

Até que uma tarefa determine o contrário, considere que não existem:

- autenticação ou persistência de sessão;
- backend, API ou banco de dados;
- publicação e edição reais de anúncios;
- chat ou envio real de mensagens;
- verificação de estudantes, anunciantes ou imóveis;
- pagamentos, contratos ou integração com mapas.

Não implemente uma simulação de segurança que possa ser confundida com verificação real.

## Regras de desenvolvimento

- Preserve a navegação pública; login não deve ser obrigatório para explorar o MVP.
- Mantenha o foco no teste de usabilidade e intenção do usuário.
- Prefira alterações pequenas, claras e compatíveis com o escopo solicitado.
- Preserve a identidade visual existente, especialmente o azul `#121152` e o logotipo oficial do projeto.
- Mantenha a interface e os textos em português do Brasil.
- Use exemplos coerentes com Uberlândia e os campi Santa Mônica, Umuarama e Glória.
- Identifique claramente conteúdos, métricas e interações simulados.
- Preserve a responsividade e valide as alterações em telas móveis e desktop.
- Use elementos HTML semânticos, rótulos acessíveis e navegação por teclado.
- Evite dependências novas quando React, Next.js ou CSS resolverem a necessidade adequadamente.
- Não adicione serviços externos, coleta de dados ou credenciais sem solicitação explícita.
- Ao transformar uma interação simulada em funcional, atualize também o README e esta documentação.

## Dados e conteúdo

Os dados demonstrativos estão atualmente em dois lugares:

- constantes dentro de `src/app/page.tsx`, usadas pela interface;
- `src/data/udirooms-seed.json`, mantido como conjunto inicial de anúncios.

Ao alterar anúncios ou filtros, mantenha coerência entre preço, campus, bairro, tipo de moradia, gênero da casa e comodidades. Não use informações pessoais reais sem autorização.

Se houver uma refatoração, priorize uma única fonte tipada para os mocks, evitando duplicação entre o componente e o arquivo JSON.

## Direção visual

- aparência clara, moderna e acolhedora;
- proposta de valor e busca visíveis logo no primeiro acesso;
- cards com preço, localização, tipo e comodidades fáceis de examinar;
- ações primárias com hierarquia visual consistente;
- experiência mobile tão completa quanto a versão desktop;
- feedback visível para filtros, modais e ações interativas.

## Arquivos principais

- `src/app/page.tsx`: telas, componentes, dados em uso e interações do protótipo;
- `src/app/layout.tsx`: layout raiz e metadados;
- `src/app/globals.css`: estilos globais e configuração do Tailwind;
- `src/data/udirooms-seed.json`: conjunto demonstrativo de anúncios;
- `public/Logo-cropped.png`: logotipo usado na interface;
- `next.config.ts`: configuração do Next.js, incluindo imagens remotas;
- `README.md`: visão pública, execução, escopo e limitações do MVP.

## Validação antes de concluir

Execute, no mínimo:

```bash
npm run lint
npm run build
```

Para mudanças visuais ou de interação, confira também:

- navegação entre todas as cinco áreas;
- filtros de busca isolados e combinados;
- abertura e fechamento dos modais;
- links para o formulário de feedback;
- layout em larguras mobile e desktop;
- ausência de erros no console do navegador.

Se algum comando não puder ser executado, registre isso claramente na entrega.

## Evolução sugerida

Siga esta ordem apenas quando ela estiver dentro do pedido atual:

1. separar as telas e componentes reutilizáveis de `page.tsx`;
2. consolidar e tipar os dados mockados;
3. criar uma página de detalhes do anúncio;
4. aprimorar a instrumentação do teste de usabilidade;
5. validar as hipóteses com usuários reais;
6. somente depois da validação, planejar autenticação, backend, moderação e persistência.

## Restrições de comunicação

- Não declare vínculo institucional oficial com a UFU.
- Não descreva o protótipo como um serviço disponível ou seguro para transações reais.
- Não prometa que anúncios são verificados enquanto essa funcionalidade não existir.
- Mantenha visível a finalidade acadêmica e de validação do projeto.
