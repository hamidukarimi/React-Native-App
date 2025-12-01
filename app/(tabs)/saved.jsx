import {
  View,
  Text,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import api from "@/api/api";
import SavedCard from "@/components/SavedCard";

const SavedScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch saved posts
  const fetchSaved = useCallback(async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await api.get("/posts/me/saves");
      setData(res.data);
    } catch (err) {
      console.warn("fetchSaved error:", err?.response || err);
      setMessage(
        err?.response?.data?.message || "Failed to fetch saved posts."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSaved();
  }, [fetchSaved]);

  // Pull-to-refresh handler
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchSaved();
    setRefreshing(false);
  };

  const videos = data?.posts || [];

  // Initial loading
  if (loading && !data) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  return (
    <View className="bg-black flex-1 p-4">
      <Text className="text-white text-xl mb-3">Saved</Text>

      {message ? <Text className="text-red-400 mb-3">{message}</Text> : null}

      <FlatList
        data={videos}
        numColumns={2}
        keyExtractor={(item) => item._id}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SavedCard
            postId={item._id}
            image={item.poster}
            title={item.title}
            onUnsaved={() => {
              setData((prev) => ({
                ...prev,
                posts: prev.posts.filter((v) => v._id !== item._id),
              }));
            }}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          !loading && (
            <Text className="text-gray-400 mt-4 text-center">
              No saved posts yet.
            </Text>
          )
        }
      />
    </View>
  );
};

export default SavedScreen;
