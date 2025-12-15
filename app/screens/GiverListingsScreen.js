import React, { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  RefreshControl,
  View,
  Text as RNText,
} from "react-native";

import ActivityIndicator from "../components/ActivityIndicator";
import Button from "../components/Button";
import Card from "../components/Card";
import colors from "../config/colors";
import listingsApi from "../api/listings";
import routes from "../navigation/routes";
import Screen from "../components/Screen";
import AppText from "../components/Text";
import useApi from "../hooks/useApi";

function GiverListingsScreen({ route, navigation }) {
  const { userId, userName } = route.params;
  const [sellerListings, setSellerListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadSellerListings = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await listingsApi.getListings();
      if (response.ok) {
        // Filter listings by userId
        const filteredListings = response.data.filter(
          (listing) => listing.userId === userId
        );
        setSellerListings(filteredListings);
      } else {
        setError("Could not load listings");
      }
    } catch (err) {
      setError("Network error");
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadSellerListings();
    // Set screen title
    navigation.setOptions({
      title: `${userName}'s Listings`,
    });
  }, [userId]);

  const onRefresh = () => {
    setRefreshing(true);
    loadSellerListings();
  };

  if (loading && !refreshing) {
    return (
      <Screen style={styles.screen}>
        <ActivityIndicator visible={true} />
      </Screen>
    );
  }

  return (
    <Screen style={styles.screen}>
      {error ? (
        <>
          <AppText style={styles.errorText}>{error}</AppText>
          <Button title="Retry" onPress={loadSellerListings} />
        </>
      ) : (
        <>
          <View style={styles.header}>
            <RNText style={styles.headerTitle}>
              {userName}'s Listings ({sellerListings.length})
            </RNText>
            <RNText style={styles.headerSubtitle}>
              View all items from this seller
            </RNText>
          </View>

          <FlatList
            showsVerticalScrollIndicator={false}
            data={sellerListings}
            keyExtractor={(listing) => listing.id.toString()}
            renderItem={({ item }) => (
              <Card
                title={item.title}
                imageUrl={item.images[0]?.url}
                thumbnailUrl={item.images[0]?.thumbnailUrl}
                onPress={() =>
                  navigation.navigate(routes.LISTING_DETAILS, item)
                }
              />
            )}
            ListEmptyComponent={
              !loading && (
                <View style={styles.emptyContainer}>
                  <AppText style={styles.emptyText}>
                    No listings found from this seller
                  </AppText>
                </View>
              )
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
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: 20,
    backgroundColor: colors.light,
  },
  header: {
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.dark,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.medium,
  },
  errorText: {
    alignSelf: "center",
    marginBottom: 10,
    color: colors.danger,
    textAlign: "center",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    color: colors.medium,
    textAlign: "center",
  },
});

export default GiverListingsScreen;
