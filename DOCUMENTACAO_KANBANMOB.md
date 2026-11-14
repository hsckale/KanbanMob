# PROJETO DE DESENVOLVIMENTO MOBILE

## KanbanMob

**Grupo/Alunos:** [Preencher com os integrantes do projeto]  
**Orientador:** [Preencher]  
**Instituição:** [Preencher]  
**Curso:** [Preencher]  
**Período:** [Preencher]

## 1. RESUMO

Este projeto apresenta o KanbanMob, uma aplicação multiplataforma para organizar tarefas em quadros Kanban compartilhados. A plataforma permite criar e editar quadros, cadastrar tarefas e acompanhá-las em três etapas — A fazer, Em andamento e Concluído. A autenticação é realizada por e-mail e senha, e os dados são sincronizados em tempo real com o Firebase. Proprietários podem convidar outras pessoas como editoras ou visualizadoras, enquanto regras do Cloud Firestore controlam o acesso de acordo com a permissão concedida. Desenvolvido com Angular, Ionic e TypeScript, o sistema busca oferecer uma experiência direta para o acompanhamento colaborativo do trabalho em diferentes dispositivos. A versão documentada contempla os recursos encontrados no código do projeto; funcionalidades não implementadas são identificadas como fora do escopo atual.

**Palavras-chave:** Aplicativo móvel, Kanban, Gestão de tarefas, Angular, Ionic, Firebase, Colaboração.

## 2. INTRODUÇÃO

### 2.1 Tema e Justificativa

O KanbanMob aborda a organização visual de tarefas e a colaboração em atividades compartilhadas. Quando tarefas são distribuídas entre anotações, mensagens e listas individuais, torna-se difícil identificar o que ainda precisa ser feito, o que está em andamento e o que foi concluído. A aplicação reúne essas informações em quadros acessíveis aos seus participantes.

A proposta utiliza uma interface compatível com a abordagem mobile do Ionic e uma base de código Angular. A sincronização em nuvem permite que membros autorizados acompanhem alterações no quadro sem depender de uma lista local isolada. Os níveis de acesso distinguem quem pode modificar o conteúdo e quem pode apenas consultá-lo.

### 2.2 Problema de Pesquisa

Como uma aplicação multiplataforma com quadros compartilhados e permissões diferenciadas pode facilitar a organização e o acompanhamento do progresso de tarefas por equipes?

### 2.2.1 Escopo: É / Não É / Faz / Não Faz

| O produto é | O produto não é |
|---|---|
| Uma aplicação para organizar tarefas em quadros com etapas de progresso. | Uma plataforma completa de gerenciamento de projetos com cronogramas e dependências. |
| Um espaço colaborativo compartilhado entre proprietário, editores e visualizadores. | Uma rede social ou serviço de mensagens instantâneas. |
| Uma aplicação web baseada em Angular e Ionic, preparada para uso em diferentes formatos de tela. | Um sistema de uso offline com sincronização posterior. |

| O produto faz | O produto não faz |
|---|---|
| Cria contas e autentica usuários por e-mail e senha. | Não oferece provedores de login social ou autenticação multifator no código atual. |
| Cria, edita e exclui quadros, respeitando as permissões definidas. | Não permite que um visualizador edite quadros ou tarefas. |
| Cria tarefas, altera sua etapa e as exclui. | Não oferece, atualmente, responsáveis por tarefa, prazos, prioridades, comentários ou anexos. |
| Envia convites para acesso como editor ou visualizador e permite aceitá-los pela conta de e-mail convidada. | Não possui chat, notificações push ou integração com calendários externos. |
| Atualiza os dados dos quadros em tempo real por meio do Cloud Firestore. | Não declara suporte a operação offline com gravação e sincronização garantida. |

### 2.2.2 Personas

As personas a seguir são perfis de referência derivados das funcionalidades implementadas, não resultados de entrevistas documentadas.

**Camila (proprietária do quadro)**  
**Perfil:** Coordena uma equipe pequena e precisa acompanhar entregas sem depender de planilhas individuais.  
**Necessidades:** Criar quadros, distribuir acesso, acompanhar tarefas e manter a equipe alinhada.  
**Uso do KanbanMob:** Cria um quadro, cadastra tarefas e convida integrantes com a permissão adequada. Como proprietária, pode excluir o quadro e gerenciar convites.

