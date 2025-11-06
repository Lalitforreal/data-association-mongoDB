const express = require('express');
const app = express();
const path = require('path');

const userModel = require('./models/userModel');
const postModel = require('./models/posts');
const posts = require('./models/posts');



app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.use(express.static(path.join(__dirname, "public")));

app.get('/', function(req,res){
    res.send("hey");
})

app.get('/create', async function(req,res){
    let user = await userModel.create({
        username : 'lalitforreal',
        email : 'lalit@gmail.com',
        age : 20,
    });
    res.send(user);
})


app.get('/post/create', async function(req,res){
    let post = await postModel.create({
        user : "690b47a894ad86b91da02b18",
        postdata : "hey lalit here"
    })
    
    let user = await userModel.findOne({_id : "690b47a894ad86b91da02b18"});
    user.posts.push(post._id);
    await user.save();
    res.send({user , post});
})

app.listen(3000);

    // const post = await postModel.create({
    //     user : "690ad8dda2b4a9458a813086",
    //     postdata : "hello ji kaise ho"
    // })
    // let user = await userModel.findOne({_id : "690ad8dda2b4a9458a813086"});
    // user.posts.push(post._id);
    // await user.save();
    // res.send({post , user})