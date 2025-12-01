import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import RecentlyWatched from "@/components/RecentlyWatched";
import { Video } from "expo-av";
import { useRef } from "react";
import { useLocalSearchParams } from "expo-router";
import api from "@/api/api";

const PlayVideo = () => {
  const { id } = useLocalSearchParams();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const fetchVideo = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await api.get(`/posts/${id}`);
      setVideo(res.data);
    } catch (err) {
      console.warn("fetchVideo error:", err?.response || err);
      setError(true);
      setMessage(err?.response?.data?.message || "Failed to fetch video.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchVideo();
  }, [fetchVideo]);

  const videoRef = useRef(null);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#000",
      }}
    >
      <View>
        {loading && !video ? (
          <View className="w-full h-[260px] bg-black flex-1 items-center justify-center">
            <ActivityIndicator size={45} color="white" />
          </View>
        ) : error ? (
          <View className="w-full h-[260px] bg-black flex-1 items-center justify-center">
            <Text className="text-red-400">{message}</Text>
          </View>
        ) : (
          <View className="w-full h-[260px] bg-black">
            <Video
              ref={videoRef}
              source={
                video?.video
                  ? { uri: video.video }
                  : require("../../assets/videos/video.mp4")
              }
              style={{ width: "100%", height: "100%" }}
              useNativeControls
              resizeMode="cover"
              shouldPlay={true}
            />
          </View>
        )}

        <View className="px-3 py-2">
          <Text className="font-bold text-xl text-white">{video?.title}</Text>
          <TouchableOpacity className="max-h-[110px] p-2 mt-4  rounded-lg  bg-placeholder">
            <Text className="  text-md  text-gray-300 ">
              {video?.description}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="mt-4">
        <RecentlyWatched />
      </View>
    </View>
  );
};

export default PlayVideo;
