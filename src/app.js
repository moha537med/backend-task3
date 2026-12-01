// Express 
const express = require("express");

const app = express();

// const port = 3000;
const port = process.env.PORT || 3000;


// ===================  Dynamic Paths  ===================
app.set("view engine" , "hbs");

const hbs = require("hbs");
hbs.registerPartials(path.join(__dirname , "../views/partials"));

// index.hbs file
app.get("/" , (req , res) => {
    res.render("index" , {
        title:"Home Page",
        name:"Mohamed",
        description:"This is the home page description",
    })
})

// service.hbs file
app.get("/service" , (req , res) => {
    res.render("service" , {
        title:"Service Page",
        name:"Mohamed",
        age:24,
        city:"Asyut",
        image:"../public/images/chesse burger.jpg",
        description:"This is the service page description",
    })
})

// team.hbs file
app.get("/team" , (req , res) => {
    res.render("team" , {
        title:"Team Page",
        name:"Ahmed",
        age:22,
        city:"Cairo",
        image:"../public/images/trainer2.webp",
        description:"This is the team page description",
    })
})

// api.js file  (apiLocation and forecast functions)
const api = require("./api");

app.get("/weather" , (req , res) => {
    if(!req.query.address){
        return res.send({
            error:"You must provide an address"
        })
    }

    api.apiLocation(req.query.address , (error , data)=> {
        if(error){
            return res.send({error});
        }

        api.forecast(data.lat , data.lon , (error , forecastData)=> {
            if(error){
                return res.send({error});
            }
            res.send({
                location:req.query.address,
                forecast:forecastData
            })
        })
    });
})


app.get("*" , (req , res) => {
    res.send("404 Page Not Found");
})




// Listen to the port
app.listen(port , ()=> {
    console.log(`Application run on port ${port}`);
})


