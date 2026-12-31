
import express from "express";
import dotenv from "dotenv";

import {
    getAllCategories,
    getBooksByCategory,
    getBookById
} from "./dataFileService.js";

// Đọc biến môi trường từ file .env
dotenv.config();

// Khởi tạo ứng dụng Express
const app = express();

// Lấy PORT từ file .env
const PORT = process.env.PORT || 3000;

// Middleware đọc dữ liệu JSON
app.use(express.json());

// API trang chủ
app.get("/", (req, res) => {
    res.send("Xin chao! Backend Express.js dang hoat dong!");
});

// API giới thiệu
app.get("/about", (req, res) => {
    const { APP_NAME = "LTweblt" } = process.env;

    res.json({
        name: APP_NAME,
        framework: "Express.js",
        version: "5.3.0"
    });
});

// API lấy danh sách danh mục
app.get("/categories", async (req, res) => {
    try {
        const categories = await getAllCategories();

        res.status(200).json({
            count: categories.length,
            data: categories
        });
    } catch (error) {
        console.error("Lỗi lấy danh sách danh mục:", error);

        res.status(500).json({
            message: "Lỗi máy chủ"
        });
    }
});

// API lấy danh sách sách
app.get("/books", async (req, res) => {
    try {
        const { category } = req.query;

        const books = await getBooksByCategory(category);

        res.status(200).json({
            filter: category || "all",
            count: books.length,
            data: books
        });
    } catch (error) {
        console.error("Lỗi lấy danh sách sách:", error);

        res.status(500).json({
            message: "Lỗi máy chủ"
        });
    }
});

// API lấy sách theo ID
app.get("/books/:id", async (req, res) => {
    try {
        const book = await getBookById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Không tìm thấy sách"
            });
        }

        res.status(200).json({
            data: book
        });
    } catch (error) {
        console.error("Lỗi lấy sách theo ID:", error);

        res.status(500).json({
            message: "Lỗi máy chủ"
        });
    }
});

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server dang chay: http://localhost:${PORT}`);
});
