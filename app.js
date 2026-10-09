const express = require ("express");
const app = express();
const path = require("path")

// app.get("/" || "/home",(req,res) => {
//     res.send("Welcome to home page");
// })
// app.get("/about",(req,res) => {
//     res.send("Welcome to about page");
// })

app.use(express.static("public"))

app.get("/" || "/home",(req,res) => {
    // sendFile is used to read file 
    res.sendFile(path.join(__dirname,"views","home.html"));
});
app.get("/about",(req,res) => {
    res.sendFile(path.join(__dirname,"views","about.html"));
});
app.get("/contact",(req,res) => {
    res.sendFile(path.join(__dirname,"views","contact.html"));
});


app.listen(3000, () => {
    console.log("Server is running");
});