**Rafael (editor)**  
**Perfil:** Participa da execução do trabalho e precisa atualizar o andamento das atividades compartilhadas.  
**Necessidades:** Consultar o contexto do quadro, registrar tarefas e atualizar seu progresso.  
**Uso do KanbanMob:** Aceita um convite como editor e pode editar as informações do quadro e as tarefas.

**Luiza (visualizadora)**  
**Perfil:** Acompanha o progresso de um projeto sem ser responsável por alterar o planejamento.  
**Necessidades:** Consultar as etapas e o conteúdo das tarefas com acesso controlado.  
**Uso do KanbanMob:** Aceita um convite como visualizadora e consulta o quadro sem controles de edição.

### 2.2.3 Jornadas dos Usuários

**Jornada da Camila:** Camila cria sua conta, entra no KanbanMob e monta um quadro com nome e descrição. Adiciona tarefas à etapa inicial, convida Rafael como editor e Luiza como visualizadora. Conforme a equipe avança, acompanha as tarefas nas três colunas e pode editar os dados do quadro ou excluí-lo.

**Jornada do Rafael:** Rafael recebe um convite associado ao seu e-mail. Após entrar com a conta correspondente e aceitar o convite, acessa o quadro, cria tarefas ou move tarefas entre as etapas conforme o trabalho progride.

**Jornada da Luiza:** Luiza entra com a conta do e-mail convidado, aceita o acesso de visualização e consulta as tarefas e seus estados. A interface não apresenta ações de edição para essa permissão, e as regras do banco também restringem atualizações.

### 2.3 Objetivos

#### 2.3.1 Objetivo Geral

Desenvolver uma aplicação multiplataforma para organizar tarefas em quadros Kanban compartilhados, permitindo acompanhar seu progresso e controlar o acesso de cada participante.

#### 2.3.2 Objetivos Específicos

- Disponibilizar cadastro, login e saída de sessão por e-mail e senha.
- Permitir a criação, edição e exclusão de quadros conforme a permissão do usuário.
- Organizar tarefas nas etapas “A fazer”, “Em andamento” e “Concluído”.
- Compartilhar quadros por convites com os papéis de editor e visualizador.
- Sincronizar alterações e proteger operações por meio do Firebase Authentication e das regras do Cloud Firestore.

#### 2.3.3 Benefícios para a Sociedade e Relação com os ODS

O KanbanMob pode contribuir para tornar o acompanhamento de atividades mais transparente e reduzir a fragmentação de informações em equipes. A relação abaixo indica contribuições potenciais da proposta, não impactos sociais medidos pelo projeto:

- **ODS 8 — Trabalho Decente e Crescimento Econômico:** a organização compartilhada pode apoiar o planejamento e a coordenação do trabalho em equipes.
- **ODS 9 — Indústria, Inovação e Infraestrutura:** o projeto aplica tecnologias web e serviços em nuvem a uma necessidade cotidiana de organização.
- **ODS 12 — Consumo e Produção Responsáveis:** o uso de quadros digitais pode reduzir a dependência de listas e registros em papel.

## 3. FUNDAMENTAÇÃO TEÓRICA

O método Kanban representa o fluxo de trabalho por etapas visíveis e permite acompanhar o estado das tarefas. No KanbanMob, esse princípio é aplicado por meio de três estados: “A fazer”, “Em andamento” e “Concluído”. A representação facilita a consulta do trabalho pendente e do progresso, sem que a versão atual imponha um fluxo mais complexo, como limites de trabalho em andamento ou automações.

A aplicação utiliza desenvolvimento multiplataforma com Angular e Ionic. O Angular organiza a interface em componentes e serviços; o Ionic fornece elementos para a experiência de aplicação; e o Capacitor integra projetos web com recursos de plataformas nativas quando configurados. No estado atual do repositório, o aplicativo utiliza Firebase Authentication para identidade e Cloud Firestore para armazenamento e sincronização em tempo real.

O controle de acesso combina permissões apresentadas na interface com regras de segurança do Firestore. Essa separação é importante: ocultar controles na interface melhora a experiência, enquanto as regras no banco autorizam ou recusam as operações sobre os documentos.

## 4. METODOLOGIA

### 4.1 Tipo de Pesquisa

O trabalho caracteriza-se como desenvolvimento aplicado de software: parte de uma necessidade de organização de tarefas e materializa uma aplicação funcional. Esta documentação descreve o comportamento observável no repositório; não há registro nele de pesquisa com participantes, entrevistas ou avaliação formal de usabilidade.

### 4.2 Ferramentas e Tecnologias

