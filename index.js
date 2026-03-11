import express from "express";
const app=express();
let port=8080;
app.listen(port,()=>{
    console.log("app is listening on port 8080");
})
app.set("view engine","ejs");
import { v4 as uuidv4 } from "uuid";


import path from "path";
import { fileURLToPath } from "url";
import methodOverride from 'method-override';
app.use(methodOverride('_method'));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname,"public")));//to serve static files
app.use(express.urlencoded({extended:true}));
let posts=[
    {
        id:uuidv4(),
        username:"Nithya Nanda",
        content:"Iam working as an intern at google"
    },
    {
        id:uuidv4(),
        username:"Nanda Reddy",
        content:"iam working as an Intern at Amazon"
    },
    {
        id:uuidv4(),
        username:"Nithya",
        content:"Iam working as an intern at Microsoft"
    }
];
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})
app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id=uuidv4()
    posts.push({id,username,content});
    res.redirect("/posts")
});

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    
    let post=posts.find((p)=>id===p.id);
    res.render("view.ejs",{post});
})
app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let newContent=req.body.content;
    let post=posts.find((p)=>id===p.id);
    post.content=newContent;
    console.log(post);
    res.redirect("/posts");
})
app.get("/posts/edit/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("edit.ejs",{post});
})
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts");
})