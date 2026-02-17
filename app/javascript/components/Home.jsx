import React, { useEffect, useState } from "react";
import Layout from "./Layout";
import ChatList from "./ChatList";
import Messages from "./Messages";
import useMessages from "../hooks/useMessages";

export default () => {
  const [chatId, setChatId] = useState(0);

  const handleChatSelection = (id) => {
    setChatId(id);
  };

  return (
    <>
      <Layout>
        <ChatList handleChatSelection={handleChatSelection} />
        <Messages chatId={chatId} />
      </Layout>
    </>
  );
};
