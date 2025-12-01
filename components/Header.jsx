import React from "react";
import { View, Image, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import SearchInput from "./searchInput";
import { router } from "expo-router";

const Header = ({ onPress }) => {
  return (
    <View className="px-5 flex-row  mt-4 mb-4  items-center  w-full gap-3     ">
      <Image
        source={require("./../assets/images/logo.png")}
        className="w-8 h-8"
      />

      <TouchableOpacity className="flex-1">
        <SearchInput onPress={onPress} placeholder="Search for antyhing..." />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router?.push("/Notifications")}
        className="bg-placeholder p-3 rounded-full"
      >
        <Icon name="notifications" size={20} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
