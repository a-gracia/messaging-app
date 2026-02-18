import React from "react";
import { useState, useEffect } from "react";

export default (refreshChatListKey) => {
  const [fetchedData, setFetchedData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/chat/")
      .then((response) => {
        if (response.status >= 400) {
          throw new Error("server error");
        }
        return response.json();
      })
      .then((response) => setFetchedData(response))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, [refreshChatListKey]);

  return { fetchedData, error, loading };
};
