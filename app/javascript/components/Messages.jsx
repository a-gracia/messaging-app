import React from "react";

export default ({ messageData }) => {
  const messageList = messageData.map((message) => (
    <p>
      {message.sender_id} says: {message.message}
    </p>
  ));

  return <>{messageList}</>;
};
