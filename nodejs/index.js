// const { log } = require('console');
// const app = require('./app')


// console.log("subscribe");
// let arr=[1,2,3,4];
// console.log(arr);
// console.log(app);
// console.log(app.x);
// let result = arr.filter((item)=>{
//     return item>2;
// })
// console.log(result);
// // lecture 6
// // there are 2 kind of module global and non global 
// //global ko import ni karna hota hai like console log but non global ko import karna hota hai example fs(file system),buffer
// const fil = require('fs');
// fil.writeFileSync("hello.txt","code step by step ");
// console.log(__dirname);
// console.log(__filename);
// // lecture 7
// const http = require('http');
// // http.createServer((reqest,resp)=>{
// // resp.write("hello this is first basic server ");
// // resp.end();
// // }).listen(4500)



// // function dataControl(req,resp){
// //     resp.write("heeellloo this is the firstt server");
// //     resp.end();
// // }

// const dataControl=(req,resp)=>{
//        resp.write("<h1>heeellloo this is the firstt server</h1>");
//        resp.end();
// }
// http.createServer(dataControl).listen(4500);

//lecture 8
// const colors = require('colors');
// console.log("hello worldd".green);
// console.log("hello world".bgBlue);

//lecture 9
// Importing module
// const chalk=require("chalk");

// // Printing the text
// console.log(chalk.blue("aayush"))
// console.log(chalk.blue.underline("aayush"))
// console.log(chalk.blue.underline.bold("GFG"))
///npm install se auto install ho jata hai package.json file me dependency add ho jati hai and node_modules folder me package install ho jata hai

//lecture 10
// console.log("code step by step");
//node js is single threaded and asynchronous(run hone ka wait ni karegi wo next pr chala jaayega instead of waiting for previous command) language

//lecture 11
// const http = require('http');
// const data = require('./data');
// http.createServer((req,resp)=>{
//    resp.writeHead(200,{'content-type':'application/json'});
//    resp.write(JSON.stringify(data));
//    resp.end();
// }).listen(5000);