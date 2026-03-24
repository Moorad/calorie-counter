import CalorieBreakdown from "@/components/CalorieBreakdown";
import SearchInput from "@/components/SearchInput";
import { Link } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

const HomeTab = () => {
  return (
    <View style={styles.mainContainer}>
      <Text>Total calories today 🍏</Text>
      <CalorieBreakdown />
      <SearchInput />
      <Link href="/modal">Hello</Link>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    padding: 16,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default HomeTab;
