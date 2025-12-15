import React, { useContext } from "react";
import { FlatList, StyleSheet, RefreshControl, View } from "react-native";

import ActivityIndicator from "../components/ActivityIndicator";
import Button from "../components/Button";
import Card from "../components/Card";
import colors from "../config/colors";
import listingsApi from "../api/listings";
import Screen from "../components/Screen";
import AppText from "../components/Text";
import AuthContext from "../auth/context";

function MyListingsScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [listings, setListings] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [error, setError] = React.useState("");

  const loadMyListings = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await listingsApi.getListings();
      if (response.ok) {
        const userId = user?.userId || user?.id;
        if (userId) {
          const myListings = response.data.filter(
            (listing) => listing.userId === userId
          );
          setListings(myListings);
        } else {
          setError("User information not available");
          setListings([]);
        }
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

  React.useEffect(() => {
    loadMyListings();
  }, [user]);

  const onRefresh = () => {
    setRefreshing(true);
    loadMyListings();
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
          <Button title="Retry" onPress={loadMyListings} />
        </>
      ) : (
        <>
          <View style={styles.header}>
            <AppText style={styles.headerTitle}>
              My Listings ({listings.length})
            </AppText>
            <AppText style={styles.headerSubtitle}>
              Items you've posted for giveaway
            </AppText>
          </View>

          <FlatList
            showsVerticalScrollIndicator={false}
            data={listings}
            keyExtractor={(listing) => listing.id.toString()}
            renderItem={({ item }) => (
              <Card
                title={item.title}
                imageUrl={item.images[0]?.url}
                thumbnailUrl={item.images[0]?.thumbnailUrl}
                onPress={() => {
                  // Navigate within AccountNavigator
                  navigation.navigate("ListingDetails", item);
                }}
              />
            )}
            ListEmptyComponent={
              !loading && (
                <View style={styles.emptyContainer}>
                  <AppText style={styles.emptyText}>
                    You haven't posted any listings yet
                  </AppText>
                  <Button
                    title="Post Your First Item"
                    onPress={() => navigation.navigate("ListingEdit")}
                    style={styles.postButton}
                  />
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
    marginBottom: 20,
  },
  postButton: {
    marginTop: 10,
  },
});

export default MyListingsScreen;
