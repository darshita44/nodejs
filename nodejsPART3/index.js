const express = require('express');
const path = require('path');
const app = express();
console.log(__dirname);
const PublicPath=path.join(__dirname,"public");
//console.log(PublicPath);
//app.use(express.static(PublicPath));
app.set('view engine','ejs')
app.get('',(req,resp)=>{
    resp.sendFile(`${PublicPath}/index.html`)
})
app.get('/profile',(req,resp)=>{
    const user={
        name:"darshita",
        email:"darshita@test.com",
        city:"noida",
        skills:['php','js','cpp']
    }
    resp.render('profile',{user});
})

app.get('/login',(req,resp)=>{
    resp.render('login');
})





app.get('/home',(req,resp)=>{
    resp.sendFile(`${PublicPath}/home.html`)
})
app.get('/about',(req,resp)=>{
    resp.sendFile(`${PublicPath}/about.html`)
})


// app.get('*',(req,resp)=>{
//     resp.sendFile(`${PublicPath}/nopage.html`)
// })
app.listen(2000);

