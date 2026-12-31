
// Import các module cần thiết
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Lấy đường dẫn thư mục hiện tại
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Đường dẫn đến thư mục data
const DATA_DIR = path.join(__dirname, 'data');

// Hàm đọc file JSON
async function readJsonFile(fileName) {
    const filePath = path.join(DATA_DIR, fileName);

    const raw = await readFile(filePath, 'utf-8');

    return JSON.parse(raw);
}

// Lấy tất cả danh mục
export async function getAllCategories() {
    return readJsonFile('categories.json');
}

// Lấy tất cả sách
export async function getAllBooks() {
    return readJsonFile('books.json');
}

// Lấy sách theo danh mục
export async function getBooksByCategory(category) {
    const books = await getAllBooks();

    // Nếu không truyền danh mục thì lấy tất cả sách
    if (!category) {
        return books;
    }

    // Lọc sách theo categorySlug
    return books.filter(
        book => book.categorySlug === category
    );
}

// Lấy sách theo ID
export async function getBookById(id) {
    const books = await getAllBooks();

    // Tìm sách có ID tương ứng
    return books.find(
        book => book.id === id
    ) || null;
}
