const express = require("express");

const app = express();

app.use("/", (req,res)=>{
    res.send("Welcome to the Express application!")
});

app.use("/Home",(req,res)=>{
    res.send("Welcome to the Home page!")
});
app.listen(3000, ()=>{
    console.log("Server is Successfully Running");
})