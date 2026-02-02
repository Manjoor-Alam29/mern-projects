if(process.env.NODE_ENV != "production"){
        require('dotenv').config();
}

const express = require ("express");
const app = express()
const mongoose = require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderLust";
const path = require("path");
const methodoverride =require("method-override");
const ejsmate = require("ejs-mate");
const expressError = require("./utils/expressError.js");
const listingsRoute = require("./routes/listing.js");
const reviewsRoute = require("./routes/review.js");
const userRoute = require("./routes/user.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const user = require("./models/user.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended : true}));
app.use(methodoverride("_method"));
app.engine("ejs", ejsmate);
app.use(express.static(path.join(__dirname, "/public")));

const sessionOption = {
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge :7 * 24 * 60 * 60 * 1000,
        httpOnly : true,
    },
};



//==========mongoDB connection=========
main().then(()=>{
    console.log("DB is connected ");
})
.catch((err)=>{
    console.log(err);
});

async function main() {
    mongoose.connect(MONGO_URL); 
};


app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(user.authenticate()));

passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());


app.use((req ,res ,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
    
});


//=========router lilnking======
app.use("/listings",listingsRoute);
app.use("/listings/:id/reviews",reviewsRoute);
app.use("/",userRoute);


//===========error handiling==============
app.use((req, res, next)=>{
    next(new expressError(404 , "page not found"));
});

app.use((err, req,res,next)=>{
    let  {statusCode=500, message="something went wrong"}= err;
    res.status(statusCode).render("error.ejs",{message});
});

app.listen(8080 , ()=>{
    console.log("Sever is listening to the port 8080")
});


