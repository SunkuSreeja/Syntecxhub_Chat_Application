import React, { useState } from "react";
import io from "socket.io-client";
import "../App.css";

const socket = io("http://localhost:5000");

function Chat() {

  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);

  const joinRoom = () => {
    if (username !== "" && room !== "") {
      socket.emit("join_room", room);
    }
  };

  const sendMessage = async () => {

    if (message !== "") {

      const messageData = {
        room: room,
        username: username,
        message: message,
        time: new Date().toLocaleTimeString()
      };

      await socket.emit("send_message", messageData);
      setMessageList((list) => [...list, messageData]);
      setMessage("");
    }
  };

  socket.on("receive_message", (data) => {
    setMessageList((list) => [...list, data]);
  });

  return (

    <div className="chatContainer">

      <div className="joinChatContainer">

        <h2>Real-Time Chat</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          placeholder="Room ID"
          onChange={(e) => setRoom(e.target.value)}
        />

        <button onClick={joinRoom}>Join Room</button>

      </div>

      <div className="chat-window">

        <div className="chat-body">

          {messageList.map((msg, index) => {

            return (
              <div key={index} className="message">
                <p><b>{msg.username}</b>: {msg.message}</p>
                <span>{msg.time}</span>
              </div>
            );
          })}

        </div>

        <div className="chat-footer">

          <input
            value={message}
            placeholder="Message..."
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={sendMessage}>Send</button>

        </div>

      </div>

    </div>
  );
}

export default Chat;