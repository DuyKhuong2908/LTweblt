import http from 'node:http';

const server = http.createServer(async (req, res) => {
if (req.url === '/books' && req.method === 'GET') {
const books = await getAllBooks();
res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
return res.end(JSON.stringify(books));
}
res.writeHead(404); res.end('Không tìm thấy trang');
});
server.listen(3000);