| Tecnologia | Aplicação no projeto |
|---|---|
| TypeScript | Linguagem principal da aplicação. |
| Angular 22 | Componentes, serviços, injeção de dependências e rotas. |
| Ionic 9 | Componentes e estrutura da interface multiplataforma. |
| Capacitor 8 | Base para integração e empacotamento em plataformas nativas quando configuradas. |
| Firebase Authentication | Cadastro, login, observação do estado de autenticação e logout. |
| Cloud Firestore | Persistência, consultas, atualizações em tempo real e regras de acesso. |
| RxJS | Observação de mudanças no estado de autenticação. |
| Vitest e Angular Testing Utilities | Execução e estrutura dos testes automatizados existentes. |

### 4.3 Levantamento de Requisitos

Os requisitos abaixo refletem os recursos encontrados no código-fonte e nas regras de segurança.

#### Requisitos Funcionais (RF)

| Código | Requisito |
|---|---|
| RF01 | Permitir cadastro e autenticação de usuários por e-mail e senha. |
| RF02 | Permitir criar quadros com nome e descrição. |
| RF03 | Exibir os quadros aos quais o usuário autenticado tem acesso e atualizar a lista em tempo real. |
| RF04 | Permitir editar o nome e a descrição de um quadro a proprietários e editores. |
| RF05 | Permitir ao proprietário convidar um e-mail como editor ou visualizador. |
| RF06 | Permitir que a pessoa convidada aceite o convite usando a conta correspondente ao e-mail. |
| RF07 | Permitir criar tarefas e posicioná-las em uma das três etapas do fluxo. |
| RF08 | Permitir a proprietários e editores mover e excluir tarefas. |
| RF09 | Permitir ao proprietário excluir o quadro e os convites enviados por ele relacionados ao quadro. |
| RF10 | Restringir visualizadores à consulta do quadro e impedir operações não autorizadas pelas regras do Firestore. |

#### Requisitos Não Funcionais (RNF)

| Código | Requisito |
|---|---|
| RNF01 | Oferecer interface web responsiva baseada em Ionic e Angular. |
| RNF02 | Persistir e sincronizar dados dos quadros por meio do Cloud Firestore. |
| RNF03 | Aplicar autenticação gerenciada pelo Firebase Authentication. |
| RNF04 | Aplicar autorização no banco de dados por meio de regras do Cloud Firestore, além dos controles da interface. |
| RNF05 | Exibir estados de erro para operações comuns de autenticação e acesso a dados. |
| RNF06 | Manter tarefas incorporadas ao documento do quadro; limites de escala dessa estrutura não foram avaliados na documentação disponível. |

### 4.4 Cronograma de Atividades

O repositório não contém um cronograma acadêmico com datas. Para evitar atribuir datas ou estados não confirmados, as etapas são apresentadas sem previsão temporal:

| Etapa | Descrição | Situação observável |
|---|---|---|
| Estrutura da aplicação | Configuração de Angular, Ionic e Capacitor. | Presente no projeto. |
| Autenticação e persistência | Integração com Firebase Authentication e Cloud Firestore. | Implementadas no código. |
| Quadros e tarefas | Fluxo de criação e manutenção de quadros e tarefas. | Implementado no código. |
| Colaboração e permissões | Convites e papéis de proprietário, editor e visualizador. | Implementados no código e nas regras do Firestore. |
| Testes | Testes de componente da página inicial e do componente principal. | Arquivos de teste presentes; resultados de execução não registrados aqui. |
| Validação com usuários | Avaliação formal com participantes. | Não documentada no repositório. |

## 5. DESENVOLVIMENTO (RESULTADOS E DISCUSSÕES)

A aplicação é composta por uma página principal que concentra autenticação, lista de quadros, convites e o quadro selecionado. O serviço KanbanService reúne as operações de autenticação e persistência. A rota inicial redireciona para a página `home`, que é carregada sob demanda.

As tarefas são atualizadas de forma otimista na interface: a alteração é apresentada antes da confirmação do Firestore e revertida localmente caso a gravação falhe. Mensagens de erro são exibidas para informar problemas de autenticação ou permissão.

### 5.1 Interface e Prototipagem

A interface atualmente implementada inclui telas e estados para entrada e criação de conta, estado sem quadros, criação e edição de quadros, lista de convites, convite de membros, composição de tarefas e visualização das três colunas. As ações de edição são condicionadas à permissão do usuário.

O repositório consultado não contém arquivo ou link de protótipo externo, como um projeto Figma. Portanto, não se atribui ao projeto uma etapa de prototipagem ou validação visual externa que não esteja documentada.

