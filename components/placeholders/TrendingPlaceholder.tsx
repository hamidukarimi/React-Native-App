import { View } from "react-native";
import React from "react";

const TrendingPlaceholder = () => {
  return (
    <View className="ml-4">
      {/* Image skeleton */}
      <View className="w-[302px] h-[178px] rounded-[18px] bg-[#1c1c1c] overflow-hidden">
        <View className="w-full h-full bg-[#2a2a2a] animate-pulse" />
      </View>

      {/* Title skeleton */}
      <View className="mt-2 ml-2">
        <View className="w-[260px] h-[14px] bg-[#2a2a2a] rounded-md animate-pulse" />
        <View className="w-[200px] h-[14px] bg-[#2a2a2a] rounded-md mt-2 animate-pulse" />
      </View>
    </View>
  );
};

export default TrendingPlaceholder;
