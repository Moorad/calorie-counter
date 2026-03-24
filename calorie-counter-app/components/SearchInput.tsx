import { Button, StyleSheet, TextInput, View } from "react-native";

const SearchInput = () => {
  return (
    <View style={styles.container}>
      <TextInput style={styles.input} />
      <Button title="Go" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  input: {
    flex: 1,
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  button: {
    position: "absolute",
    right: 0,
  },
});

export default SearchInput;