### 5.2 Modelagem de Dados

O Cloud Firestore é um banco de documentos. As entidades abaixo descrevem a estrutura observada no código; não representam um banco relacional.

**Coleção `boards`**

| Campo | Descrição |
|---|---|
| `name`, `description` | Nome e descrição do quadro. |
| `ownerId`, `ownerEmail` | Identidade e e-mail do proprietário. |
| `members` | Mapa de UID para papel (`owner`, `editor` ou `viewer`). |
| `memberIds` | Lista de UIDs usada para consultar os quadros compartilhados com a pessoa. |
| `tasks` | Lista de tarefas com identificador, texto e estado (`todo`, `doing` ou `done`). |
| `updatedAt` | Instante da atualização mais recente do quadro ou das tarefas. |
| `updatedBy`, `updatedByEmail`, `detailsUpdatedAt` | Informações de auditoria da última alteração dos dados do quadro, quando disponíveis. |
| `lastInviteId` | Identificador usado durante a aceitação de um convite. |

**Coleção `boardInvites`**

Os documentos de convite contêm o identificador e nome do quadro, e-mail convidado, permissão (`editor` ou `viewer`), identidade e e-mail de quem convidou, estado do convite e data de criação. Na aceitação, são registrados o estado `accepted` e o UID de quem aceitou.

**Regras de acesso observadas**

- Pessoas autenticadas podem consultar quadros dos quais são membros.
- Proprietários e editores podem atualizar tarefas e informações do quadro.
- Somente o proprietário pode criar convites, excluir quadros e excluir convites enviados por ele.
- O convite só pode ser aceito por uma conta cujo e-mail corresponda ao destinatário.
- As regras do Firestore limitam alterações aos campos e operações previstos; a interface não é a única barreira de autorização.

### 5.3 Credenciais de Acesso de Demonstração

O repositório não disponibiliza contas de demonstração nem credenciais mockadas. O formulário permite criar uma conta de teste usando o Firebase configurado para o projeto. Não devem ser incluídas neste documento senhas ou credenciais reais. Para uma apresentação, recomenda-se criar contas e dados fictícios em um ambiente de demonstração separado do ambiente de produção.

### 5.4 Configuração do Firebase

O aplicativo inicializa os serviços Firebase quando os valores de configuração do ambiente estão preenchidos. As configurações de desenvolvimento e produção são mantidas em `src/environments/environment.ts` e `src/environments/environment.prod.ts`. O repositório contém identificadores de configuração Firebase; não se deve confundi-los com um mecanismo de autorização. A proteção dos dados depende também das regras do Cloud Firestore e da configuração correta do Firebase Authentication.

Antes de disponibilizar o sistema, é necessário revisar as regras de segurança, restringir os domínios autorizados no Firebase Authentication e validar o projeto em ambiente apropriado. Nenhuma credencial de demonstração ou dado de usuário deve ser inserido em documentação pública.

## 6. DOCUMENTAÇÃO TÉCNICA

### 6.1 Arquitetura Geral

O código organiza as responsabilidades em três partes principais:

| Componente | Responsabilidade |
|---|---|
| `HomePage` (`src/app/home/`) | Apresenta a interface, mantém o estado da sessão e coordena as ações de quadros, convites e tarefas. |
| `KanbanService` (`src/app/kanban.service.ts`) | Encapsula autenticação, consultas em tempo real, convites e gravações no Firestore. |
| `firebase.ts` e `src/environments/` | Inicializam Auth e Firestore a partir da configuração do ambiente. |
| `firestore.rules` | Valida no servidor quais operações cada usuário pode executar. |

A rota raiz redireciona para `/home`. O componente observa as alterações de autenticação e, quando há uma sessão válida, inicia observadores em tempo real para quadros e convites. As tarefas são armazenadas como uma lista no documento do quadro; convites são documentos separados.

### 6.2 Configuração e Execução Local

Pré-requisitos: Node.js e npm compatíveis com as dependências do projeto, acesso ao repositório e um projeto Firebase configurado com Authentication por e-mail/senha e Cloud Firestore.

