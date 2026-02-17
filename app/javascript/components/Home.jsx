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

  const { fetchedData, error, loading } = useMessages(chatId);

  let messages;

  if (loading) {
    messages = "Loading";
  } else if (error) {
    messages = "Error";
  } else {
    messages = <Messages messageData={fetchedData} />;
  }
  return (
    <>
      <Layout>
        <ChatList handleChatSelection={handleChatSelection} />
        {messages}
      </Layout>
    </>
  );
};
