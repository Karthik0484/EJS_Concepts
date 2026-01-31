import express from "express";

const app = express();
const PORT = 3000;

const date = new Date();
let d = date.getDay();

// console.log(d); "JAN 25, 2026 11:12"

let Type = "Weekday";
let adv = "Time to work Hard.";

if (d==0 || d==6){
    Type = "Weekend";
    adv = "Time to have some fun.";
}

app.get('/', (req,res)=>{
    res.render('index.ejs', {
    dayType : Type,
    advice: adv,
    } )
})

app.listen(PORT, (req,res)=>{
    console.log(`Server running on Port ${PORT}`)
})




