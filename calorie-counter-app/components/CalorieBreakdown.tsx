import { StyleSheet, Text, View } from "react-native";

const CalorieBreakdown = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.emptyText}>No entries yet.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: "gray",
  },
});

export default CalorieBreakdown;
