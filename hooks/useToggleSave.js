// src/hooks/useToggleSaveRN.js
import { useState, useEffect, useCallback } from "react";
import api from "@/api/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

const useToggleSaveRN = () => {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [savingPostIds, setSavingPostIds] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const raw = await AsyncStorage.getItem("user");
        if (!raw) return;
        const parsed = JSON.parse(raw);
        setLoggedInUser(parsed);
      } catch (err) {
        console.error("Error loading user:", err);
      }
    };
    fetchUser();
  }, []);

  // Check if post is saved
  const isSaved = useCallback(
    (postId) => {
      if (!loggedInUser || !loggedInUser.saves) return false;
      return loggedInUser.saves.some(
        (p) => String(p._id || p) === String(postId)
      );
    },
    [loggedInUser]
  );

  // Toggle save
  const handleToggleSave = useCallback(
    async (postId) => {
      if (!loggedInUser) {
        alert("Please sign in to save posts.");
        return;
      }
      if (savingPostIds.includes(postId)) return;

      try {
        setSavingPostIds((prev) => [...prev, postId]);

        const token = await AsyncStorage.getItem("token");
        if (!token) throw new Error("No token found");

        const res = await api.post(`/posts/${postId}/save`, {});

        if (res.data?.userSaves) {
          setLoggedInUser((prev) => ({
            ...prev,
            saves: res.data.userSaves,
          }));

          await AsyncStorage.setItem(
            "user",
            JSON.stringify({ ...loggedInUser, saves: res.data.userSaves })
          );

          return res.data.userSaves; // ⬅ NEW
        }
      } catch (err) {
        console.error("Error toggling save:", err);
        alert("Something went wrong. Try again.");
      } finally {
        setSavingPostIds((prev) => prev.filter((id) => id !== postId));
      }
    },
    [loggedInUser, savingPostIds]
  );

  return {
    handleToggleSave,
    isSaved,
    isSaving: (postId) => savingPostIds.includes(postId),
    loggedInUser,
  };
};

export default useToggleSaveRN;
