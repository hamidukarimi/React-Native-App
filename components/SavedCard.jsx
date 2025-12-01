import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import Icon from "react-native-vector-icons/Ionicons";
import useToggleSaveRN from "../hooks/useToggleSave";
import { useRouter } from "expo-router";

const SavedCard = ({ postId, image, title, onUnsaved }) => {
  const router = useRouter();
  const { handleToggleSave, isSaved, isSaving } = useToggleSaveRN();
  const saved = isSaved(postId);
  const toggle = async () => {
    const updatedSaves = await handleToggleSave(postId);
    const nowSaved = updatedSaves.some(
      (s) => String(s._id || s) === String(postId)
    );
    if (!nowSaved) {
      // post is unsaved now → remove from UI
      onUnsaved?.();
    }
  };

  return (
    <TouchableOpacity
      onPress={() => router.push(`/${postId}`)}
      style={{ width: "48%" }}
    >
      <View className="relative h-[150px] rounded-[10px] overflow-hidden bg-placeholder">
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={toggle}
          disabled={isSaving(postId)}
          className={`absolute top-2 right-2 flex-row justify-center items-center bg-black/30 z-10 p-1 rounded-full`}
        >
          <Icon name="heart" size={23} color={saved ? "red" : "white"} />
        </TouchableOpacity>

        <Image
          source={{ uri: image }}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>

      <Text
        className="mt-2 text-[13px] font-semibold text-[#A3A3A3]"
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default SavedCard;
