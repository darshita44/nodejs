// console.log(process.argv[2]);
// const fs = require('fs');
// const input = process.argv;
// if (input[2]=='add') {
//     fs.writeFileSync(input[3],input[4]);
// }
// else if (input[2]=='remove') {
//     fs.unlinkSync(input[3])
// }else{
//     console.log("invalid output ");
    
// }
//lecture 13
//  const fs = require('fs');
//  const path = require('path');
// const dirPath = path.join(__dirname,'files');
// console.log(dirPath)
// // for (let index = 0; index < 5; index++) {
// //     fs.writeFileSync(dirPath+"/hello"+index+".txt","this is a simple text file") 
// // }
// fs.readdir(dirPath,(err,i)=>{
//     //YE i ek array dega apn for each bhi use kar sakte hai
//    //console.log(i);
//    i.forEach((item)=>{
//     console.log(item);
    
//    })
   
// })

//lecture 14
// const { AsyncLocalStorage } = require('async_hooks');
// const { log } = require('console');
// const fs = require('fs');
// const path = require('path');
// const dirPath = path.join(__dirname,"crud");
// const filePath = `${dirPath}/apple.txt`;
// fs.writeFileSync(filePath,"this is a simple text file")

// fs.readFile(filePath,'utf8',(err,item)=>{
//     console.log(item); 
// })
// fs.appendFile(filePath," file name is is apple.txt",(err)=>{
//     if (!err) {
//         console.log("file got updaated");
        
        
//     }
// })

//fs.rename(filePath,`${dirPath}/fruit.txt`)
//fs.unlinkSync(`${dirPath}/apple.txt`)

///synchonous maaane ek ek karke hogi chize eg is PHP
///asynchonous mein ek task dusre task k pura hone ka wait ni karta example of asyncronus language node ,javaScript 
// console.log("start exe....");
// setTimeout(()=>{
//     console.log("logic exe....");
// },2000)
// console.log("complete exe....");


//lecture 16
// let a = 20;
// let b = 10;
// let waitingData = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve(30);
//     },2000)
// })
// waitingData.then((data)=>{
//     b=data;
//     console.log(a+b);
    
// })
//lecture 17
//EVENT LOOP(call stack-->node API --> callback queue)





