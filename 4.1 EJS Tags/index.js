import express from "express";

const app = express();
const port = 3000;

app.get("/", (req,res) => {
  const data = {
    title : "EJS Tags",
    seconds : new Date().getSeconds,
    items: ["Python", "Java", "SQL", "Web"],
    htmlContent: "<strong>This is Strong Tag.</strong>"
  };
});

app.listen(port, ()=>{
  console.log(`Server running on port ${port}`)
})