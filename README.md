# KanbanMob

Aplicação multiplataforma para organizar tarefas em quadros Kanban compartilhados. O projeto usa Angular e Ionic, com Firebase Authentication para autenticação e Cloud Firestore para armazenamento e sincronização dos dados.

## Funcionalidades

- Cadastro e login com e-mail e senha.
- Criação, edição e exclusão de quadros.
- Organização de tarefas nas etapas **A fazer**, **Em andamento** e **Concluído**.
- Compartilhamento de quadros com permissões de editor ou visualizador.
- Atualização de quadros e convites em tempo real.
- Regras de segurança do Firestore para controlar o acesso aos dados.

## Permissões

| Papel | Consultar | Editar quadro e tarefas | Convidar pessoas | Excluir quadro |
|---|---:|---:|---:|---:|
| Proprietário | Sim | Sim | Sim | Sim |
| Editor | Sim | Sim | Não | Não |
| Visualizador | Sim | Não | Não | Não |

## Tecnologias

- Angular 22 e TypeScript
- Ionic 9 e Capacitor 8
- Firebase Authentication e Cloud Firestore
- RxJS
- Vitest e Angular Testing Utilities

## Executar localmente

Pré-requisitos: Node.js e npm compatíveis com as dependências do projeto, além de um projeto Firebase configurado.

```bash
npm install
npm start
```

O comando inicia o servidor de desenvolvimento; use o endereço exibido no terminal para abrir a aplicação.

### Configurar o Firebase

1. Configure um projeto Firebase com Authentication por e-mail e senha e Cloud Firestore.
2. Confira os valores de configuração nos arquivos `src/environments/environment.ts` e `src/environments/environment.prod.ts`.
3. Revise e publique as regras de segurança definidas em `firestore.rules`.
4. No Firebase Authentication, habilite o provedor por e-mail e senha e configure os domínios autorizados para o ambiente utilizado.

A configuração do cliente Firebase não substitui as regras de segurança. Revise as permissões antes de publicar o aplicativo e não inclua senhas ou dados reais de demonstração no repositório.

## Comandos disponíveis

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Compila a aplicação. |
| `npm test` | Executa os testes automatizados. |
| `npm run lint` | Executa o lint configurado. |

## Uso básico

1. Crie uma conta ou entre com e-mail e senha.
2. Crie um quadro e adicione tarefas à etapa desejada.
3. Mova as tarefas entre as três etapas conforme o trabalho avança.
4. Para compartilhar, o proprietário cria um convite como editor ou visualizador.
5. A pessoa convidada entra com a conta do mesmo e-mail e aceita o convite em **Convites recebidos**.

**Observação:** o aplicativo registra o convite, mas não envia e-mail automaticamente. O proprietário precisa avisar a pessoa convidada por outro canal.

## Estrutura principal

```text
src/app/home/            Página principal e interface
src/app/kanban.service.ts Operações de autenticação e dados
src/app/firebase.ts       Inicialização dos serviços Firebase
src/environments/          Configurações de ambiente
firestore.rules            Regras de acesso ao banco
```

## Documentação completa

- [Relatório completo em Markdown](DOCUMENTACAO_KANBANMOB.md)
- [Relatório paginado em PDF](DOCUMENTACAO_KANBANMOB.pdf)

O relatório inclui requisitos, arquitetura e dados, documentação de desenvolvimento, manual do usuário e perguntas frequentes.

## Limitações atuais

O projeto não implementa envio automático de e-mails, operação offline própria, responsáveis ou prazos para tarefas, comentários ou anexos. As tarefas são armazenadas dentro do documento do quadro; o comportamento em quadros com grande volume de tarefas ainda precisa ser avaliado.