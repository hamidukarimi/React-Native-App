import { router } from "expo-router";
import React, { useState, useCallback } from "react";
import { ScrollView, Text, RefreshControl } from "react-native";
import Header from "@/components/Header";
import Trending from "@/components/Trending";
import RecentlyWatched from "@/components/RecentlyWatched";
import Foryou from "@/components/Foryou";

export default function Home() {
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0); // used to remount content

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    // Increment the key to force re-render of content
    setRefreshKey((prev) => prev + 1);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  return (
    <ScrollView
      className="bg-black "
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Header onPress={() => router.push("/(tabs)/search")} />

      {/* Scrollable content */}
      <ScrollView
        className="w-full bg-black pt-3 "
        showsVerticalScrollIndicator={false}
      >
        <Trending refreshing={refreshing} />
        <Foryou refreshing={refreshing} />

        <RecentlyWatched refreshing={refreshing} />
      </ScrollView>

      <Text>{"\n"}</Text>
      <Text>{"\n"}</Text>
    </ScrollView>
  );
}
