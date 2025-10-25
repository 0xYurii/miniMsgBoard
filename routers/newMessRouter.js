import { Router } from "express";


const newMessRouter=Router();

newMessRouter.get('/', (req, res) => {
    res.render("form", { title: "New Message" });
});

export {newMessRouter}