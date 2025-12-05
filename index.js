const express= require("express");
const path= require('path')

const cookieParser= require('cookie-parser');
const { connectToMongoDB}= require("./connect");
const{ restrictToAuthenticated } = require('./middleware/auth');
const urlRoute= require("./routes/url");
const staticRoute= require('./routes/staticRouter')
const app= express();
const URL = require("./models/url");

const userRoute= require('./routes/user');

const PORT= 3000;

connectToMongoDB('mongodb://localhost:27017/shorturlnew')
.then(console.log("mongo connected"));

app.set("view engine", "ejs");
app.set('views',path.resolve('./views') );

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());

app.get("/", async (req, res) => {
    const allUrls = await URL.find({});
    return res.render("home", { urls: allUrls });
});


// app.use("/test", async(req,res)=>{
//     const allUrls= await URL.find({});
//     return res.render('home');
// })
app.get("/test", async (req, res) => {
    const allUrls = await URL.find({});
    return res.render("home", { urls: allUrls });
});


app.use("/url",restrictToAuthenticated,  urlRoute);
app.use("/user", userRoute);
app.use('/', staticRoute)
app.get('/url/:shortId', async (req, res) => {
    const shortId= req.params.shortId;
    const entry= await URL.findOneAndUpdate({
        shortId
    }, {$push: {
    visitHistory: { timestamp: Date.now() }
},
}
);
 if (!entry) return res.status(404).send('Short URL not found');
res.redirect(entry.redirectURL);
})


app.listen(PORT, ()=> console.log("server started"));
