const fs = require("node:fs/promises");
const path = require("node:path");
const http = require("node:http");

const root = __dirname;
const dataDirectory = path.join(__dirname, "data");
const dataFile = path.join(dataDirectory, "leaderboard.json");
const port = Number(process.env.PORT) || 3000;
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

async function readScores() {
  try {
    const contents = await fs.readFile(dataFile, "utf8");
    const scores = JSON.parse(contents);
    if (!Array.isArray(scores)) throw new Error("O ficheiro da classificação tem formato inválido.");
    return scores;
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function writeScores(scores) {
  await fs.mkdir(dataDirectory, { recursive: true });
  const temporaryFile = `${dataFile}.tmp`;
  await fs.writeFile(temporaryFile, JSON.stringify(scores, null, 2), "utf8");
  await fs.rename(temporaryFile, dataFile);
}

function sendJson(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(value));
}

async function readRequestBody(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 2048) {
      const error = new Error("Pedido demasiado grande.");
      error.statusCode = 413;
      throw error;
    }
  }
  try {
    return JSON.parse(body);
  } catch {
    const error = new Error("O pedido não contém JSON válido.");
    error.statusCode = 400;
    throw error;
  }
}

async function serveFile(request, response, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
  const filePath = path.resolve(root, `.${requestedPath}`);
  if (!filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403);
    response.end("Acesso negado.");
    return;
  }
  try {
    const content = await fs.readFile(filePath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    response.end(content);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") {
      response.writeHead(404);
      response.end("Não encontrado.");
      return;
    }
    throw error;
  }
}

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    if (request.method === "GET" && url.pathname === "/api/leaderboard") {
      const scores = await readScores();
      scores.sort((first, second) => second.score - first.score || first.createdAt.localeCompare(second.createdAt));
      sendJson(response, 200, scores.slice(0, 10));
      return;
    }

    if (request.method === "POST" && url.pathname === "/api/scores") {
      const body = await readRequestBody(request);
      const name = typeof body.name === "string" ? body.name.trim() : "";
      if (!name || name.length > 24) {
        sendJson(response, 400, { error: "O nome deve ter entre 1 e 24 caracteres." });
        return;
      }
      if (!Number.isInteger(body.score) || body.score < 0 || body.score > 15) {
        sendJson(response, 400, { error: "A pontuação deve ser um número entre 0 e 15." });
        return;
      }
      const scores = await readScores();
      const entry = { name, score: body.score, createdAt: new Date().toISOString() };
      scores.push(entry);
      await writeScores(scores);
      sendJson(response, 201, { saved: true });
      return;
    }

    if (request.method === "GET") {
      await serveFile(request, response, url.pathname);
      return;
    }

    sendJson(response, 405, { error: "Método não permitido." });
  } catch (error) {
    console.error("Erro ao processar pedido:", error);
    if (!response.headersSent) sendJson(response, error.statusCode || 500, { error: "Erro ao processar o pedido." });
    else response.destroy();
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Jogo disponível em http://localhost:${port}`);
});
