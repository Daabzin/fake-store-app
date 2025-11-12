# 🛍️ Fake Store App — Projeto Mobile em Ionic Angular

## 📱 Descrição
Este projeto é um **aplicativo mobile desenvolvido em Ionic com Angular (standalone)** que consome a **Fake Store API** para exibir uma lista de produtos e detalhes individuais de cada item.  
Foi desenvolvido como parte do **projeto avaliativo da disciplina de Desenvolvimento Mobile**.

## 👥 Integrantes do Grupo
- Allan Felipe  
- Carlos Jeanison  
- Davi Lopes  
- Emanuel Roberto  
- João Henrique da Silva  
- João Henrique Moura  
- Juan Leandro  

## ⚙️ Tecnologias Utilizadas
- **Ionic Framework**  
- **Angular (standalone)**  
- **TypeScript**  
- **HTML / CSS**  
- **Bootstrap / Ionic UI Components**  
- **Fake Store API**  
- **RxJS**  
- **HttpClient**

## 📦 Requisitos Atendidos
✅ 2 páginas (Home e Details)  
✅ Uso da biblioteca **HttpClient**  
✅ Consumo de **API pública (Fake Store API)**  
✅ Uso de **1 Pipe personalizado** (`truncate.pipe.ts`)  
✅ Uso de **1 Pipe built-in** (`uppercase`)  
✅ Criação de **Service** (`FakeStoreService`)  
✅ Criação de **Diretiva personalizada** (`HighlightDirective`)  
✅ Uso de diretivas estruturais **@if** e **@for**  
✅ Passagem de parâmetro por rota (`details/:id`)  
✅ Estilização com **Ionic + Bootstrap**

## 🚀 Como Executar o Projeto

### 1️⃣ Instalar o Ionic e o Angular CLI (caso não tenha)
```bash
npm install -g @ionic/cli
npm install -g @angular/cli
```

### 2️⃣ Instalar as dependências do projeto
```bash
npm install
```

### 3️⃣ Executar o servidor de desenvolvimento
```bash
ionic serve
```

Após rodar o comando, o navegador será aberto automaticamente com o app em:
```
http://localhost:8100/
```

## 🌐 API Utilizada
**Fake Store API**  
Endpoint base:
```
https://fakestoreapi.com/products
```

### Métodos usados:
- `GET /products` → retorna lista de produtos  
- `GET /products/:id` → retorna detalhes de um produto específico  

## 🧩 Estrutura Principal do Projeto
```
fake-store-app/
├── src/
│   ├── app.routes.ts
│   ├── services/fake-store.service.ts
│   ├── pipes/truncate.pipe.ts
│   ├── directives/highlight.directive.ts
│   ├── home/
│   │   ├── home.page.ts
│   │   ├── home.page.html
│   └── pages/details/
│       ├── details.page.ts
│       ├── details.page.html
├── package.json
└── README.md
```
