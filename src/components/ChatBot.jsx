import { useState } from "react";
import "./ChatBot.css"

function ChatBot() {

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {

    let botReply = "Sorry, mujhe samajh nahi aaya.";

    if(input.toLowerCase().includes("address")){
      botReply = "RK Enterprises, Near Sonal Lal Jha Shakuntala Devi Mahila Degree College, Gorakhpur.";
    }

    if(input.toLowerCase().includes("product")){
      botReply = "Yaha electrical items aur hardware products milte hain.";
    }

    setMessages([...messages, {user: input}, {bot: botReply}]);
    setInput("");
  };

  return (
    <div>

      <div className="chat-icon" onClick={()=>setOpen(!open)}>
        💬
      </div>

      {open && (
        <div className="chat-window">

          <h3>Help Chat</h3>

          <div className="chat-messages">
            {messages.map((msg, i)=>(
              <div key={i}>
                {msg.user && <p><b>You:</b> {msg.user}</p>}
                {msg.bot && <p><b>Bot:</b> {msg.bot}</p>}
              </div>
            ))}
          </div>

          <input
            type="text"
            placeholder="Ask something..."
            value={input}
            onChange={(e)=>setInput(e.target.value)}
          />

          <button onClick={sendMessage}>Send</button>

        </div>
      )}

    </div>
  );
}

export default ChatBot;