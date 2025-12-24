import express from "express";

const app = express();
const port = 3000;

const loggerMiddleware = (req,res,next)=>{
    console.log(`Request url: ${req.originalUrl} - Method : ${req.method} `);
    next();
}


app.use(loggerMiddleware);
app.use(express.json());


app.get('/',(req,res)=>{
    res.send("welcome to thedff hodmepage")
});

app.get('/about',(req,res)=>{
    res.send("welcome to about page")
});



app.get('/user/:id',(req,res)=>{
    const userId = req.params.id;
    res.send(`User Id is ${userId}`)
});

app.get('/crash',(req,res,next)=>{

    const err = new Error('This is a test')
    next(err);
});

app.get('/throw', (req, res) => {
    throw new Error("Throdfgdfwn error");
});

app.use((err,req,res,next)=>{
    //console.log(err.stack);
    res.status(500).send('Something went wrong');
});

app.listen(port,()=>{
    console.log(`Server is running at port : ${port}`)
});