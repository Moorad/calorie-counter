import { useRouter } from "expo-router";
import { Button, View } from "react-native";

const Modal = () => {
  const router = useRouter();

  return (
    <View>
      <Button title="Prompt AI for meal calories" />
      <Button
        title="Scan a barcode"
        onPress={() => {
          router.dismiss();
          router.navigate("/camera");
        }}
      />
      <Button title="Take a photo of the meal" />
    </View>
  );
};

export default Modal;
