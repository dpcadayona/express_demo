import express from "express";
import db from "./db.js"

const app = express(); //pinakaserver
app.use(express.json());
app.use(express.urlencoded({ extended: false}));

app.get("/", (req, res) => {
    res.send("Hello World!")
}); // route and callback

app.get("/animes", (req, res) => {
    var animes = db.getAnimes();
    res.send(animes);
});

app.get("/greet", (req,res) => {
    //ACESS THE "name" URL PARAMETER
    // req.query.<URL PARAM>
    var name =! req.query.name ?
        "User": req.query.name;
    res.send(`Hello ${name}!!`)
})

app.post("/signin", (req, res) => {
    // ACESS BODY USING req.body
    var username = req.body.username;
    var password = req.body.password;

    //CHECK IF USERNAME AND PASSWORD EXIST
    var users = db.getUsers();
    for (var i = 0;i < users.length; i++){
        if (
            username === users[i].username &&
            password === users[i].password
        ){
            res.send(`Welcome ${username}!`);
            return;
        } else {
            res.send(`Invalid Credentials...`);
            return;
        }
    }
})

var port = 3000;
app.listen(port, () => {
    console.log(`Server started at port ${port}`)
});

//method with route = endpoint
//https://www.reddit.com/[r/programminghorror] <- route
//req muna bago res, req(get data from user)
//url param, ung may question mark, & for maraming url param
//isang port isang terminal
