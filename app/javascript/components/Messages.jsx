import React, { useState, useEffect } from "react";
import useMessages from "../hooks/useMessages";
import { useAuth } from "../contexts/AuthContext";

export default ({ chatId }) => {
  const { authUser, setAuthUser, isLoggedIn, setIsLoggedIn } = useAuth();
  const [newMessage, setNewMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const { fetchedData, error, loading } = useMessages(chatId, refreshKey);

  if (loading) {
    return "Loading";
  }

  if (error) {
    return "Error";
  }

  const sendMessage = async (messageContent) => {
    const url = `/api/chat/new_message/${chatId}`;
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
    setRefreshKey((key) => key + 1);
  };

  const messageList = fetchedData.map((message) => (
    <p>
      {message.sender.email === authUser.email ? "You" : message.sender.email}:{" "}
      {message.message}
    </p>
  ));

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
            e.preventDefault();
            sendMessage(newMessage);
            setNewMessage("");
          }}
        >
          Send
        </button>
      </form>
    </>
  );
};
