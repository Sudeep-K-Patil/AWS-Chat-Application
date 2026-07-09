import React, { useState, useEffect } from "react";
import { API, graphqlOperation } from "aws-amplify";
import { listMessages } from "../graphql/queries";
import { createMessage } from "../graphql/mutations";
import { onCreateMessage } from "../graphql/subscriptions";

export default function ChatRoom({ user }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetchMessages();
    const subscription = API.graphql(graphqlOperation(onCreateMessage))
      .subscribe({
        next: ({ value }) => {
          setMessages(prev => [...prev, value.data.onCreateMessage]);
        }
      });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchMessages() {
    const msgData = await API.graphql(graphqlOperation(listMessages));
    setMessages(msgData.data.listMessages.items);
  }

  async function sendMessage() {
    if (text.trim() === "") return;
    await API.graphql(graphqlOperation(createMessage, {
      input: { text, user: user.username, createdAt: new Date().toISOString() }
    }));
    setText("");
  }

  return (
    <div>
      <h3>Chat Room</h3>
      <div style={{ height: "200px", overflowY: "scroll", border: "1px solid black" }}>
        {messages.map((msg, i) => (
          <p key={i}><b>{msg.user}:</b> {msg.text}</p>
        ))}
      </div>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Message..." />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
