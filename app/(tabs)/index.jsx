import { router } from "expo-router";
import { ScrollView, Text } from "react-native";
import Header from "@/components/Header";
import Trending from "@/components/Trending";
import RecentlyWatched from "@/components/RecentlyWatched";
import Foryou from "@/components/Foryou";

export default function Home() {
  return (
    <ScrollView className="bg-black ">
      <Header onPress={() => router.push("/(tabs)/search")} />

      {/* Scrollable content */}
      <ScrollView
        className="w-full bg-black pt-3 "
        showsVerticalScrollIndicator={false}
      >
        <Trending />
        <Foryou />

        <RecentlyWatched />
      </ScrollView>

      <Text>{"\n"}</Text>
      <Text>{"\n"}</Text>
    </ScrollView>
  );
}
