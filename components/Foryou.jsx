import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import ForyouCard from "./ForyouCard";
import ForyouPlaceholder from "./placeholders/ForyouPlaceholder";
import api from "@/api/api";

const Foryou = ({ refreshing }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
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

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/posts/all-posts");
      setData(res.data.posts || []);
    } catch (err) {
      console.warn(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    if (refreshing) fetchPosts();
  }, [refreshing]);

  // Filter videos based on active tab
  const filteredVideos =
    activeTab === "For you"
      ? data
      : data.filter((v) => v.category === activeTab);

  // Render tabs
  const renderTabs = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 16,
        alignItems: "center",
        gap: 32,
        marginTop: 40,
        marginBottom: 16,

        paddingLeft: 16,
        paddingRight: 16,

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
                width: "100%",
                borderRadius: 3,
                backgroundColor: "#FFBE46",
              }}
            />
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Tabs at the top */}
      {renderTabs()}

      {/* Loading placeholders */}
      {loading && filteredVideos.length === 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 30 }}
        >
          <ForyouPlaceholder />
          <ForyouPlaceholder />
          <ForyouPlaceholder />
          <ForyouPlaceholder />
        </ScrollView>
      ) : (
        <FlatList
          data={filteredVideos}
          renderItem={({ item }) => (
            <ForyouCard
              postId={item._id}
              image={item.poster}
              title={item.title}
            />
          )}
          keyExtractor={(item) => item._id}
          horizontal // Horizontal scrolling posts
          showsHorizontalScrollIndicator={false}
          ListEmptyComponent={() => (
            <View style={{ padding: 20, alignItems: "center" }}>
              <Text>No posts found.</Text>
            </View>
          )}
          style={{ marginBottom: 30 }}
        />
      )}
    </View>
  );
};

export default Foryou;
