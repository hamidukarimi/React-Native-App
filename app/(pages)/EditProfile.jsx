import React, { useState, useCallback, useEffect } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  View,
  Image,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import api from "@/api/api";

const EditProfile = () => {
  const [user, setUser] = useState({
    name: "",
    lastname: "",
    username: "",
    profilePic: "",
    gender: "",
    birthday: "",
    location: "",
    bio: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Optional: Load current user info when component mounts
  const loadUser = useCallback(async () => {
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
    loadUser();
  }, [loadUser]);

  const handleChange = (field, value) => {
    setUser({ ...user, [field]: value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        Alert.alert("Error", "No token found. Please login again.");
        setLoading(false);
        return;
      }

      const res = await api.put("/users/me/edit-profile", user);

      Alert.alert("Success", "Profile updated successfully!");
      setUser(res.data);
      setLoading(false);
      router.back(); // go back after successful update
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to update profile.");
      setLoading(false);
    }
  };

  if (loading && !user) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-black px-5 py-4 ">
      {/* Header */}
      <Text className="text-2xl font-bold text-white mb-6">Edit Profile</Text>

      {/* Profile Card */}
      <View className="bg-neutral-900 rounded-2xl p-4 mb-6 border border-neutral-800">
        <View className="items-center mb-4">
          <View className="w-24 h-24 rounded-full bg-neutral-800 overflow-hidden border-2 border-primary">
            {user.profilePic ? (
              <Image
                source={{ uri: user.profilePic }}
                className="w-full h-full"
              />
            ) : (
              <View className="flex-1 items-center justify-center">
                <Text className="text-gray-400 text-3xl">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Inputs */}
        <View className="gap-4">
          {/* Name */}
          <View>
            <Text className="text-gray-300 mb-1">Name</Text>
            <TextInput
              className="bg-neutral-800 border border-neutral-700 text-white rounded-xl px-4 py-3"
              value={user.name}
              onChangeText={(t) => handleChange("name", t)}
            />
          </View>

          {/* Lastname */}
          <View>
            <Text className="text-gray-300 mb-1">Lastname</Text>
            <TextInput
              className="bg-neutral-800 border border-neutral-700 text-white rounded-xl px-4 py-3"
              value={user.lastname}
              onChangeText={(t) => handleChange("lastname", t)}
            />
          </View>

          {/* Username */}
          <View>
            <Text className="text-gray-300 mb-1">Username</Text>
            <TextInput
              className="bg-neutral-800 border border-neutral-700 text-white rounded-xl px-4 py-3"
              value={user.username}
              onChangeText={(t) => handleChange("username", t)}
            />
          </View>

          {/* Profile Pic */}
          <View>
            <Text className="text-gray-300 mb-1">Profile Pic URL</Text>
            <TextInput
              className="bg-neutral-800 border border-neutral-700 text-white rounded-xl px-4 py-3"
              value={user.profilePic}
              onChangeText={(t) => handleChange("profilePic", t)}
            />
          </View>

          {/* Gender */}
          <View>
            <Text className="text-gray-300 mb-1">Gender</Text>
            <TextInput
              className="bg-neutral-800 border border-neutral-700 text-white rounded-xl px-4 py-3"
              value={user.gender}
              onChangeText={(t) => handleChange("gender", t)}
            />
          </View>

          {/* Birthday */}
          <View>
            <Text className="text-gray-300 mb-1">Birthday</Text>
            <TextInput
              className="bg-neutral-800 border border-neutral-700 text-white rounded-xl px-4 py-3"
              value={user.birthday}
              onChangeText={(t) => handleChange("birthday", t)}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#777"
            />
          </View>

          {/* Location */}
          <View>
            <Text className="text-gray-300 mb-1">Location</Text>
            <TextInput
              className="bg-neutral-800 border border-neutral-700 text-white rounded-xl px-4 py-3"
              value={user.location}
              onChangeText={(t) => handleChange("location", t)}
            />
          </View>

          {/* Bio */}
          <View>
            <Text className="text-gray-300 mb-1">Bio</Text>
            <TextInput
              className="bg-neutral-800 border border-neutral-700 text-white rounded-xl px-4 py-3"
              value={user.bio}
              onChangeText={(t) => handleChange("bio", t)}
              multiline
            />
          </View>
        </View>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        className="bg-primary py-4 rounded-xl"
        disabled={loading}
        onPress={handleSubmit}
      >
        <Text className="text-black text-center font-semibold">
          {loading ? "Updating..." : "Update Profile"}
        </Text>
      </TouchableOpacity>

      <Text>{"\n"}</Text>
    </ScrollView>
  );
};

export default EditProfile;
