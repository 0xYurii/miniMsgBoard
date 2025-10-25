import { Router } from "express";
import { messages } from "./indexRouter.js";


const newMessRouter=Router();

newMessRouter.get('/', (req, res) => {
    res.render("form", { title: "New Message" });
});

newMessRouter.post('/', (req, res) => {
    const { author, message } = req.body;
    messages.push({
        text: message,
        user: author,
        added: new Date()
    });
    res.redirect('/');
});

export {newMessRouter}