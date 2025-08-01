# Sistema de Controle Financeiro SOP

Sistema de controle financeiro para gestão de processos orçamentários públicos, desenvolvido com foco nas três principais entidades de negócio do SOP (Sistema de Orçamento Público).

## 📋 Sobre o Projeto

O controle financeiro da SOP é realizado através de três entidades principais:

- **Despesa**: Agrega informações referente aos processos financeiros da instituição
- **Empenho**: Garante o comprometimento do governo em executar a dívida referente às despesas  
- **Pagamento**: Efetiva a execução das dívidas da instituição

> **Status atual**: Implementada apenas a funcionalidade de **Despesas**

## 🚀 Tecnologias Utilizadas

- **Next.js** - Framework React para produção
- **TypeScript** - Superset JavaScript com tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **Redux Toolkit** - Gerenciamento de estado
- **React Hook Form** - Gerenciamento de formulários (presumível)

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── despesas/          # Páginas relacionadas a despesas
│   ├── favicon.ico        # Ícone do site
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página inicial
│   └── providers.tsx      # Providers (Redux, etc.)
├── components/            # Componentes reutilizáveis
│   ├── DespesaForm.tsx    # Formulário de despesas
│   ├── DespesasList.tsx   # Lista de despesas
│   ├── EmpenhosForm.tsx   # Formulário de empenhos (futuro)
│   ├── EmpenhosList.tsx   # Lista de empenhos (futuro)
│   ├── Layout.tsx         # Componente de layout
│   ├── PagamentoForm.tsx  # Formulário de pagamentos (futuro)
│   └── PagamentosList.tsx # Lista de pagamentos (futuro)
├── redux/                 # Configuração do Redux
├── slices/               # Redux Toolkit slices
│   ├── despesasSlice.ts  # Slice para despesas
│   ├── empenhosSlice.ts  # Slice para empenhos (futuro)
│   ├── pagamentoSlice.ts # Slice para pagamentos (futuro)
│   └── store.ts          # Configuração da store
├── schemas/              # Schemas de validação
├── services/             # Serviços e APIs
│   ├── api.ts            # Configuração da API
│   ├── despesasService.ts # Serviços de despesas
│   ├── empenhoService.ts  # Serviços de empenhos (futuro)
│   └── pagamentoService.ts # Serviços de pagamentos (futuro)
└── types/                # Definições de tipos TypeScript
    └── index.ts          # Tipos principais
```

## ⚙️ Funcionalidades Implementadas

### Despesas
- ✅ Cadastro de despesas
- ✅ Visualização de despesas
- ✅ Edição de despesas
- ✅ Exclusão de despesas
- ✅ Listagem com filtros

### Empenhos (Pendente)
- ⏳ Cadastro de empenhos
- ⏳ Visualização de empenhos
- ⏳ Edição de empenhos
- ⏳ Exclusão de empenhos

### Pagamentos (Pendente)
- ⏳ Cadastro de pagamentos
- ⏳ Visualização de pagamentos
- ⏳ Edição de pagamentos
- ⏳ Exclusão de pagamentos

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório
```bash
git clone [url-do-repositorio]
cd sistema-sop
```

2. Instale as dependências
```bash
npm install
# ou
yarn install
```

3. Execute o projeto em desenvolvimento
```bash
npm run dev
# ou
yarn dev
```

4. Acesse o sistema em [http://localhost:3000](http://localhost:3000)

## 🔧 Scripts Disponíveis

```bash
npm run dev      # Executa em modo desenvolvimento
npm run build    # Gera build de produção
npm run start    # Executa build de produção
npm run lint     # Executa verificação de código
```

## 📱 Funcionalidades da Interface

- Interface responsiva com Tailwind CSS
- Formulários com validação
- Gerenciamento de estado com Redux
- Componentização modular
- Tipagem completa com TypeScript

## 🔄 Estado da Aplicação

O estado da aplicação é gerenciado através do Redux Toolkit, com slices específicos para cada entidade:
- `despesasSlice`: Gerencia o estado das despesas
- `empenhosSlice`: Preparado para gerenciar empenhos
- `pagamentoSlice`: Preparado para gerenciar pagamentos

## 📋 Próximos Passos

1. Implementar funcionalidades de Empenhos
2. Implementar funcionalidades de Pagamentos
3. Adicionar relacionamentos entre as entidades
4. Implementar dashboard com resumos financeiros
5. Adicionar relatórios e exportações
6. Implementar autenticação e autorização

## 🤝 Contribuição

Para contribuir com o projeto:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---

**Desenvolvido para gestão eficiente de processos financeiros públicos** 🏛️