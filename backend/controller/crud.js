
const bcrypt = require("bcryptjs");

const dataschema = require("../schema/schema");

const getMethod = async (req, res) => {

    try {
        let getData = await dataschema.find();
        res.json(getData);
    } catch (error) {

        res.json(error);
    }
};
const postMethod = async (req, res) => {

    try {
        let hasspass = await bcrypt.hash(req.body.password, 10);

        const createData = new dataschema({
            ...req.body,
            password: hasspass
        });

        let duplicateEmail = await dataschema.findOne({email: req.body.email});

        console.log(duplicateEmail);

        if(duplicateEmail) return res.json("email already exist")
        

        let saveData = await createData.save();
        res.json({ msg: "data added", saveData })
    } catch (error) {

        res.json(error);
    }
};
const loginMethod = async (req, res) => {

    try {
      
        let existingEmail = await dataschema.findOne({email: req.body.email});

        if(!existingEmail) return res.status(500).json("email not exist")
        
        
        console.log(existingEmail);

        
        let existingPass = await bcrypt.compare(
            req.body.password,
            existingEmail.password
        );

         if(!existingPass) return res.status(500).json("password not exist")

    } catch (error) {

        res.json(error);
    }
};






module.exports = { getMethod, postMethod , loginMethod }