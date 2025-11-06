const mongoose = require('mongoose');

// mongoose.connect('mongodb://localhost:27017/dataassociation'); You dont need to connect you do it in the config file mostly

const postSchema = mongoose.Schema({
    postData : String,
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'userModel'
    },
    data : {
        type : Date,
        default : Date.now
    }
})

module.exports =  mongoose.model("post", postSchema);