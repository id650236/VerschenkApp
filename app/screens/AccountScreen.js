import React, { useContext } from "react";
import { StyleSheet, View, Text } from "react-native";

import { ListItem } from "../components/lists";
import colors from "../config/colors";
import Icon from "../components/Icon";
import Screen from "../components/Screen";
import AuthContext from "../auth/context";
import authStorage from "../auth/storage";

function AccountScreen({ navigation }) {
  const { user, setUser } = useContext(AuthContext);

  const handleLogOut = () => {
    setUser(null);
    authStorage.removeToken();
  };

  // Navigate to My Listings screen
  const handleMyListingsPress = () => {
    navigation.navigate("MyListings");
  };

  return (
    <Screen style={styles.screen}>
      {/* User Profile Card */}
      <View style={styles.profileCard}>
        <ListItem
          title={user?.name || "User"}
          subTitle={user?.email || "No email"}
          image={require("../assets/mosh.jpg")}
          showChevron={false}
        />
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <View style={styles.sectionTitle}>
          <Text style={styles.sectionTitleText}>Account</Text>
        </View>

        <ListItem
          title="My Listings"
          IconComponent={
            <Icon
              name="format-list-bulleted"
              backgroundColor={colors.primary}
              size={40}
            />
          }
          onPress={handleMyListingsPress} // Updated to use navigation
          showChevron={true}
        />

        <View style={styles.separator} />

        <ListItem
          title="Log Out"
          IconComponent={
            <Icon name="logout" backgroundColor="#ffe66d" size={40} />
          }
          onPress={handleLogOut}
          showChevron={false}
          titleStyle={styles.logoutTitle}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.light,
    padding: 15,
  },
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  actionsContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  sectionTitle: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  sectionTitleText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.medium,
  },
  separator: {
    height: 1,
    backgroundColor: colors.lightGray,
    marginHorizontal: 16,
  },
  logoutTitle: {
    color: "#d32f2f",
    fontWeight: "500",
  },
});

export default AccountScreen;
