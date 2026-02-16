import React from "react";
import useChatList from "../hooks/useChatList";

export default () => {
  const { fetchedData, error, loading } = useChatList();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>A network error was encountered</p>;

  return (
    <div>
      <h1>My chats</h1>
      {fetchedData}
    </div>
  );
};
