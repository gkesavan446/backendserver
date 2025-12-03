// console.log("Hello World!!!");

import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import dotenv from 'dotenv';
import connectDB from './config/dbConfig.js';
import todoRouter from './routes/todo.route.js'
import cors from 'cors';
import mongoose from 'mongoose';
dotenv.config();

const app = express();

const PORT = process.env.PORT || 4444

//connection to Database
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get('/', (req, res) => {
    res.sendFile("./home.html", { root: __dirname });
})

app.use('/api/v1/todo', todoRouter);

app.use((req, res) => {
    res.sendFile("./notfound.html", { root: __dirname });
})


mongoose.connection.once('open', () => {
    console.log("MongoDB is connected");
    app.listen(PORT, () => {
        console.log(`Server started and running in ${PORT}`);
    })
})