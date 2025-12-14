import React, { useState } from "react";
import {
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  Modal,
  Button,
  FlatList,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import Text from "./Text";
import defaultStyles from "../config/styles";
import PickerItem from "./PickerItem";
import Screen from "./Screen";

function AppPicker({
  icon,
  items,
  numberOfColumns = 1,
  onSelectItem,
  PickerItemComponent = PickerItem,
  placeholder,
  selectedItem,
  width = "100%",
}) {
  const [modalVisible, setModalVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const hasValue = !!selectedItem;
  const shouldShowLabel = isFocused || hasValue;
  const accentColor = shouldShowLabel
    ? defaultStyles.colors.primary // Blue when focused OR has value
    : defaultStyles.colors.medium;

  return (
    <>
      <TouchableWithoutFeedback
        onPress={() => {
          setModalVisible(true);
          setIsFocused(true);
        }}
      >
        <View style={[styles.outerContainer, { width }]}>
          {/* Main content area with full-width bottom border */}
          <View
            style={[styles.mainContainer, { borderBottomColor: accentColor }]}
          >
            {icon && (
              <MaterialCommunityIcons
                name={icon}
                size={20}
                color={accentColor}
                style={styles.icon}
              />
            )}

            <View style={styles.content}>
              {/* Label at top when focused or has value */}
              {shouldShowLabel && placeholder && (
                <Text style={[styles.topLabel, { color: accentColor }]}>
                  {placeholder}
                </Text>
              )}

              {/* Value display - matching AppTextInput height */}
              <View style={styles.valueDisplay}>
                {selectedItem ? (
                  <Text style={styles.text}>{selectedItem.label}</Text>
                ) : (
                  <Text
                    style={[
                      styles.placeholder,
                      {
                        color: isFocused
                          ? defaultStyles.colors.dark
                          : defaultStyles.colors.medium,
                      },
                    ]}
                  >
                    {!isFocused ? placeholder : ""}
                  </Text>
                )}
              </View>
            </View>

            {/* Chevron - aligned with text */}
            <MaterialCommunityIcons
              name="chevron-down"
              size={20}
              color={accentColor}
              style={styles.chevron}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>

      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => {
          setModalVisible(false);
          setIsFocused(false);
        }}
      >
        <Screen>
          <Button
            title="Close"
            onPress={() => {
              setModalVisible(false);
              setIsFocused(false);
            }}
          />
          <FlatList
            data={items}
            keyExtractor={(item) => item.value.toString()}
            numColumns={numberOfColumns}
            renderItem={({ item }) => (
              <PickerItemComponent
                item={item}
                label={item.label}
                onPress={() => {
                  setModalVisible(false);
                  setIsFocused(false);
                  onSelectItem(item);
                }}
              />
            )}
          />
        </Screen>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: defaultStyles.colors.white,
    marginVertical: 16, // Match AppTextInput margin
    width: "100%",
  },
  mainContainer: {
    flexDirection: "row",
    alignItems: "flex-start", // Changed to flex-start to match AppTextInput
    borderBottomWidth: 1,
    paddingBottom: 8, // Match AppTextInput paddingBottom
    width: "100%", // Full width border
  },
  icon: {
    marginTop: 28, // Match AppTextInput: 28px to align with text baseline
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  topLabel: {
    fontSize: 12,
    fontWeight: "500",
    marginBottom: 4, // Match AppTextInput marginBottom
  },
  valueDisplay: {
    minHeight: 40, // Match AppTextInput minHeight
    paddingVertical: 8, // Match AppTextInput paddingVertical
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    color: defaultStyles.colors.dark,
  },
  placeholder: {
    fontSize: 16,
  },
  chevron: {
    marginLeft: 8,
    marginTop: 28, // Match icon marginTop to align with text
  },
});

export default AppPicker;
