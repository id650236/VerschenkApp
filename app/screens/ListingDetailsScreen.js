import React, { useState, useRef } from "react";
import {
  View,
  Image,
  StyleSheet,
  ScrollView,
  Dimensions,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import colors from "../config/colors";
import ListItem from "../components/lists/ListItem";
import Text from "../components/Text";

const { width: screenWidth } = Dimensions.get("window");

function ListingDetailsScreen({ route, navigation }) {
  // Added navigation prop
  const listing = route.params;
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const scrollToIndex = (index) => {
    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0.5,
    });
    setActiveIndex(index);
  };

  const onScroll = (event) => {
    const slideSize = screenWidth;
    const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
    setActiveIndex(index);
  };

  // Navigate to seller's listings
  const handleSellerListingsPress = () => {
    if (listing.userId) {
      navigation.navigate("GiverListings", {
        userId: listing.userId,
        userName: listing.userName || "Giver",
      });
    }
  };

  const renderImage = ({ item, index }) => (
    <View style={styles.imageContainer}>
      <Image
        style={styles.image}
        source={{ uri: item.url }}
        resizeMode="cover"
      />
      {listing.images.length > 1 && (
        <View style={styles.imageCounter}>
          <Text style={styles.imageCounterText}>
            {index + 1} / {listing.images.length}
          </Text>
        </View>
      )}
    </View>
  );

  const renderPagination = () => {
    if (listing.images.length <= 1) return null;

    return (
      <View style={styles.paginationContainer}>
        <View style={styles.paginationDots}>
          {listing.images.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.paginationDot,
                {
                  backgroundColor:
                    index === activeIndex ? colors.primary : colors.light,
                },
              ]}
              onPress={() => scrollToIndex(index)}
            />
          ))}
        </View>
      </View>
    );
  };

  const renderNavigationButtons = () => {
    if (listing.images.length <= 1) return null;

    return (
      <>
        {activeIndex > 0 && (
          <TouchableOpacity
            style={[styles.navButton, styles.prevButton]}
            onPress={() => scrollToIndex(activeIndex - 1)}
          >
            <MaterialCommunityIcons
              name="chevron-left"
              size={30}
              color={colors.white}
            />
          </TouchableOpacity>
        )}
        {activeIndex < listing.images.length - 1 && (
          <TouchableOpacity
            style={[styles.navButton, styles.nextButton]}
            onPress={() => scrollToIndex(activeIndex + 1)}
          >
            <MaterialCommunityIcons
              name="chevron-right"
              size={30}
              color={colors.white}
            />
          </TouchableOpacity>
        )}
      </>
    );
  };

  // Use the actual user info from API response
  const sellerName = listing.userName || "";
  const sellerEmail = listing.userEmail || "";

  // Create clickable subTitle based on userListingsCount
  const getSellerSubTitle = () => {
    if (listing.userListingsCount === 1) return "1 Listing";
    if (listing.userListingsCount > 1)
      return `${listing.userListingsCount} Listings`;
    return "New Seller";
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageSection}>
        {listing.images.length > 0 ? (
          <>
            <FlatList
              ref={flatListRef}
              data={listing.images}
              renderItem={renderImage}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={onScroll}
              scrollEventThrottle={16}
              style={styles.imageList}
            />
            {renderPagination()}
            {renderNavigationButtons()}
          </>
        ) : (
          <View style={styles.noImageContainer}>
            <MaterialCommunityIcons
              name="image-off"
              size={80}
              color={colors.medium}
            />
            <Text style={styles.noImageText}>No images available</Text>
          </View>
        )}
      </View>

      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{listing.title}</Text>

        {listing.description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.description}>{listing.description}</Text>
          </View>
        )}

        {listing.category && (
          <View style={styles.infoContainer}>
            <View style={styles.divider} />
            <Text style={styles.sectionTitle}>Category</Text>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryText}>
                {listing.category.name || listing.category.label || "Other"}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.userContainer}>
          <View style={styles.divider} />
          <Text style={styles.sectionTitle}>Seller Information</Text>

          {/* Seller info with clickable listings count */}
          <View style={styles.sellerInfoCard}>
            <View style={styles.sellerMainInfo}>
              <Image
                source={require("../assets/mosh.jpg")}
                style={styles.sellerImage}
              />
              <View style={styles.sellerTextInfo}>
                <Text style={styles.sellerName}>{sellerName}</Text>
                {/* Clickable listings count */}
                <TouchableOpacity
                  onPress={handleSellerListingsPress}
                  disabled={!listing.userId}
                >
                  <Text style={styles.listingsCount}>
                    {getSellerSubTitle()}
                    <MaterialCommunityIcons
                      name="chevron-right"
                      size={14}
                      color={colors.primary}
                      style={styles.chevronIcon}
                    />
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Email */}
            {sellerEmail && (
              <View style={styles.emailContainer}>
                <MaterialCommunityIcons
                  name="email"
                  size={16}
                  color={colors.medium}
                  style={styles.emailIcon}
                />
                <Text style={styles.emailText}>{sellerEmail}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  imageSection: {
    height: 400,
    position: "relative",
  },
  imageList: {
    height: 400,
  },
  imageContainer: {
    width: screenWidth,
    height: 400,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageCounter: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  imageCounterText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
  paginationContainer: {
    position: "absolute",
    bottom: 15,
    width: "100%",
    alignItems: "center",
  },
  paginationDots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: colors.medium,
  },
  navButton: {
    position: "absolute",
    top: "50%",
    marginTop: -25,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  prevButton: {
    left: 15,
  },
  nextButton: {
    right: 15,
  },
  noImageContainer: {
    width: screenWidth,
    height: 400,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.lighter,
  },
  noImageText: {
    marginTop: 10,
    color: colors.medium,
    fontSize: 16,
  },
  detailsContainer: {
    padding: 20,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.dark,
    marginBottom: 12,
    lineHeight: 32,
  },
  descriptionContainer: {
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.medium,
  },
  infoContainer: {
    marginBottom: 16,
  },
  userContainer: {
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: colors.lightGray,
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.dark,
    marginBottom: 8,
  },
  categoryTag: {
    backgroundColor: colors.lighter,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: colors.light,
  },
  categoryText: {
    fontSize: 14,
    color: colors.dark,
    fontWeight: "500",
  },
  // New styles for clickable seller info
  sellerInfoCard: {
    backgroundColor: colors.lighter,
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  sellerMainInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sellerImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  sellerTextInfo: {
    flex: 1,
  },
  sellerName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.dark,
    marginBottom: 4,
  },
  listingsCount: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "500",
    flexDirection: "row",
    alignItems: "center",
  },
  chevronIcon: {
    marginLeft: 4,
  },
  emailContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.light,
  },
  emailIcon: {
    marginRight: 8,
  },
  emailText: {
    fontSize: 14,
    color: colors.medium,
  },
});

export default ListingDetailsScreen;
