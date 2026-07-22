const express = require('express');
const reqestFilter = require('./middleware')
const app = express();
const route=express.Router();
route.use(reqestFilter);
// const reqestFilter = (req,resp,next)=>{
//    // console.log('reqestFilter');
//    if (!req.query.age) {
//     resp.send("please enter the age ")
//    }
//    else  if (req.query.age<18) {
//     resp.send(" you cannot access this page")
//    }
//    else{
//      next();
//    }
    
// }
//app.use(reqestFilter);

app.get('/',(req,resp)=>{
    resp.send('welcome to home page')
})
app.get('/users',reqestFilter,(req,resp)=>{
    resp.send('this is users page')
})
app.get('/about',(req,resp)=>{
    resp.send('welcome to about page')
})
route.get('/contact',(req,resp)=>{
    resp.send('welcome to contact page')
})
app.use('/',route);
app.listen(3000)

// sql mein sab kuch row and columns mein hota hai jabki mongoDB mein row and column nahin hota h


