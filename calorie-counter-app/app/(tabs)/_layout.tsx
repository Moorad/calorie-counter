import { Tabs } from "expo-router";
import { Text } from "react-native";

const TabLayout = () => {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "blue" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Text>A</Text>,
        }}
      />
      {/* <Tabs.Screen */}
      {/*   name="settings" */}
      {/*   options={{ */}
      {/*     title: "Settings", */}
      {/*     tabBarIcon: ({ color }) => <Text>B</Text>, */}
      {/*   }} */}
      {/* /> */}
    </Tabs>
  );
};

export default TabLayout;
