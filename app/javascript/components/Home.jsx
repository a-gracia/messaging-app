import React, { useState } from "react";
import Layout from "./Layout";
import ChatList from "./ChatList";
import Messages from "./Messages";
import SearchBox from "./SearchBox";
import useChatList from "../hooks/useChatList";

export default () => {
  const [chatId, setChatId] = useState(0);
  const handleChatSelection = (id) => {
    setChatId(id);
  };

  const [refreshChatListKey, setRefreshChatListKey] = useState(0);
  const { fetchedData, error, loading } = useChatList(refreshChatListKey);

  let chatListData;

  if (loading) {
    chatListData = <p>Loading...</p>;
  } else if (error) {
    chatListData = <p>A network error was encountered</p>;
  } else {
    chatListData = (
      <ChatList
        handleChatSelection={handleChatSelection}
        fetchedData={fetchedData}
      />
    );
  }

  return (
    <>
      <Layout>
        <div className="list-container">
          <SearchBox
            setRefreshChatListKey={setRefreshChatListKey}
            setChatId={setChatId}
          />
          {chatListData}
        </div>
        <Messages chatId={chatId} />
      </Layout>
    </>
  );
};
