import React from "react";
import useChatList from "../hooks/useChatList";
import ChatListElement from "./ChatListElement";

export default ({ handleChatSelection }) => {
  const { fetchedData, error, loading } = useChatList();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>A network error was encountered</p>;

  return (
    <div>
      <h1>My chats</h1>
      {fetchedData.map((chat) => (
        <ChatListElement
          key={chat.id}
          {...chat}
          handleChatSelection={handleChatSelection}
        ></ChatListElement>
      ))}
    </div>
  );
};
