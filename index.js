const express = require('express');
const cors = require('cors');

// --- KÍCH HOẠT PRISMA V7 ---
require('dotenv/config'); // Tự động đọc file .env
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');


// Lấy link URL từ file .env vào đây
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });


// Init
const app = express();

app.use(cors());
app.use(express.json()); //backend read json file from React

/// API Lấy Todo (GET)
app.get('/todos', async (req, res) => {
    try {
        const allTodos = await prisma.todo.findMany();
        res.json(allTodos);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Lỗi máy chủ GET");
    }
});
// API Thêm Todo (POST)
app.post('/todos', async (req, res) => {
    try {
        const noiDungCongViec = req.body.description; 
        const newTodo = await prisma.todo.create({
            data: {
                description: noiDungCongViec,
                userId: 1
            }
        });
        res.json(newTodo);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Lỗi thêm Todo");
    }
});
//// API Xóa Todo (DELETE)
app.delete('/todos/:id', async (req,res) =>
{
    try {
        //get id of task
        const idToDelete = parseInt(req.params.id);
        await prisma.todo.delete({
            where: {id: idToDelete}
         });
     res.json("Deleted task at", idToDelete);

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Todo delte task error"); 
    }
}
);


// Open Port
app.listen(5000, () =>
{
    console.log("Backend server lustening at 5000");
}

)