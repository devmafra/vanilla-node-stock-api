# 📦 Stock Management API (Native Node.js)

API RESTful para gerenciamento de estoque desenvolvida com **Node.js puro** (sem frameworks como Express), utilizando os módulos nativos `node:http` e `node:url` para demonstrar fundamentos sólidos da arquitetura web.

O projeto implementa rotas manuais, validação de métodos HTTP e manipulação de _streams_ para processamento de corpo de requisição (body parsing).

## 🛠️ Tecnologias Utilizadas

- **Node.js** (v18+)
- **Native Modules:**
  - `http` (Criação do servidor e gerenciamento de requests/responses)
  - `url` (Parse de URLs e Query String)
- **Bibliotecas:**
  - [`body`](https://www.npmjs.com/package/body) (Para parsing assíncrono de JSON)

## 📂 Estrutura do Projeto

- `index.js`: Arquivo principal com a lógica do servidor e rotas.
- `stock.js`: Banco de dados simulado (array em memória) contendo os produtos iniciais.

## 🚀 Como rodar o projeto

1.  **Clone o repositório**

    ```bash
    git clone [https://github.com/SEU-USUARIO/NOME-DO-REPO.git](https://github.com/SEU-USUARIO/NOME-DO-REPO.git)
    cd NOME-DO-REPO
    ```

2.  **Instale as dependências**

    ```bash
    npm install
    ```

    _(Certifique-se de que o pacote `body` foi instalado)_

3.  **Execute a API**
    ```bash
    node index.js
    ```
    _O servidor iniciará em `http://localhost:8000`_

## 🔗 Documentação da API

### Endpoints de Produtos

| Método   | Rota                        | Descrição                                                 |
| :------- | :-------------------------- | :-------------------------------------------------------- |
| `GET`    | `/`                         | Retorna a lista completa de produtos.                     |
| `GET`    | `/get-available-products`   | Retorna produtos com estoque positivo (`amountLeft > 0`). |
| `GET`    | `/get-unavailable-products` | Retorna produtos esgotados (`amountLeft === 0`).          |
| `GET`    | `/get-by-id?id=1`           | Busca um produto específico pelo ID numérico.             |
| `DELETE` | `/delete-by-id?id=1`        | Remove um produto do estoque pelo ID.                     |
| `POST`   | `/create`                   | Cadastra um novo produto no estoque.                      |

### 📝 Exemplos de Requisição

#### Criar um novo produto (`POST /create`)

**Body (JSON):**

```json
{
  "productName": "Teclado Mecânico",
  "amountLeft": 10
}
```

### Respostas Possíveis:

`200 OK`: Produto criado com sucesso.

`400 Bad Request`: Se faltar campos, se o estoque não for numérico ou se o produto já existir.

- Buscar por ID (GET /get-by-id?id=1)
- Exemplo de URL: http://localhost:8000/get-by-id?id=1

## 👨‍💻 Autor

### Davi Mafra

Desenvolvido como exercício prático de fundamentos de Node.js e APIs REST.
