import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import Icon from "react-native-vector-icons/Ionicons";
import useToggleSaveRN from "../hooks/useToggleSave";
import { useRouter } from "expo-router";

const ForyouCard = ({ postId, image, title }) => {
  const router = useRouter();
  const { handleToggleSave, isSaved, isSaving } = useToggleSaveRN();
  const saved = isSaved(postId);

  return (
    <TouchableOpacity
      onPress={() => router.push(`/${postId}`)}
      className="ml-4"
    >
      <View className="relative w-[195px] h-[144px] rounded-[10px] overflow-hidden bg-placeholder">
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handleToggleSave(postId)}
          disabled={isSaving(postId)}
          className={`absolute top-2 right-2 flex-row justify-center items-center bg-black/30 z-10 p-1 rounded-full
            ${saved ? "text-yellow-400" : "text-gray-400"}
            ${saved ? "opacity-60" : ""}`}
        >
          <Icon
            name="heart"
            size={23}
            color={isSaved(postId) ? "red" : "white"}
          />
        </TouchableOpacity>

        <Image source={{ uri: image }} className="w-full h-full object-cover" />
      </View>

      <Text
        className="mt-2 text-[13px] font-semibold text-[#A3A3A3] ml-2 w-[188px]"
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default ForyouCard;
