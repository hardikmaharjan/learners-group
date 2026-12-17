const express = require("express")
const app = express();

app.get("/",(req,res)=>{
    res.send("This is group B")
})

app.listen()=>{
    console.log('Connected')
}