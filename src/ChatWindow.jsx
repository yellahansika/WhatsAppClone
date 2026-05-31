import { useState } from "react";
import { useWhatsApp } from "./WhatsAppContext";
import { Avatar, IconButton } from "./UIComponents";
import SearchIcon from "@mui/icons-material/Search";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import MicIcon from "@mui/icons-material/Mic";
import SendIcon from "@mui/icons-material/Send";

const ChatWindow = () => {
  const { activeChat, sendMessage } = useWhatsApp();
  const [inputText, setInputText] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      sendMessage(inputText);
      setInputText("");
    }
  };

  if (!activeChat) {
    return (
      <div className="chat-window empty-chat">
        <div className="empty-chat-content">
          <h2>WhatsApp Web</h2>
          <p>Send and receive messages without keeping your phone online.</p>
          <p>Use WhatsApp on up to 4 linked devices and 1 phone at the same time.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-info">
          <Avatar src={activeChat.avatar} alt={activeChat.name} />
          <div className="chat-header-text">
            <span className="chat-header-name">{activeChat.name}</span>
            <span className="chat-header-status">online</span>
          </div>
        </div>
        <div className="chat-header-actions">
          <IconButton title="Search...">
            <SearchIcon />
          </IconButton>
          <IconButton title="Menu">
            <MoreVertIcon />
          </IconButton>
        </div>
      </div>

      <div className="chat-messages">
        {activeChat.messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-wrapper ${msg.isMine ? "mine" : "theirs"}`}
          >
            <div className="message-bubble">
              <span className="message-text">{msg.text}</span>
              <span className="message-time">{msg.time}</span>
            </div>
          </div>
        ))}
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <IconButton title="Emoji">
          <InsertEmoticonIcon />
        </IconButton>
        <IconButton title="Attach">
          <AttachFileIcon sx={{ transform: "rotate(45deg)" }} />
        </IconButton>
        <input
          type="text"
          placeholder="Type a message"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="message-input"
        />
        {inputText.trim() ? (
          <IconButton title="Send" onClick={handleSend}>
            <SendIcon sx={{ color: "#54656f" }} />
          </IconButton>
        ) : (
          <IconButton title="Voice Message">
            <MicIcon />
          </IconButton>
        )}
      </form>
    </div>
  );
};

export default ChatWindow;