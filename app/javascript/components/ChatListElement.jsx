import React from "react";

export default ({ id, name, handleChatSelection }) => {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        handleChatSelection(id);
      }}
    >
      {name}
    </button>
  );
};
