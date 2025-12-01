import React from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const SearchInput = ({ placeholder, value, onChangeText, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={1}>
      <View className="h-[40px] w-full flex-row items-center bg-placeholder rounded-full border border-[#464646] px-4">
        <Icon name="search" size={20} color="#797979" />
        <TextInput
          className="flex-1 text-white ml-2"
          placeholder={placeholder || "Search..."}
          placeholderTextColor="#888"
          editable={false}
          pointerEvents="none"
        />
      </View>
    </TouchableOpacity>
  );
};

export default SearchInput;
