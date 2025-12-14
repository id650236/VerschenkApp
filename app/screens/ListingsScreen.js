import React, { useEffect } from "react";
import { FlatList, StyleSheet, RefreshControl } from "react-native";

import ActivityIndicator from "../components/ActivityIndicator";
import Button from "../components/Button";
import Card from "../components/Card";
import colors from "../config/colors";
import listingsApi from "../api/listings";
import routes from "../navigation/routes";
import Screen from "../components/Screen";
import AppText from "../components/Text";
import useApi from "../hooks/useApi";
import { useFocusEffect } from "@react-navigation/native"; // Add this import
import { useCallback } from "react"; // Add this import

function ListingsScreen({ navigation }) {
  const getListingsApi = useApi(listingsApi.getListings);
  const [refreshing, setRefreshing] = React.useState(false);

  // Load listings when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      console.log("ListingsScreen focused, loading listings...");
      getListingsApi.request();
    }, [])
  );

  // Manual refresh function
  const onRefresh = () => {
    setRefreshing(true);
    console.log("Manual refresh triggered");
    getListingsApi.request().finally(() => setRefreshing(false));
  };

  return (
    <Screen style={styles.screen}>
      {getListingsApi.error && (
        <>
          <AppText style={styles.errorText}>
            Couldn't retrieve the listings.
          </AppText>
          <Button title="Retry" onPress={getListingsApi.request} />
        </>
      )}
      <ActivityIndicator visible={getListingsApi.loading && !refreshing} />
      <FlatList
        showsVerticalScrollIndicator={false}
        data={getListingsApi.data}
        keyExtractor={(listing) => listing.id.toString()}
        renderItem={({ item }) => (
          <Card
            title={item.title}
            imageUrl={item.images[0]?.url}
            thumbnailUrl={item.images[0]?.thumbnailUrl}
            onPress={() => navigation.navigate(routes.LISTING_DETAILS, item)}
          />
        )}
        ListEmptyComponent={
          !getListingsApi.loading && !getListingsApi.error ? (
            <AppText style={styles.emptyText}>No listings found.</AppText>
          ) : null
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: 20,
    backgroundColor: colors.light,
  },
  errorText: {
    alignSelf: "center",
    marginBottom: 10,
    color: colors.danger,
    textAlign: "center",
  },
  emptyText: {
    alignSelf: "center",
    marginTop: 50,
    color: colors.medium,
    fontSize: 16,
  },
});

export default ListingsScreen;
