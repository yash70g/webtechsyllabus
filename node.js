const http = require('http');
const url = require('url');
const fs=require('fs')

const sv=http.createServer((req,res)=>{
    if(req.url==='/name'){
            n=url.parese(req,url,true).query.name;
        res.writeHead(200,{'Content-Type':'text/html'});
        res.write(`<h1>My name is ${n}</h1>`);
        res.end();
        return;
    }
    res.writeHead(200,{'Content-Type':'text/html'});
    res.write('<h1>Hello World</h1>');
    res.end();
    //file stuff
    fs.readFile('index.html',(e,data)=>{
        if(e){
            res.writeHead(404,{'Content-Type':'text/html'});
            res.write('<h1>File not found</h1>');
            res.end();
        }else{
            res.writeHead(200,{'Content-Type':'text/html'});
            res.write(data);
            res.end();
        }
    })
    if(req.url==='/del'){
        fs.unlink('index.html',(e,d)=>{console.log('File deleted')})
    }
});
sv.listen(3000,()=>{
    console.log('Server is running on port 3000');
})