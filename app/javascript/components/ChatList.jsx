import React, { useState } from "react";
import useChatList from "../hooks/useChatList";
import ChatListElement from "./ChatListElement";

export default ({ handleChatSelection, fetchedData }) => {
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
