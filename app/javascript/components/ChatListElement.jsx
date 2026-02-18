import React from "react";

export default ({ id, name, handleChatSelection, chatName }) => {
  return (
    <div
      className="list-element"
      onClick={(e) => {
        e.preventDefault();
        handleChatSelection(id);
      }}
    >
      {chatName}
    </div>
  );
};
