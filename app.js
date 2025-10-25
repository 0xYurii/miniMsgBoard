import express from 'express';
import { indexRouter, messages } from './routers/indexRouter.js';
import { newMessRouter } from './routers/newMessRouter.js';

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// set up the variables
const PORT=3000
const app=express()


// set the view init
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// the "/" route for index and "/new" as new message
app.get("/",(req,res)=>{
    res.render("index", { title: "Mini Messageboard", messages: messages})
})

app.use("/new",newMessRouter)



// listen to the port 
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})