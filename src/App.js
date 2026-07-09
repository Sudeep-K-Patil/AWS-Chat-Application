import React, { useState, useEffect } from "react";
import { API, graphqlOperation, Auth } from "aws-amplify";
import { withAuthenticator } from "@aws-amplify/ui-react";
import { listMessages } from "./graphql/queries";
import { createMessage } from "./graphql/mutations";
import { onCreateMessage } from "./graphql/subscriptions";
import "./styles.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState(null);

  // Get current user
  useEffect(() => {
    Auth.currentAuthenticatedUser()
      .then(userData => setUser(userData.username))
      .catch(err => console.log(err));
  }, []);

  // Fetch messages and subscribe to new ones
  useEffect(() => {
    fetchMessages();

    const subscription = API.graphql(graphqlOperation(onCreateMessage)).subscribe({
      next: ({ value }) => {
        const newMessage = value.data.onCreateMessage;
        setMessages(prev => [...prev, newMessage]);
      },
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchMessages = async () => {
    try {
      const messageData = await API.graphql(graphqlOperation(listMessages));
      setMessages(messageData.data.listMessages.items);
    } catch (err) {
      console.log("Error fetching messages", err);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const message = {
      user,
      text: input,
      createdAt: new Date().toISOString(),
    };
    try {
      await API.graphql(graphqlOperation(createMessage, { input: message }));
      setInput("");
    } catch (err) {
      console.log("Error sending message", err);
    }
  };

  return (
    <div className="app">
      <h1>Cloud Chat App</h1>
      <div className="chat-window">
        {messages.map(msg => (
          <div key={msg.id} className={`message ${msg.user === user ? "own" : ""}`}>
            <strong>{msg.user}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <div className="input-area">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default withAuthenticator(App);
