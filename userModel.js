const mongoose = require('mongoose');
const userModel = require('../../mongoDB/models/userModel');

mongoose.connect('mongodb://localhost:27017/dataassociation');

const userSchema = mongoose.Schema({
    username : String,
    email : String,
    age : {
        type : Number
    },
    posts : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'posts'
        }     
    ]
})

module.exports =  mongoose.model("user", userSchema);
//create another model named posts