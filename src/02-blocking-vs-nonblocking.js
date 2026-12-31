// Import hàm đọc file bất đồng bộ
import { readFile } from 'node:fs/promises';

// Import đường dẫn file
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Lấy đường dẫn thư mục hiện tại
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Đường dẫn đến file books.json
const booksPath = path.join(__dirname, './data/books.json');

// Hàm đọc file bất đồng bộ
async function loadBooksAsync() {
    console.log('[Async] 1 - Bắt đầu gọi đọc file');

    const raw = await readFile(booksPath, 'utf-8');

    console.log('[Async] 3 - Đọc file hoàn tất');

    const books = JSON.parse(raw);

    console.log('Danh sách sách:', books);
}

// Gọi hàm
loadBooksAsync();

// Dòng này chạy ngay, không chờ đọc file
console.log('[Async] 2 - CHẠY NGAY, không chờ I/O!');