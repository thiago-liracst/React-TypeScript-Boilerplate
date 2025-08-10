# 🚀 React TypeScript Boilerplate

<div align="center">

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

**Um boilerplate moderno e completo para desenvolvimento web com React e TypeScript**

[Demo](https://seu-site.com) • [Documentação](#-documentação) • [Contribuir](#-como-contribuir)

</div>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Características](#-características)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Uso](#-uso)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Componentes](#-componentes)
- [Hooks](#-hooks)
- [Serviços](#-serviços)
- [Utilitários](#-utilitários)
- [Customização](#-customização)
- [Deploy](#-deploy)
- [Testes](#-testes)
- [Contribuindo](#-como-contribuir)
- [Licença](#-licença)

---

## 🎯 Sobre o Projeto

Este boilerplate fornece uma base sólida para desenvolvimento de aplicações web modernas usando React com TypeScript. Inclui uma arquitetura bem estruturada, componentes reutilizáveis, hooks customizados, e utilitários essenciais para acelerar seu desenvolvimento.

### ✨ Características

- 🔥 **React 18+** com TypeScript 5+
- 🧭 **React Router** para navegação
- 🎨 **CSS Modules** e design responsivo
- 🔧 **Hooks customizados** para funcionalidades comuns
- 🌐 **Serviços de API** configurados
- 📱 **Mobile-first** design
- 🎭 **Componentes reutilizáveis**
- 🔍 **Validações** e formatações
- 📦 **Estrutura escalável**
- ⚡ **Performance otimizada**

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior)
- **npm** (versão 8 ou superior) ou **yarn**
- **Git**

```bash
# Verificar versões
node --version
npm --version
git --version
```

---

## 🚀 Instalação

### 1. Clone o repositório ou crie um novo projeto

```bash
# Opção 1: Clone este repositório
git clone https://github.com/seu-usuario/react-typescript-boilerplate.git
cd react-typescript-boilerplate

# Opção 2: Crie um novo projeto React com TypeScript
npx create-react-app meu-projeto --template typescript
cd meu-projeto
```

### 2. Instale as dependências

```bash
# Dependências principais
npm install react-router-dom

# Dependências de tipos (se necessário)
npm install -D @types/react-router-dom

# Dependências opcionais
npm install axios react-icons
```

### 3. Copie a estrutura

Se você criou um novo projeto, copie todos os arquivos da estrutura fornecida para seu projeto.

### 4. Inicie o servidor de desenvolvimento

```bash
npm start
```

Acesse [http://localhost:3000](http://localhost:3000) para ver o resultado.

---

## 💻 Uso

### Desenvolvimento Local

```bash
# Iniciar servidor de desenvolvimento
npm start

# Build para produção
npm run build

# Executar testes
npm test

# Ejetar configurações (não recomendado)
npm run eject
```

### Adicionando uma Nova Página

1. **Crie o componente da página:**

```typescript
// src/pages/Services/Services.tsx
import React from 'react';
import { PageProps } from '../../types';
import './Services.css';

const Services: React.FC<PageProps> = () => {
  return (
    <div className="services">
      <div className="container">
        <h1>Nossos Serviços</h1>
        <p>Conteúdo dos serviços...</p>
      </div>
    </div>
  );
};

export default Services;
```

2. **Adicione a rota no App.tsx:**

```typescript
// src/App.tsx
import Services from './pages/Services/Services';

// Dentro do <Routes>
<Route path="/services" element={<Services />} />
```

3. **Adicione o link no Header:**

```typescript
// src/components/common/Header/Header.tsx
const navItems: NavItem[] = [
  { id: 'home', label: 'Início', path: '/' },
  { id: 'about', label: 'Sobre', path: '/about' },
  { id: 'services', label: 'Serviços', path: '/services' }, // Nova página
  { id: 'contact', label: 'Contato', path: '/contact' },
];
```

---

## 📁 Estrutura do Projeto

```
src/
├── components/           # Componentes reutilizáveis
│   ├── common/          # Componentes comuns (Layout, Header, Footer)
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   └── Header.css
│   │   ├── Footer/
│   │   │   ├── Footer.tsx
│   │   │   └── Footer.css
│   │   └── Layout/
│   │       ├── Layout.tsx
│   │       └── Layout.css
│   └── ui/              # Componentes de interface
│       └── Button/
│           ├── Button.tsx
│           └── Button.css
├── pages/               # Páginas da aplicação
│   ├── Home/
│   │   ├── Home.tsx
│   │   └── Home.css
│   ├── About/
│   │   ├── About.tsx
│   │   └── About.css
│   └── Contact/
│       ├── Contact.tsx
│       └── Contact.css
├── hooks/               # Hooks customizados
│   ├── useApi.ts
│   ├── useLocalStorage.ts
│   └── useToggle.ts
├── services/            # Serviços (API, Storage, etc.)
│   ├── api.ts
│   └── storage.ts
├── types/               # Definições de tipos TypeScript
│   └── index.ts
├── utils/               # Utilitários
│   ├── formatters.ts
│   └── validators.ts
├── App.tsx              # Componente principal
├── App.css              # Estilos globais
├── index.tsx            # Ponto de entrada
└── index.css            # Estilos base
```

---

## ⚡ Scripts Disponíveis

| Script          | Descrição                             |
| --------------- | ------------------------------------- |
| `npm start`     | Inicia o servidor de desenvolvimento  |
| `npm run build` | Cria build otimizado para produção    |
| `npm test`      | Executa os testes                     |
| `npm run eject` | Ejeta as configurações (irreversível) |

---

## 🧩 Componentes

### Layout Components

- **Layout**: Container principal da aplicação
- **Header**: Cabeçalho com navegação responsiva
- **Footer**: Rodapé com informações de contato

### UI Components

- **Button**: Botão reutilizável com variantes (`primary`, `secondary`, `outline`)

### Exemplo de uso:

```tsx
import Button from './components/ui/Button/Button';

<Button variant="primary" size="large" onClick={handleClick}>
  Clique aqui
</Button>;
```

---

## 🪝 Hooks

### `useApi<T>(url: string)`

Hook para requisições HTTP com estados de loading e error.

```tsx
const { data, loading, error, refetch } = useApi<User[]>('/api/users');

if (loading) return <div>Carregando...</div>;
if (error) return <div>Erro: {error}</div>;
return <div>{data?.length} usuários encontrados</div>;
```

### `useLocalStorage<T>(key: string, initialValue: T)`

Hook para gerenciar localStorage com TypeScript.

```tsx
const [user, setUser, removeUser] = useLocalStorage('user', null);
```

### `useToggle(initialValue: boolean)`

Hook para estados booleanos toggle.

```tsx
const [isOpen, toggleOpen] = useToggle(false);
```

---

## 🌐 Serviços

### API Service

Classe para requisições HTTP com tratamento de erros.

```tsx
import { api } from './services/api';

// GET request
const users = await api.get<User[]>('/users');

// POST request
const newUser = await api.post<User>('/users', userData);
```

### Storage Service

Utilitários para localStorage e sessionStorage.

```tsx
import { storage } from './services/storage';

// LocalStorage
storage.setLocal('key', data);
const data = storage.getLocal<DataType>('key');

// SessionStorage
storage.setSession('key', data);
const data = storage.getSession<DataType>('key');
```

---

## 🛠️ Utilitários

### Formatters

Funções para formatação de dados.

```tsx
import { formatters } from './utils/formatters';

formatters.formatDate(new Date()); // "09/08/2025"
formatters.formatCurrency(1000); // "R$ 1.000,00"
formatters.formatCPF('12345678901'); // "123.456.789-01"
formatters.formatPhone('11999999999'); // "(11) 99999-9999"
```

### Validators

Funções para validação de dados.

```tsx
import { validators } from './utils/validators';

validators.isValidEmail('test@email.com'); // true
validators.isValidCPF('123.456.789-01'); // false
validators.isValidPassword('MinhaSenh@123'); // true
```

---

## 🎨 Customização

### Alterando Cores e Estilos

1. **Edite as variáveis CSS** nos arquivos de estilo
2. **Modifique os gradientes** no `Home.css`
3. **Ajuste as cores** no `Header.css` e outros componentes

### Personalizando Componentes

```tsx
// Exemplo: Extendendo o Button
interface CustomButtonProps extends ButtonProps {
  icon?: React.ReactNode;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  icon,
  children,
  ...props
}) => {
  return (
    <Button {...props}>
      {icon && <span className="button-icon">{icon}</span>}
      {children}
    </Button>
  );
};
```

### Adicionando Temas

```css
/* Variáveis CSS para temas */
:root {
  --primary-color: #2563eb;
  --secondary-color: #64748b;
  --background-color: #ffffff;
  --text-color: #1e293b;
}

[data-theme='dark'] {
  --primary-color: #3b82f6;
  --secondary-color: #94a3b8;
  --background-color: #1e293b;
  --text-color: #f1f5f9;
}
```

---

## 🚀 Deploy

### Netlify

```bash
# Build do projeto
npm run build

# Deploy manual: arraste a pasta build/ para o Netlify
# Ou conecte seu repositório Git para deploy automático
```

### Vercel

```bash
# Instalar CLI
npm install -g vercel

# Deploy
vercel --prod
```

### GitHub Pages

```bash
# Instalar gh-pages
npm install -D gh-pages

# Adicionar scripts ao package.json
"homepage": "https://seu-usuario.github.io/seu-repositorio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
REACT_APP_API_URL=https://api.seusite.com
REACT_APP_ANALYTICS_ID=GA_MEASUREMENT_ID
```

Use as variáveis no código:

```tsx
const apiUrl = process.env.REACT_APP_API_URL;
```

---

## 🧪 Testes

### Executando Testes

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm test -- --watch

# Executar testes com coverage
npm test -- --coverage
```

### Exemplo de Teste

```tsx
// src/components/ui/Button/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button Component', () => {
  test('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  test('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

---

## 📈 Performance

### Otimizações Incluídas

- ✅ Code splitting com React.lazy()
- ✅ Memoização com React.memo()
- ✅ Otimização de imagens
- ✅ Minificação automática
- ✅ Tree shaking

### Implementando Lazy Loading

```tsx
import { lazy, Suspense } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
```

---

## 🔒 Segurança

### Boas Práticas Implementadas

- ✅ Sanitização de inputs
- ✅ Validação client-side
- ✅ Headers de segurança
- ✅ HTTPS em produção

### Exemplo de Sanitização

```tsx
import DOMPurify from 'dompurify';

const sanitizedHTML = DOMPurify.sanitize(userInput);
```

---

## 🌍 Internacionalização (i18n)

### Configurando react-i18next

```bash
npm install react-i18next i18next
```

```tsx
// src/i18n/config.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { welcome: 'Welcome' } },
    pt: { translation: { welcome: 'Bem-vindo' } },
  },
  lng: 'pt',
  fallbackLng: 'en',
});
```

---

## 🐛 Troubleshooting

### Problemas Comuns

#### Erro de extensão `.ts` vs `.tsx`

```bash
# Erro: 'React.StrictMode' refers to a value, but is being used as a type
# Solução: Renomeie arquivos com JSX de .ts para .tsx
```

#### Imports absolutos não funcionam

```json
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": "src",
    "paths": {
      "@/*": ["*"]
    }
  }
}
```

#### Erro de CORS em desenvolvimento

```tsx
// package.json
"proxy": "http://localhost:3001"
```

---

## 🤝 Como Contribuir

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### Diretrizes de Contribuição

- Use TypeScript para todos os novos arquivos
- Siga as convenções de nomenclatura existentes
- Adicione testes para novas funcionalidades
- Documente mudanças significativas
- Mantenha o código limpo e bem comentado

---

## 📚 Recursos Adicionais

### Documentação Oficial

- [React](https://reactjs.org/docs)
- [TypeScript](https://www.typescriptlang.org/docs)
- [React Router](https://reactrouter.com/docs)

### Ferramentas Recomendadas

- **VS Code** com extensões:
  - ES7+ React/Redux/React-Native snippets
  - TypeScript Importer
  - Auto Rename Tag
  - Prettier - Code formatter

### Bibliotecas Complementares

```bash
# UI Libraries
npm install @mui/material styled-components

# Form Handling
npm install react-hook-form yup

# State Management
npm install @reduxjs/toolkit react-redux

# Testing
npm install -D @testing-library/jest-dom @testing-library/user-event

# Styling
npm install tailwindcss sass

# Icons
npm install react-icons lucide-react

# Animations
npm install framer-motion

# Date Handling
npm install date-fns

# HTTP Client
npm install axios

# Charts
npm install recharts chart.js

# Toast Notifications
npm install react-hot-toast
```

---

## 📊 Roadmap

### Versão Atual (v1.0)

- ✅ Estrutura básica com React + TypeScript
- ✅ Roteamento configurado
- ✅ Componentes essenciais
- ✅ Hooks customizados
- ✅ Utilitários e serviços

### Próximas Versões

#### v1.1

- [ ] Temas dark/light
- [ ] Internacionalização (i18n)
- [ ] Mais componentes UI
- [ ] Testes unitários expandidos

#### v1.2

- [ ] PWA (Progressive Web App)
- [ ] Service Worker
- [ ] Notificações push
- [ ] Modo offline

#### v1.3

- [ ] Autenticação JWT
- [ ] Gerenciamento de estado global
- [ ] Lazy loading avançado
- [ ] Otimizações de performance

---

## 💖 Agradecimentos

- **React Team** por criar uma biblioteca incrível
- **Microsoft** pelo TypeScript
- **Comunidade Open Source** pelas inspirações

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 📞 Suporte

Encontrou um bug? Tem uma sugestão?

- 🐛 [Reporte Issues](https://github.com/seu-usuario/react-typescript-boilerplate/issues)
- 💡 [Sugestões](https://github.com/seu-usuario/react-typescript-boilerplate/discussions)
- 📧 [Email](mailto:contato@seusite.com)

---

<div align="center">

**⭐ Se este projeto te ajudou, considere dar uma estrela!**

**Feito com ❤️ e ☕ por [Seu Nome](https://github.com/seu-usuario)**

</div>
