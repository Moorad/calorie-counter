import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";

const CameraStack = () => {
  const router = useRouter();
  const [barcode, setBarcode] = useState("");

  const { mutate } = useMutation({
    mutationFn: (barcode: string) =>
      fetch(`http://localhost:3000/calories/barcode?code=${barcode}`).then(
        (res) => res.json(),
      ),
    mutationKey: ["query", "barcode"],
  });

  const handleSubmit = () => {
    mutate(barcode, {
      onSuccess: (res) => {
        console.log(res);
        router.push("/add-product");
      },
    });
  };

  return (
    <View>
      <Text>Camera</Text>
      <Text>or type the barcode number manually</Text>
      <TextInput
        style={styles.barcodeInput}
        value={barcode}
        onChangeText={setBarcode}
        autoCorrect={false}
      />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  barcodeInput: {
    borderWidth: 1,
    padding: 4,
  },
});

export default CameraStack;
