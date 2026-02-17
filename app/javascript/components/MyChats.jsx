import React from "react";
import useChatList from "../hooks/useChatList";

export default () => {
  const { fetchedData, error, loading } = useChatList();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>A network error was encountered</p>;
  console.log(fetchedData);
  return (
    <div>
      <h1>My chats</h1>
      {fetchedData.map((chat) => (
        <h1>{chat.name}</h1>
      ))}
    </div>
  );
};
