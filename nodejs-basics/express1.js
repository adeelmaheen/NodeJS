// const express = require('express');
// const app = express();

// app.get('/', (req,res)=>{
//     res.send("Hello World from Express");
// })

// app.get('/profile', (req,res)=> {
//     res.send("Hello This is profile page");
// })

// app.listen(3000) 

const express = require('express');
const app = express();

app.use(function(req,res,next){
    console.log(req.url);
    console.log(req.method);
    console.log("Middleware 1 executed");
    next();
})



app.get('/', (req,res)=>{
    res.send("Hello World from Express");
})

app.get('/profile', (req,res)=> {
    res.send("Hello This is profile page");
})

app.listen(3000)