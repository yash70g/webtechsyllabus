const express=require('express');
const app=express();
const file='results.json';

app.get('/',(req,res)=>{
    res.send('Hello World');
});
app.get('/api/users',(req,res)=>{
    res.json(file).beautify();
});

// get - > get data
// post -> create data
// put -> update data
// delete -> delete data
app.get('/api/users/:id',(req,res)=>{ // query parameter
    const id=req.params.id;
    data=file.find(u=>u.id==id);
    if(data){
        res.json(data);
    }else{
        res.status(404).json({message:'User not found'});
    }
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})