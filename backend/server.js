const http = require('http');
const { handler } = require('./handler');

const PORT = 8080;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://localhost:${PORT}`);

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(204, CORS_HEADERS);
    res.end();
    return;
  }

  // Handle GET /views and POST /views via the Lambda-style handler
  if (pathname === '/views' && (req.method === 'GET' || req.method === 'POST')) {
    const result = await handler();
    res.writeHead(result.statusCode, result.headers);
    res.end(result.body);
    return;
  }

  // Return 404 JSON for any other route or method
  res.writeHead(404, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  });
  res.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(PORT, () => {
  console.log(`Visitor counter running at http://localhost:${PORT}/views`);
});
