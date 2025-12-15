// app/navigation/AccountNavigator.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AccountScreen from "../screens/AccountScreen";
import MyListingsScreen from "../screens/MyListingsScreen";
import ListingDetailsScreen from "../screens/ListingDetailsScreen"; // Add this import

const Stack = createNativeStackNavigator();

const AccountNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="Account" component={AccountScreen} />
    <Stack.Screen
      name="MyListings"
      component={MyListingsScreen}
      options={{
        headerShown: true,
        title: "My Listings",
        headerBackTitle: "Back",
      }}
    />
    {/* Add ListingDetailsScreen to AccountNavigator */}
    <Stack.Screen
      name="ListingDetails"
      component={ListingDetailsScreen}
      options={{
        headerShown: true,
        title: "Listing Details",
        headerBackTitle: "Back",
      }}
    />
  </Stack.Navigator>
);

export default AccountNavigator;
