# Gym Manager

Sistema de gerenciamento de academias desenvolvido para centralizar e facilitar a administração de alunos, planos e informações operacionais.

O projeto está sendo desenvolvido com foco em uma interface moderna, intuitiva e responsiva, buscando proporcionar uma experiência simples e eficiente para os administradores de academias.

## Sobre o projeto

O Gym Manager tem como objetivo oferecer uma plataforma para gerenciamento de academias, reunindo em um único ambiente as principais funcionalidades necessárias para a administração do negócio.

O desenvolvimento está sendo realizado por etapas, começando pelo Dashboard e avançando posteriormente para as demais áreas do sistema.

## Funcionalidades e módulos

O projeto está planejado para contemplar as seguintes frentes:

- **Dashboard:** visão geral da academia, indicadores, gráficos e alunos recentes.
- **Alunos:** cadastro, consulta, edição e gerenciamento de alunos.
- **Planos:** gerenciamento dos planos oferecidos pela academia.
- **Relatórios:** visualização de informações e indicadores da operação.
- **Configurações:** gerenciamento das preferências e informações do sistema.
- **Autenticação:** acesso seguro à plataforma por meio de login.

## Dashboard

O Dashboard é a primeira etapa desenvolvida do Gym Manager e funciona como painel principal de acompanhamento da academia.

A proposta é permitir que o administrador visualize rapidamente informações importantes sobre o negócio, facilitando o acompanhamento e a tomada de decisões.

### Funcionalidades implementadas

- Indicadores de alunos ativos, novos alunos e taxa de renovação.
- Comparação percentual dos indicadores em relação ao mês anterior.
- Gráfico de evolução da quantidade de alunos.
- Gráfico de distribuição de alunos por modalidade de plano.
- Tabela de alunos recentes.
- Identificação visual dos alunos por iniciais e status.
- Navegação para a área de gerenciamento de alunos.

### Imagens do Dashboard

#### Visão geral

<img width="1349" height="600" alt="Captura de tela 2026-12-11 125500" src="https://github.com/user-attachments/assets/c6a8bc28-e7aa-4e7f-886b-8cba751be606" />

#### Gráficos e indicadores

<img width="1089" height="433" alt="Captura de tela 2026-12-11 125537" src="https://github.com/user-attachments/assets/66a17b11-9124-4ff8-81d3-1c267e887a35" />

#### Tabela de alunos recentes

<img width="1341" height="542" alt="Captura de tela 2026-12-11 125603" src="https://github.com/user-attachments/assets/2d90b49e-69c2-4a3b-afff-2d2a6eaf00ee" />

## Tecnologias utilizadas

O desenvolvimento do projeto utiliza as seguintes tecnologias:

- **React:** construção da interface por meio de componentes reutilizáveis.
- **TypeScript:** tipagem estática e maior segurança durante o desenvolvimento.
- **JavaScript (ES6+):** lógica e funcionalidades da aplicação.
- **HTML5:** estruturação dos elementos da interface.
- **CSS3:** estilização e apresentação visual.
- **Tailwind CSS:** estilização e construção de layouts responsivos.
- **Vite:** ambiente de desenvolvimento e ferramenta de build.
- **Git:** controle de versão e organização do desenvolvimento.

## Testes

O projeto utiliza testes automatizados para validar os componentes e garantir o funcionamento esperado da interface.

Tecnologias utilizadas nos testes:

- Vitest.
- React Testing Library.
- Jest DOM.

O Dashboard já conta com testes para seus principais componentes, incluindo indicadores, gráficos, tabela de alunos e integração da página.

## Como executar o projeto

### Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:

- Node.js 22.12 ou superior.
- npm 10 ou superior.
- Git.

Para verificar as versões instaladas:

```bash
node -v
npm -v
git --version
```

### Instalação

1. Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

2. Acesse a pasta do projeto:

```bash
cd gym_manager_dashboard
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

5. Acesse a aplicação no navegador pelo endereço apresentado no terminal.

### Executando os testes

Para executar todos os testes:

```bash
npm run test:run
```

Para executar os testes em modo interativo:

```bash
npm run test
```

Para gerar o relatório de cobertura:

```bash
npm run test:coverage
```

### Build de produção

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura do projeto

```text
src/
├── assets/
├── components/
│   ├── charts/
│   ├── statCard/
│   └── studentsTable/
├── layouts/
├── pages/
│   └── dashboard/
├── routes/
├── services/
├── contexts/
├── hooks/
├── types/
├── utils/
├── styles/
├── App.tsx
└── main.tsx
```

## Status do desenvolvimento

O projeto está em desenvolvimento.

- [x] Estrutura inicial do frontend.
- [x] Layout principal do Dashboard.
- [x] Indicadores e gráficos.
- [x] Tabela de alunos recentes.
- [x] Testes automatizados do Dashboard e componentes.
- [ ] Módulo de gerenciamento de alunos.
- [ ] Módulo de planos.
- [ ] Relatórios.
- [ ] Configurações.
- [ ] Autenticação.
- [ ] Desenvolvimento do backend.
- [ ] Integração com banco de dados.
- [ ] Deploy da aplicação.

---

Desenvolvido como projeto de portfólio, com foco em boas práticas de desenvolvimento, organização de código, componentização e evolução contínua.
