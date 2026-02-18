import React from "react";

import ChatListElement from "./ChatListElement";
import { useAuth } from "../contexts/AuthContext";

export default ({ handleChatSelection, fetchedData }) => {
  const { authUser, setAuthUser, isLoggedIn, setIsLoggedIn } = useAuth();

  return (
    <div>
      <h1>My chats</h1>
      {fetchedData.map((chat) => {
        const users = chat.users;
        let chatName;

        if (users.length === 2) {
          if (users[0].email === authUser.email) {
            chatName = users[1].email;
          } else {
            chatName = users[0].email;
          }
        }

        return (
          <ChatListElement
            key={chat.id}
            {...chat}
            handleChatSelection={handleChatSelection}
            chatName={chatName}
          ></ChatListElement>
        );
      })}
    </div>
  );
};
