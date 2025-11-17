const express = require("express");

const bcrypt = require("bcryptjs")

const dataschema = require("./schema/schema");

const cors = require("cors");

const dotenv = require("dotenv");

// const router = require("./controller/router");

dotenv.config();


const mongoose = require("mongoose");

const app = express();

app.use(cors());

app.use(express.json());

// app.use("/api", router);

mongoose.connect(process.env.DB)
    .then(() => {
        console.log("DB is connected successfully");

    })
    .catch(() => {
        console.log("DB Isn't connected");

    })

app.get("/readData", async (req, res) => {
    try {
        let getData = await dataschema.find();
        res.json(getData);
    } catch (error) {

        res.json(error);
    }
});

// post

app.post("/postData", async (req, res) => {

 try {
        //  let hasspass = await bcrypt.hash(req.body.password, 10);
 
         const createData = new dataschema({
             ...req.body,
            //  password: hasspass
         });
 
        //  let duplicateEmail = await dataschema.findOne({email: req.body.email});
 
        //  console.log(duplicateEmail);
 
        //  if(duplicateEmail) return res.json("email already exist")
         
 
         let saveData = await createData.save();
         res.json({ msg: "data added successfully ", saveData })
     } catch (error) {
 
         res.json(error);
     }
});

app.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`);

});