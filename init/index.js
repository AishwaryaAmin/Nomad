//initialization code for the database

const mongoose = require("mongoose"); //
const initData = require("./data.js");
const Listing = require("../models/listings.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  await Listing.insertMany(initData.data);//.data is a key data  in data.js
  console.log("data was initialized");
};

initDB();


//async - Makes a function asynchronous
//await - Pauses the execution of the async function until the Promise is resolved
//mongoose.connect - Connects to the MongoDB database
//mongoose - A library that provides a schema-based solution to model your application data
//Listing.deleteMany - Deletes all documents in the Listing collection
//Listing.insertMany - Inserts multiple documents into the Listing collection
//initData.data - The initial data to be inserted into the database
//MONGO_URL - The URL of the MongoDB database to connect to
//initDB - A function that initializes the database by deleting existing listings and inserting new ones
//initData - A module that contains the initial data to be inserted into the database
//mongoose.connect - Connects to the MongoDB database using the provided URL
//Listing - A Mongoose model representing the listings collection in the database
//main - An async function that connects to the MongoDB database




//basic syntax of form method is <form method="POST" action="/submit">
// The method attribute specifies how to send form data
// <form method="POST" action="/listings/<%= listing._id %>?_method=PUT"></form> basic syntax for PUT method
// The action attribute specifies where to send the form data when the form is submitted
// The _method query parameter is used to override the HTTP method for the form submission
// The method attribute can be GET, POST, PUT, DELETE, etc.
