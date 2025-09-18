const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Database = process.env.DATABASE_URI;
const PORT = process.env.PORT || 8000;


mongoose.connect(Database)
  .then(() => console.log("Database Connected Successfully !!"))
  .catch(err => console.error("Database connection error:", err));


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.send("server is running at port " + PORT);
});


const productRoute = require("./routes/productRout");
const paypalRoute = require("./routes/paypalRoute");

app.use('/product', productRoute);
app.use('/payment', paypalRoute);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});