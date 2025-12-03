import { View, Text, ScrollView } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import TrendingCard from "./TrendingCard";
import api from "@/api/api";
import TrendingPlaceholder from "./placeholders/TrendingPlaceholder";

const Trending = ({ refreshing }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchTrendings = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await api.get("/trendings/trending");
      setData(res.data);
    } catch (err) {
      console.warn("fetchTrendings error:", err?.response || err);
      setMessage(err?.response?.data?.message || "Failed to load profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTrendings();
  }, [fetchTrendings]);

  // re-fetch when refreshing changes
  useEffect(() => {
    if (refreshing) {
      fetchTrendings();
    }
  }, [refreshing]);

  const trendings = data?.data || [];

  if (loading && !data) {
    return (
      <View className="mb-3">
        <Text className="ml-4 text-white font-bold text-[19px] mb-4">
          Trending
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          // contentContainerStyle={{ gap: 13 }}
        >
          <TrendingPlaceholder />
          <TrendingPlaceholder />
          <TrendingPlaceholder />
          <TrendingPlaceholder />
        </ScrollView>
      </View>
    );
  }

  return (
    <View className="mb-3">
      <Text className="ml-4 text-white font-bold text-[19px] mb-4">
        Trending
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        // contentContainerStyle={{ gap: 13 }}
      >
        {trendings.map((card, idx) => (
          <TrendingCard key={idx} image={card.poster} title={card.title} />
        ))}
      </ScrollView>
    </View>
  );
};

export default Trending;
