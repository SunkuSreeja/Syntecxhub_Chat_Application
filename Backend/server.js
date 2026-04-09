const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Message = require("./models/Message");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

io.on("connection", (socket) => {

  console.log("User Connected");

  socket.on("join_room", (room) => {
    socket.join(room);
  });

  socket.on("send_message", async (data) => {

    const newMessage = new Message(data);
    await newMessage.save();

    socket.to(data.room).emit("receive_message", data);
  });

});

server.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});