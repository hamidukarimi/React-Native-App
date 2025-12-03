import { View, Text, ScrollView } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import RecentlyWatchedCard from "./RecentlyWatchedCard";
import api from "@/api/api";
import RecentlyWatchedPlaceholder from "./placeholders/RecentlyWatchedPlaceholder";

const RecentlyWatched = ({ refreshing }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await api.get("/history/watch-history");
      setData(res.data);
    } catch (err) {
      console.warn("fetchHistory error:", err?.response || err);
      setMessage(
        err?.response?.data?.message || "Failed to fetch watch history."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  // re-fetch when refreshing changes
  useEffect(() => {
    if (refreshing) {
      fetchHistory();
    }
  }, [refreshing]);

  const videos = data?.data || [];

  return (
    <View className=" mb-7">
      <Text className="ml-4 text-white font-bold text-[16px] mb-4">
        Contenue watching
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {loading && !data ? (
          <>
            <RecentlyWatchedPlaceholder />
            <RecentlyWatchedPlaceholder />
            <RecentlyWatchedPlaceholder />
            <RecentlyWatchedPlaceholder />
          </>
        ) : (
          <>
            {videos.map((video) => (
              <RecentlyWatchedCard
                key={video._id}
                postId={video._id}
                image={video.poster}
                title={video.title}
              />
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default RecentlyWatched;
