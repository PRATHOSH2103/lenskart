const mongoose = require("mongoose");

const dataschema = mongoose.Schema({
    name:{

        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    lastname:{
        type:String,
        required:true
    },

});

module.exports = mongoose.model("logindata", dataschema)