const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const commentsModel = require('./Models/commentsModel.js');
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT;
const MONGO_URL = process.env.MONGO_URL;

// CONNECT TO MONGO (ASYNC)

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("DB Connected...");

        app.listen(PORT, () =>
            console.log(`Server running at http://localhost:${PORT}`)
        );
    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);
        process.exit(1);
    }
};

connectDB();

// CREATE COMMENT

app.post('/comments', async (req, res) => {
    try {
        const newComment = await commentsModel.create(req.body);
        res.json(newComment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET ALL COMMENTS

app.get('/comments', async (req, res) => {
    try {
        const comments = await commentsModel.find({});
        res.json(comments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// DELETE COMMENT

app.delete('/comments/:id', async (req, res) => {
    try {
        const deleted = await commentsModel.findByIdAndDelete(req.params.id);
        res.json(deleted);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// UPDATE COMMENT (Like/Unlike)

app.put('/comments/:id', async (req, res) => {
    try {
        const updated = await commentsModel.findByIdAndUpdate(
            req.params.id,
            { isLiked: req.body.isLiked },
            { new: true }
        );
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
