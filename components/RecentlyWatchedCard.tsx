import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

const RecentlyWatchedCard = ({ postId, image, title }) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push(`/${postId}`)}
      className="ml-4"
    >
      <View className="w-[218px] h-[120px] rounded-[16px] overflow-hidden  bg-placeholder">
        <Image source={{ uri: image }} className="w-full h-full object-cover" />
      </View>

      <Text
        className=" mt-2 text-[13px] font-semibold text-[#A3A3A3] ml-2 w-[216px]"
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default RecentlyWatchedCard;
