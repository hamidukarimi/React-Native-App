import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { useRouter } from "expo-router";
import api from "@/api/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import RecentlyWatched from "@/components/RecentlyWatched";

// fallback avatar image
const FALLBACK_AVATAR =
  "https://i.pinimg.com/736x/27/5f/99/275f99923b080b18e7b474ed6155a17f.jpg";

const Profile = () => {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [userLogedIn, setUserLogedIn] = useState(null);
  const [userStateMSG, setUserStateMSG] = useState("");
  const [userStateLoading, setUserStateLoading] = useState(false);

  const checkUserState = useCallback(async () => {
    setUserStateLoading(true);

    try {
      const token = await AsyncStorage.getItem("token");

      if (!token) {
        setUserLogedIn(false);
        setUserStateMSG("No token found. Please login again.");
        setUserStateLoading(false);
        return;
      }

      setUserLogedIn(true);
      setUserStateMSG("User is logged in.");
      setUserStateLoading(false);
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to check user state.");
      setUserStateLoading(false);
      setUserLogedIn(false);
    }
  }, []); // empty array → function never changes

  useEffect(() => {
    checkUserState();
  }, [checkUserState]);

  const fetchMyProfile = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await api.get("/users/me");
      setUser(res.data);
    } catch (err) {
      console.warn("fetchMyProfile error:", err?.response || err);
      setMessage(err?.response?.data?.message || "Failed to load profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyProfile();
  }, [fetchMyProfile]);

  // Pull-to-refresh handler
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMyProfile();
    await checkUserState();
    setRefreshing(false);
  };

  const person = useMemo(
    () => ({
      fullName:
        (user?.name || "") + (user?.lastname ? ` ${user?.lastname}` : ""),
      handle: user?.username ? `@${user.username}` : "@no_username",
      bio: user?.bio ?? "",
      avatar: user?.profilePic ?? FALLBACK_AVATAR,
    }),
    [user]
  );

  const handleSignUp = () => {
    router?.push?.("/(pages)/Register");
  };

  const handleLogout = async () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          try {
            await AsyncStorage.removeItem("token");
            await checkUserState();
            await fetchMyProfile();
            setUser("");

            // router.replace("/Register");
          } catch (err) {
            console.warn("logout error", err);
            setMessage("Failed to log out. Try again.");
          }
        },
      },
    ]);
  };

  if (loading && !user) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView
        className="flex-1 px-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header: Back / Title / Settings */}
        <View className="flex-row items-center justify-between py-3">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 bg-[#282828] justify-center items-center rounded-md"
            accessible
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Icon name="arrow-left" size={20} color="#fff" />
          </TouchableOpacity>

          <Text className="text-white text-lg font-bold text-[18px]">
            Profile
          </Text>

          {!userLogedIn && (
            <TouchableOpacity
              className="px-3 h-10 bg-primary justify-center items-center rounded-md"
              accessible
              accessibilityRole="button"
              accessibilityLabel="Open sign up"
              onPress={handleSignUp}
            >
              <Text className="text-white">Sign Up</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Avatar + stats */}
        <View className="flex-row items-center mt-4">
          <Image
            source={{ uri: person.avatar || FALLBACK_AVATAR }}
            className="w-24 h-24 rounded-full border-2 border-[#3B3B3B]"
            accessibilityLabel="Profile picture"
            onError={() => {}}
          />

          <View className="flex-1 ml-4">
            <Text className="text-white text-xl font-bold">
              {person.fullName || "No Name"}
            </Text>
            <Text className="text-[#A1A1A1] text-sm mt-1">{person.handle}</Text>
            <Text className="text-[#C7C7C7] mt-2" numberOfLines={3}>
              {person.bio || ""}
            </Text>
          </View>
        </View>

        {/* Quick actions */}
        <View className="flex-row justify-between mt-6">
          <TouchableOpacity
            onPress={() => router?.push("/EditProfile")}
            className="flex-row items-center bg-[#202020] px-4 py-3 rounded-lg w-[48%] justify-center"
          >
            <Icon name="user" size={16} color="#fff" />
            <Text className="text-white ml-2">Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center bg-[#202020] px-4 py-3 rounded-lg w-[48%] justify-center"
            onPress={() => setMessage("Share profile")}
          >
            <Icon name="share-2" size={16} color="#fff" />
            <Text className="text-white ml-2">Share Profile</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-7 border-b border-b-gray-900">
          <RecentlyWatched />
        </View>

        {/* Logout */}
        <View className="mt-8 mb-12">
          {userLogedIn && (
            <TouchableOpacity
              onPress={handleLogout}
              className="flex-row items-center justify-center bg-[#3B3B3B] py-3 rounded-lg"
              accessible
              accessibilityLabel="Log out"
              accessibilityRole="button"
            >
              <Icon name="log-out" size={18} color="#fff" />
              <Text className="text-white ml-3 font-semibold">Log out</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
