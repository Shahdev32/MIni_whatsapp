const express = require("express");
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const methodOverride = require("method-override");


app.use(express.static(path.join(__dirname,"public")));

const Chat = require("./models/chat.js");
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));


app.use(methodOverride("_method"));



main()
.then(()=>{
    console.log("connection successful");
})
.catch((err)=>console.log(err));
async function main() {
   await  mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')
}





let chat1 = new Chat({
     from: "neha",
     to:"priya",
     msg:"send me your exam sheet",
     created_at: new Date()
});

chat1.save()
.then((res)=>{
    console.log(res);
})




//index route
app.get("/chats",async(req,res)=>{
    let chats =  await Chat.find();
   // console.log(chats);
    res.render("index.ejs",{chats});
});




// new chat


app.get("/chats/new",(req,res)=>{
       res.render("new.ejs");
});



// create route
app.post("/chats", async (req, res) => {
    try {
        let { from, to, msg } = req.body;

        let newChat = new Chat({
            from,
            to,
            msg,
            created_at: new Date()
        });

        await newChat.save();
        console.log("Chat was saved");

        res.redirect("/chats");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error saving chat");
    }
});




// edit route
app.get("/chats/:id/edit", async(req,res)=>{
    let {id} = req.params;
    let chat =await Chat.findById(id);
    res.render("edit.ejs",{chat});

});

//

// update route
app.put("/chats/:id", async (req, res) => {
    try {
        let { id } = req.params;
        let { msg } = req.body; //  use message

        let updatedChat = await Chat.findByIdAndUpdate(
            id,
            { msg }, //  update correct field
            { runValidators: true, new: true }
        );

        console.log(updatedChat);
        res.redirect("/chats");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error updating chat");
    }
});




// Destory route or delete
app.delete("/chats/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const chatToBeDel = await Chat.findByIdAndDelete(id);
        console.log("Deleted chat:", chatToBeDel);
        res.redirect("/chats");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error deleting chat");
    }
});




app.get("/",(req,res)=>{
    console.log("root is working");
});











app.listen(8080,()=>{
    console.log("server is listenign on 8080");
});
