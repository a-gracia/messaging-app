import React from "react";
import { useState, useEffect } from "react";

export default (id) => {
  const [fetchedData, setFetchedData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    // Reset states
    setLoading(true);
    setError(null);
    setFetchedData(null);

    fetch(`/api/chat/${id}`)
      .then((response) => {
        if (response.status >= 400) {
          throw new Error("server error");
        }
        return response.json();
      })
      .then((response) => setFetchedData(response))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, [id]);
  console.log(fetchedData);
  console.log(error);
  console.log(loading);
  return { fetchedData, error, loading };
};
