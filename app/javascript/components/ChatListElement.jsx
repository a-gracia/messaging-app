import React from "react";

export default ({ id, name, handleChatSelection, chatName }) => {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        handleChatSelection(id);
      }}
    >
      {chatName}
    </button>
  );
};
