const express=require("express")
const fs=require("fs")
const app=express()
const zlib=require("zlib")
const port=8000

fs.createReadStream("./sample.txt").pipe(zlib.createGzip().pipe(fs.createWriteStream("./sample_1.zip")))

app.get("/",(req,res)=>{
    const stream=fs.createReadStream("./sample.txt","utf-8")
    stream.on("data",(chunk)=>{
        res.write(chunk)
        stream.on("end",()=>res.end())
    })
})




app.listen(port,()=>console.log("Server started at PORT:8000"))