import React, { useState, useEffect } from "react";
import useMessages from "../hooks/useMessages";

export default ({ chatId }) => {
  const [newMessage, setNewMessage] = useState("");
  const { fetchedData, error, loading } = useMessages(chatId);

  const [messagesData, setMessagesData] = useState(null);

  useEffect(() => {
    setMessagesData(fetchedData);
  }, [fetchedData]);

  if (loading) {
    return "Loading";
  }

  if (error) {
    return "Error";
  }

  const sendMessage = async (e, messageContent) => {
    e.preventDefault();

    const url = `/api/chat/${chatId}`;
    const token = document.querySelector('meta[name="csrf-token"]').content;
    const postData = { chat: { messageContent } };
    const response = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "X-CSRF-Token": token,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(postData),
    });

    let data = await response.json();
    setMessagesData(data);
  };

  const messageList = messagesData
    ? messagesData.map((message) => (
        <p>
          {message.sender_id} says: {message.message}
        </p>
      ))
    : null;

  return (
    <>
      {messageList}
      <form>
        <input
          type="text"
          name="new_message"
          id="new_message"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button
          type="submit"
          onClick={(e) => {
            sendMessage(e, newMessage);
            setNewMessage("");
          }}
        >
          Send
        </button>
      </form>
    </>
  );
};
