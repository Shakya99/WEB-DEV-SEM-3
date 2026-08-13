// //import fs from 'fs'
// const fs=require('fs')
// //fs.writeFileSync("index.txt","hiiii")

// //let data = fs.readFileSync("index.txt")
// //console.log(data.toString(),"hheheeheheh")
// fs.unlinkSync("new.txt")
// fs.rmdirSync("new.txt")
// console.log("1 ")

// fs.writeFile("home.txt", "hello", () => {

//   console.log("maiii");
// });
// console.log("2 ")
// console.log("A ")
// let os=require('os')
// console.log(os.uptime()/3600)
// console.log(os.cpus())
// console.log(os.arch())

// let http= require("http")
//  let server=http.createServer((req,res)=>{
//     res.end("hello")
// })
//  server.listen(3000,()=>{
//     console.log("server is running ")
// })
// let http= require("http")
let server=http.createServer((req,res)=>{
    if (req.url === "/") {
        res.end("hello")
    }
    else if (req.url === "/about") {
        res.end("about")
    }
})
server.listen(3000,()=>{
    console.log("server is running ")
})
