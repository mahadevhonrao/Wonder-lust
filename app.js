const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const path = require("path");
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

main().then(() => {
    console.log("connected to mongo db");
}).catch((err) => {
    console.log(err);
});
    
async function main(){
    await mongoose.connect(MONGO_URL);
}

app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req, res)=> {
    res.send("hi , i am root");
});

//index route to show all listings
app.get("/listings", async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index" , { allListings });
});

//new route
app.get("/listings/new", (req,res) => {
    res.render("listings/new");
});

//show route to show details of one listing
app.get("/listings/:id" , async (req,res) => {
    const {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show", { listing });
});

//create route
app.post("/listings" , async (req, res) => {
    try {
        const newListing = new Listing(req.body.listing);
        await newListing.save();
        res.redirect('/listings');
    } catch (err) {
        console.error('Error creating listing:', err);
        res.status(500).send('Failed to create listing');
    }
});

//edit route
app.get("/listings/:id/edit", async (req, res) => {
    const {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit", { listing } );
});

//update route
app.put("/listings/:id", async (req, res) => {
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    res.redirect("/listings");
});

//delete route
app.delete("/listings/:id", async (req, res) => {
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
});

app.listen(8080, () => {
    console.log("server is listening to port 8080");
});
