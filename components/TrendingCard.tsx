import { View, Text, Image } from "react-native";
import React from "react";

const TrendingCard = ({ image, title }) => {
  return (
    <View className="ml-4">
      <View className=" w-[302px] h-[178px] rounded-[18px] overflow-hidden  bg-placeholder">
        <Image source={{ uri: image }} className="w-full h-full object-cover" />
      </View>

      <Text
        className=" mt-2 text-[14px] font-semibold text-[#cfcfcf] ml-2 w-[288px]"
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {title}
      </Text>
    </View>
  );
};

export default TrendingCard;