Na pasta do projeto, instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm start
```

Antes de usar a aplicação, confirme a configuração Firebase nos arquivos `src/environments/environment.ts` e `src/environments/environment.prod.ts`. Os comandos adicionais definidos pelo projeto são:

| Comando | Finalidade |
|---|---|
| `npm run build` | Compilar a aplicação. |
| `npm test` | Executar os testes automatizados. |
| `npm run lint` | Executar a verificação de lint configurada. |

### 6.3 Modelo de Permissões

| Papel | Consultar quadro | Alterar dados e tarefas | Convidar pessoas | Excluir quadro |
|---|---:|---:|---:|---:|
| Proprietário | Sim | Sim | Sim | Sim |
| Editor | Sim | Sim | Não | Não |
| Visualizador | Sim | Não | Não | Não |

As regras de segurança em `firestore.rules` devem permanecer alinhadas com os papéis descritos acima. A configuração presente nos arquivos de ambiente identifica os serviços Firebase, mas não substitui autenticação, autorização nem regras de banco. Antes de publicar alterações, revise as regras e valide o acesso com contas de cada papel.

### 6.4 Limitações Técnicas Conhecidas

- As tarefas são salvas dentro do documento do quadro. O comportamento e os limites dessa estrutura em quadros com grande quantidade de tarefas não foram avaliados.
- A aplicação depende de conexão com os serviços Firebase para as operações documentadas; não há fluxo próprio de trabalho offline implementado.
- O código cria convites no Firestore, mas não implementa envio de e-mail nem notificações automáticas para avisar o destinatário.
- A configuração observada inclui um fluxo web. A presença de Capacitor não significa, por si só, que versões Android ou iOS foram compiladas ou publicadas.

## 7. DOCUMENTAÇÃO DE DESENVOLVIMENTO

### 7.1 Aspecto Geral

O KanbanMob é desenvolvido em TypeScript com Angular e Ionic. A página inicial concentra as interações do usuário, enquanto o serviço KanbanService concentra o acesso a Firebase Authentication e Cloud Firestore. As regras do Firestore complementam as verificações da interface e definem a autorização dos dados no servidor.

A estrutura principal do projeto é:

| Caminho | Conteúdo |
|---|---|
| `src/app/home/` | Página principal, template, estilos e testes da interface. |
| `src/app/kanban.service.ts` | Modelos e operações de autenticação, quadros, tarefas e convites. |
| `src/app/firebase.ts` | Inicialização dos serviços Firebase. |
| `src/environments/` | Configurações de desenvolvimento e produção. |
| `firestore.rules` | Regras de acesso ao banco de dados. |

Os testes existentes cobrem a criação do componente e alguns comportamentos da página, como criação, movimentação e exclusão otimista de tarefas, edição de quadro e acesso de visualizador. A existência desses testes não representa, por si só, uma validação de todos os fluxos ou uma execução recente da suíte.

### 7.2 Tempo Investido no Desenvolvimento

O repositório não contém apontamento de horas, timesheet ou registro confiável do tempo de trabalho por atividade. Para manter a informação correta, o total deve ser preenchido pela equipe com base nos registros reais do projeto.

| Atividade | Horas investidas |
|---|---:|
| Levantamento de requisitos e planejamento | [Preencher] |
| Implementação da interface | [Preencher] |
| Autenticação e integração com Firebase | [Preencher] |
| Quadros, tarefas, convites e permissões | [Preencher] |
| Testes e correções | [Preencher] |
| Documentação | [Preencher] |
| **Total** | **[Somar as horas registradas]** |

## 8. DOCUMENTAÇÃO DO USUÁRIO (MANUAL)

### 8.1 Criar Conta e Entrar

1. Abra o KanbanMob e informe seu e-mail e uma senha com pelo menos seis caracteres.
2. Se ainda não tiver uma conta, selecione **Primeira vez aqui? Criar conta** e envie o formulário.
3. Para uma conta existente, informe as mesmas credenciais e selecione **Entrar**.
4. Para encerrar a sessão, selecione **Sair** na barra superior.

O cadastro e o login dependem de o Firebase estar configurado e de o provedor de e-mail e senha estar habilitado no Firebase Authentication.

### 8.2 Criar e Organizar Quadros

1. Selecione **Novo quadro**.
2. Informe um nome. A descrição é opcional.
3. Selecione **Criar quadro**. O novo quadro aparecerá na lista lateral.
4. Para alterar nome ou descrição, abra o quadro e selecione **Editar**. Proprietários e editores podem realizar essa alteração.
5. Para excluir um quadro, selecione **Excluir quadro** e confirme. A exclusão não pode ser desfeita e está disponível somente ao proprietário.

### 8.3 Criar e Atualizar Tarefas

1. No quadro selecionado, informe o texto da tarefa.
2. Escolha uma etapa inicial: **A fazer**, **Em andamento** ou **Concluído**.
3. Selecione **Adicionar**.
4. Para atualizar uma tarefa existente, use o seletor de etapa exibido nela.
5. Para remover uma tarefa, selecione **Excluir** ao lado dela.

Essas ações estão disponíveis para proprietários e editores. Se uma gravação falhar, a alteração pode ser revertida na tela e uma mensagem de erro será exibida.

### 8.4 Compartilhar um Quadro

1. O proprietário abre o quadro e seleciona **Convidar pessoas**.
2. Informa o e-mail da pessoa e escolhe **Editor** ou **Visualizador**.
3. Seleciona **Criar convite**.
4. A pessoa convidada entra no KanbanMob usando uma conta com o mesmo e-mail e aceita o convite na seção **Convites recebidos**.

O KanbanMob registra o convite dentro da aplicação, mas não envia e-mail automaticamente. O proprietário precisa avisar a pessoa convidada por outro canal. Editores podem alterar quadros e tarefas; visualizadores podem apenas consultar o conteúdo.

### 8.5 Perguntas Frequentes (FAQ)

**Não consigo criar conta ou entrar. O que devo verificar?**  
Confira se o e-mail está correto, se a senha tem ao menos seis caracteres e se a autenticação por e-mail/senha está habilitada no projeto Firebase. Para uma conta já existente, use a opção **Entrar**.

**A tela informa que o Firebase ainda não está configurado.**  
Os valores de configuração precisam estar preenchidos nos arquivos de ambiente e corresponder a um projeto Firebase válido. A configuração deve ser feita pela equipe responsável pelo projeto.

**Não vejo nenhum quadro.**  
Crie um quadro ou confirme se entrou com a conta que recebeu o convite. Quadros compartilhados aparecem depois que o convite é aceito.

**O convite não aparece.**  
Confirme com quem convidou se o convite foi criado para o mesmo endereço de e-mail usado na conta. O convite não chega por e-mail automaticamente; entre na aplicação com essa conta e consulte **Convites recebidos**.

**Não consigo editar o quadro ou uma tarefa.**  
Visualizadores não podem editar. Peça ao proprietário para confirmar a permissão concedida. Mensagens de acesso negado também podem indicar uma configuração incorreta das regras do Firestore.

**Minha alteração desapareceu.**  
Verifique a conexão e tente novamente. Se o Firestore recusar a gravação, a interface restaura o estado anterior e apresenta uma mensagem de erro.

**É possível recuperar um quadro excluído?**  
Não pela aplicação. A exclusão é apresentada como irreversível e só pode ser executada pelo proprietário.

## 9. CONCLUSÃO

O KanbanMob implementa uma base funcional para organizar tarefas em quadros compartilhados. A aplicação reúne autenticação, sincronização em tempo real, três etapas de acompanhamento e permissões de acesso para proprietários, editores e visualizadores. A integração entre a interface Angular/Ionic e as regras do Cloud Firestore estabelece um fluxo colaborativo com autorização verificada também no banco de dados.

Como continuidade, o projeto pode avaliar usabilidade com usuários, documentar um cronograma e critérios de aceitação, ampliar a cobertura de testes e definir limites de escala para tarefas armazenadas dentro do documento do quadro. Recursos como prazos, responsáveis, comentários, notificações e operação offline não fazem parte do escopo implementado descrito neste documento e exigiriam decisões próprias de produto, dados e segurança.

## 10. REFERÊNCIAS

ANGULAR. **Angular Documentation**. Disponível em: <https://angular.dev/>. Acesso em: 9 nov. 2026.

IONIC. **Ionic Framework Documentation**. Disponível em: <https://ionicframework.com/docs>. Acesso em: 9 nov. 2026.

GOOGLE. **Firebase Authentication**. Disponível em: <https://firebase.google.com/docs/auth>. Acesso em: 9 nov. 2026.

GOOGLE. **Cloud Firestore**. Disponível em: <https://firebase.google.com/docs/firestore>. Acesso em: 9 nov. 2026.

GOOGLE. **Get started with Firebase Security Rules**. Disponível em: <https://firebase.google.com/docs/rules>. Acesso em: 9 nov. 2026.

CAPACITOR. **Capacitor Documentation**. Disponível em: <https://capacitorjs.com/docs>. Acesso em: 9 nov. 2026.

KANBANMOB. **Código-fonte do projeto**. Arquivos de aplicação, configuração e regras do Cloud Firestore consultados para esta documentação. 2026.