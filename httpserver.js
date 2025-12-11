const http=require("http");



require("dotenv").config();
console.log("THE PORT IS",process.env.PORT);
console.log(process.env.NAME);
// const server=http.createServer((req,res)=>{
//     res.write("Hello from node Server!");
//     res.end();
// });

const server1=http.createServer((req,res)=>{
//    if(req.url==="/api/user"){
// res.setHeader("Content-Type","application/json");
// res.end(JSON.stringify({name:"pankaja",role:"student"}));

// }


const fs=require("fs");
 if(req.url==="/html"){
    const html=fs.readFileSync("index.html");
    res.setHeader("content-type","text/html");
    res.end(html);
}
else if(req.url==="/style.css"){
    const css=fs.readFileSync("style.css");
    res.setHeader("Content-Type","text/css");
    res.end(css);
}


    else if(req.url==="/about"){
        res.end("about page");
    }
    else {
        res.end("404 not found");
    }
});


server1
.listen(3000, ()=>{
    console.log("server running on http://localhost:3000");
});
