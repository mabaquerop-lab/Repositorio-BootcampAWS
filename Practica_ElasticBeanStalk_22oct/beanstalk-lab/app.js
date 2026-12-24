const http = require('http');

const port = 8080;
const server = http.createServer((req, res) => {
 res.writeHead(200, {'Content-Type': 'text/plain'});
 res.end('Hola desde AWS Elastic Beanstalk!');
});

server.listen(port);

console.log("Servidor ejecutándose en puerto 8080");

 