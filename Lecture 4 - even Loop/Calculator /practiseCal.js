const http = require('http');
const userRequestHandler = require('../practiseCalculator');


const server = http.createServer(userRequestHandler);

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});