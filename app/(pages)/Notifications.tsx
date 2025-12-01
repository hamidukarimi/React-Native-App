import { View, Text } from "react-native";
import React from "react";

const Notifications = () => {
  return (
    <View className="flex-1 bg-black items-center justify-center px-6">
      {/* Icon Circle */}
      <View className="w-20 h-20 rounded-full bg-neutral-900 border border-neutral-800 items-center justify-center mb-5">
        <Text className="text-primary text-4xl">🔔</Text>
      </View>

      {/* Title */}
      <Text className="text-white text-xl font-semibold mb-2">
        No Notifications
      </Text>

      {/* Subtitle */}
      <Text className="text-gray-400 text-center">
        You are all caught up! Check back later for updates.
      </Text>
    </View>
  );
};

export default Notifications;
