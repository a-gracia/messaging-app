import React, { useEffect, useState } from "react";

export default ({ setRefreshChatListKey, setChatId }) => {
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState();

  const url = "/api/user/search";

  useEffect(() => {
    if (searchValue.trim() === "") {
      setSearchResults();
      return;
    }
    const fetchData = async () => {
      try {
        const response = await fetch(url + "?email=" + searchValue);
        const data = await response.json();
        setSearchResults(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [searchValue]);

  const newChat = async (e, id) => {
    e.preventDefault();

    const url = "/api/chat";
    const postData = { chat: { id } };
    const token = document.querySelector('meta[name="csrf-token"]').content;
    const response = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "X-CSRF-Token": token,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(postData),
    });

    const data = await response.json();

    return data.id;
  };

  return (
    <div>
      <input
        type="search"
        name=""
        id=""
        placeholder="Search user"
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
      />
      <div>
        {searchResults ? (
          <div>
            {searchResults.email}
            <button
              onClick={async (e) => {
                e.preventDefault();
                setSearchValue("");
                const newChatId = await newChat(e, searchResults.id);
                setRefreshChatListKey((key) => key + 1);
                setChatId(newChatId);
              }}
            >
              Send message
            </button>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};
