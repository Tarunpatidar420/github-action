
const express = require('express');
const path = require('path');
const port =3001
const app = express();

// EJS configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname,'tarun'));

let data = {
    name: "tarun patidar",
    age: 23,
    city: "nalkheda",
    salary: 4543.33
};

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/about', (req, res) => {
    res.send('This is About Page');
});

app.get('/home', (req, res) => {
    res.json(data);
});

app.get('/greet', (req, res) => {
    res.render('greet');
});
app.get("/show",(req,res)=>{
    res.send("this is show")
})
app.listen(port, () => {
    console.log(`server is runing at port:${port}`);
});
