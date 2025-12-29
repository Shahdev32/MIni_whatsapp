const mongoose = require('mongoose');
const Chat = require("./models/chat.js");

main()
.then(()=>{
    console.log("connection successful");
})
.catch((err)=>console.log(err));
async function main() {
   await  mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')
}
 

// const Chat = mongoose.model('Chat', chatSchema);

let allchats = [
    {
        from: "neha",
        to: "priya",
        msg: "send me your exam sheet",
        created_at: new Date()
    },
    {
        from: "priya",
        to: "neha",
        msg: "okay, I will send it",
        created_at: new Date()
    },
    {
        from: "neha",
        to: "priya",
        msg: "thanks ",
        created_at: new Date()
    }
];

Chat.insertMany(allchats)
.then((data) => {
    console.log("Chats inserted successfully:", data);
})
.catch((err) => {
    console.log(err);
});


