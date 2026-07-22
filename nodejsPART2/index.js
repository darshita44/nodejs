// const express = require('express');
// const app = express();
// app.get('/',(req,resp)=>{
//     console.log("the data sent by user --> ",req.query.name);
    
//  resp.send(`<h1>hello , this is the home page</h1> ${req.query.name}<a href = "/about"> go to about page</a> `)
// });

// app.get('/about',(req,resp)=>{

//     resp.send(`<input type="text" placeholder="user name" value="${req.query.name}"/>
//         <button>click me </button>
//         <a href = "/"> go to home page</a>`);
// });
// app.get('/help',(req,resp)=>{
//     resp.send({
//         name :"darshita",
//         email:"darshita@example.com"
//     });
// });
// app.listen(4000);