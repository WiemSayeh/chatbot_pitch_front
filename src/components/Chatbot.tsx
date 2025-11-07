import React, { useState } from "react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Hello! I’m PyFacBot 🤖. How can I assist you today?",
        },
      ]);
    }, 800);
    setInput("");
  };

  // ✅ End Experience : reload the page after a short delay
  const handleEndExperience = () => {
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  // ✅ Next Step : redirect to /next
  const handleNextStep = () => {
    window.location.href = "/next";
  };

  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      {/* Chat rectangle */}
      <div
        style={{
          width: "1000px",
          height: "65vh",
          backgroundColor: "rgba(36, 4, 48, 0.6)",
          borderRadius: "20px",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backdropFilter: "blur(10px)",
          boxShadow: "0 0 15px rgba(36, 4, 48, 0.6)",
          position: "relative",
        }}
      >
        {/* Bot name banner */}
        <div
          style={{
            position: "absolute",
            top: "15px",
            right: "20px",
            background: "rgba(0, 0, 0, 0.5)",
            padding: "8px 20px",
            borderRadius: "20px",
            backdropFilter: "blur(5px)",
            boxShadow: "0 0 10px rgba(255, 255, 255, 0.3)",
          }}
        >
          <h1
            style={{
              color: "#965eceff",
              fontFamily: "'Poppins', sans-serif",
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "1px",
              textShadow: "0 0 10px rgba(72, 7, 157, 0.6)",
              margin: 0,
            }}
          >
            PYFAC<span style={{ color: "white" }}>BOT</span>
          </h1>
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            marginBottom: "10px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginTop: "40px",
          }}
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                backgroundColor:
                  msg.sender === "user"
                    ? "rgba(150, 94, 206, 0.8)"
                    : "rgba(255, 255, 255, 0.15)",
                padding: "10px 15px",
                borderRadius: "15px",
                maxWidth: "75%",
                wordBreak: "break-word",
              }}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input bar */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: "15px",
              borderRadius: "30px",
              border: "none",
              outline: "none",
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              color: "white",
              fontSize: "16px",
            }}
          />
          <button
            onClick={handleSend}
            style={{
              padding: "15px",
              borderRadius: "50%",
              backgroundColor: "#965eceff",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            ✈️
          </button>
          <button
            style={{
              padding: "15px",
              borderRadius: "50%",
              backgroundColor: "#965eceff",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            🎤
          </button>
        </div>
      </div>

      {/* Buttons: End Experience / Next Step */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "15px",
        }}
      >
        <button
          onClick={handleEndExperience}
          style={{
            flex: 1,
            marginRight: "70px",
            padding: "12px 50px",
            borderRadius: "20px",
            border: "none",
            backgroundColor: "#6e2ab3ff",
            color: "white",
            fontWeight: 600,
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          End Experience 
        </button>

        <button
          onClick={handleNextStep}
          style={{
            flex: 1,
            padding: "12px 50px",
            borderRadius: "20px",
            border: "none",
            backgroundColor: "#6e2ab3ff",
            color: "white",
            fontWeight: 600,
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Next Step ➡️
        </button>
      </div>
    </div>
  );
}
