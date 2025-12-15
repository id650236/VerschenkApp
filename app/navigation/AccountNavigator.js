import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AccountScreen from "../screens/AccountScreen";
import MessagesScreen from "../screens/MessagesScreen";

const Stack = createNativeStackNavigator();

const AccountNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      presentation: "card",
    }}
  >
    <Stack.Screen name="Profile" component={AccountScreen} />
  </Stack.Navigator>
);

export default AccountNavigator;
