const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const session = require("express-session");

const routes = require("./routes/routes");

const app = express();

app.use(bodyParser.urlencoded({extended:true}));

app.use(session({
	secret: process.env.SESSION_SECRET || "cms-mini-secret",
	resave: false,
	saveUninitialized: false
}));

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
	res.locals.isAdmin = Boolean(req.session && req.session.isAdmin);
	next();
});

app.use("/",routes);

app.listen(3000,()=>{

console.log("Server running http://localhost:3000");

});