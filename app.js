import http from "node:http";
import { stock } from "./stock.js";
import { URL } from "node:url";
import jsonBody from "body/json.js";

const server = http.createServer();
let productStock = [...stock];

server.addListener("request", (request, response) => {
  const urlObject = new URL(`https://${request.headers.host}${request.url}`);

  // Root route
  if (urlObject.pathname === "/") {
    response.writeHead(200, { "Content-Type": "application/json" });

    response.write(JSON.stringify(productStock));
    response.end();
  }
  // Unavailable route
  if (urlObject.pathname === "/get-unavailable-products") {
    if (request.method === "GET") {
      const getUnavailableProducts = productStock.filter(
        (product) => product.amountLeft === 0
      );
      response.writeHead(200, { "Content-Type": "application/json" });
      response.write(JSON.stringify(getUnavailableProducts));
      response.end();
    } else {
      response.writeHead(405, { "Content-Type": "text/plain" });
      response.write(
        "This endpoint does not allow acess from this type of request"
      );
      response.end();
    }
  }
  // Available route
  if (urlObject.pathname === "/get-available-products") {
    if (request.method === "GET") {
      const getAvailableProducts = productStock.filter(
        (product) => product.amountLeft > 0
      );
      response.writeHead(200, { "Content-Type": "application/json" });
      response.write(JSON.stringify(getAvailableProducts));
      response.end();
    } else {
      response.writeHead(405, { "Content-Type": "text/plain" });
      response.write(
        "This endpoint does not allow acess from this type of request"
      );
      response.end();
    }
  }
  // Get by id route
  if (urlObject.pathname === "/get-by-id") {
    if (request.method === "GET") {
      const idParam = urlObject.searchParams.get("id");

      if (!urlObject.searchParams.has("id")) {
        response.writeHead(400, { "Content-Type": "text/plain" });
        response.write("Parameter not found!");
        response.end();
        return;
      }
      if (!idParam || isNaN(idParam)) {
        response.writeHead(400, { "Content-Type": "text/plain" });
        response.write("Inform a numeric Product Id!");
        response.end();
        return;
      }

      const selectedObject = productStock.find(
        (product) => product.id === Number(idParam)
      );

      if (selectedObject) {
        response.writeHead(200, { "Content-Type": "application/json" });
        response.write(JSON.stringify(selectedObject));
        response.end();
        return;
      } else {
        response.writeHead(404, { "Content-Type": "text/plain" });
        response.write("Product not found!");
        response.end();
        return;
      }
    } else {
      response.writeHead(405, { "Content-Type": "text/plain" });
      response.write(
        "This endpoint does not allow acess from this type of request"
      );
      response.end();
    }
  }
  // Delete by id route
  if (urlObject.pathname === "/delete-by-id") {
    if (request.method === "DELETE") {
      const idParam = urlObject.searchParams.get("id");

      if (!urlObject.searchParams.has("id")) {
        response.writeHead(400, { "Content-Type": "text/plain" });
        response.write("Parameter not found!");
        response.end();
        return;
      }
      if (!idParam || isNaN(idParam)) {
        response.writeHead(400, { "Content-Type": "text/plain" });
        response.write("Inform a numeric Product Id!");
        response.end();
        return;
      }

      const selectedObject = productStock.find(
        (product) => product.id === Number(idParam)
      );

      if (selectedObject) {
        productStock = productStock.filter(
          (product) => product.id !== selectedObject.id
        );
        response.writeHead(200, { "Content-Type": "application/json" });
        response.write(JSON.stringify(selectedObject));
        response.end();
        return;
      } else {
        response.writeHead(404, { "Content-Type": "text/plain" });
        response.write("Product not found!");
        response.end();
        return;
      }
    } else {
      response.writeHead(405, { "Content-Type": "text/plain" });
      response.write(
        "This endpoint does not allow acess from this type of request"
      );
      response.end();
    }
  }
  // Create product route
  if (urlObject.pathname === "/create") {
    if (request.method === "POST") {
      jsonBody(request, response, (err, body) => {
        if (err) {
          response.writeHead(400, { "Content-Type": "text/plain" });
          response.write("Error processing request!");
          response.write(err.message);
          response.end();
          return;
        }
        let { productName, amountLeft } = body;
        // Validação do nome do produto
        if (!productName) {
          response.writeHead(400, { "Content-Type": "text/plain" });
          response.write("Please provide product name and amount left");
          response.end();
          return;
        }
        // Validação do estoque (numerico e maior que 1)
        if (!Number.isInteger(amountLeft) || amountLeft < 1) {
          response.writeHead(400, { "Content-Type": "text/plain" });
          response.write(
            "Amount left must be an integer numeric value bigger than 0"
          );
          response.end();
          return;
        }

        const newProduct = { id: productStock.length, productName, amountLeft };
        // Busca se o nome do produto já existe na lista do estoque
        const existentProduct = productStock.find(
          (product) => product.productName === productName
        );
        // Caso já exista retorne uma mensagem de erro
        if (existentProduct) {
          response.writeHead(400, { "Content-Type": "text/plain" });
          response.write("Product already registered");
          response.end();
          return;
        }
        // Caso não hajam erros adiciona o produto à lista
        productStock.push(newProduct);

        response.writeHead(200, { "Content-Type": "application/json" });
        response.write(JSON.stringify(newProduct));
        response.end();
        return;
      });
    } else {
      response.writeHead(405, { "Content-Type": "text/plain" });
      response.write(
        "This endpoint does not allow acess from this type of request"
      );
      response.end();
    }
  }
});

server.listen(8000);
