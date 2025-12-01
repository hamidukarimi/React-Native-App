import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  // RefreshControl,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import ForyouCard from "./ForyouCard";
import ForyouPlaceholder from "./placeholders/ForyouPlaceholder";
import api from "@/api/api";

const Foryou = () => {
  // const [refreshing, setRefreshing] = useState(false);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await api.get("/posts/all-posts");
      setData(res.data);
    } catch (err) {
      console.warn("fetchTrendings error:", err?.response || err);
      setMessage(err?.response?.data?.message || "Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Pull-to-refresh handler
  // const onRefresh = async () => {
  //   setRefreshing(true);
  //   await fetchPosts();
  //   setRefreshing(false);
  // };

  const videos = data?.posts || [];

  const [activeTab, setActiveTab] = useState("For you");
  const tabs = [
    "For you",
    "Quran",
    "Hadith",
    "Lectures",
    "Seerah",
    "Fiqh",
    "Dua & Dhikr",
    "Kids",
  ];

  const getFilteredVideos = () => {
    if (activeTab === "For you") return videos;
    return videos.filter((v) => v.category === activeTab);
  };

  // Helper function to split array into chunks
  const chunkArray = (arr, chunkSize) => {
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  };

  const renderVideoRows = () => {
    const filteredVideos = getFilteredVideos();
    const rows = chunkArray(filteredVideos, 5);

    return rows.map((row, index) => (
      <ScrollView
        key={index}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 16 }}
      >
        {row.map((video) => (
          <ForyouCard
            key={video._id}
            postId={video._id}
            image={video.poster}
            title={video.title}
          />
        ))}
      </ScrollView>
    ));
  };

  if (loading && !data) {
    return (
      <View className="mb-3">
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView
    className="mb-7 flex-1 "
    
      
  
    //   refreshControl={
    //   <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
    // }
    >
      {/* Tabs */}
      <View style={{ marginTop: 20, marginBottom: 15 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            alignItems: "center",
            paddingLeft: 16,
            paddingRight: 16,
            gap: 32,
            borderBottomWidth: 1,
            borderBottomColor: "#333",
          }}
          
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{ alignItems: "center", paddingVertical: 10 }}
            >
              <View style={{ alignItems: "center" }}>
                <Text
                  style={{
                    color: activeTab === tab ? "#fff" : "#999",
                    fontWeight: activeTab === tab ? "600" : "400",
                  }}
                >
                  {tab}
                </Text>
                {activeTab === tab && (
                  <View
                    style={{
                      marginTop: 4,
                      height: 4,
                      borderRadius: 3,
                      backgroundColor: "#FFBE46",
                      alignSelf: "stretch",
                    }}
                  />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading && !data ? (
        <View className="flex-col gap-7">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <ForyouPlaceholder />
            <ForyouPlaceholder />
            <ForyouPlaceholder />
            <ForyouPlaceholder />
          </ScrollView>
        </View>
      ) : (
        <>{renderVideoRows()}</>
      )}
    </ScrollView>
  );
};

export default Foryou;
