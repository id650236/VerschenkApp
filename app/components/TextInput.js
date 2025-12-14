import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import defaultStyles from "../config/styles";

function AppTextInput({
  icon,
  width = "100%",
  placeholder,
  value,
  ...otherProps
}) {
  const [isFocused, setIsFocused] = useState(false);

  // Show label at top-left when input has value or is focused
  const showTopLabel = isFocused || !!value;

  return (
    <View style={[styles.container, { width }]}>
      {icon && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={
            isFocused
              ? defaultStyles.colors.primary
              : defaultStyles.colors.medium
          }
          style={styles.icon}
        />
      )}

      <View style={styles.inputContainer}>
        {/* Label at top-left when filled/focused */}
        {showTopLabel && placeholder && (
          <Text
            style={[
              styles.topLabel,
              {
                color: isFocused
                  ? defaultStyles.colors.primary
                  : defaultStyles.colors.medium,
              },
            ]}
          >
            {placeholder}
          </Text>
        )}

        {/* TextInput with bottom border */}
        <View
          style={[
            styles.inputWrapper,
            {
              borderBottomColor: isFocused
                ? defaultStyles.colors.primary
                : defaultStyles.colors.medium,
            },
          ]}
        >
          <TextInput
            placeholder={showTopLabel ? "" : placeholder}
            placeholderTextColor={defaultStyles.colors.medium}
            style={styles.textInput}
            value={value}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...otherProps}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: defaultStyles.colors.white,
    marginVertical: 16,
    width: "100%",
  },
  icon: {
    marginTop: 28, // Align with input text baseline
    marginRight: 12,
  },
  inputContainer: {
    flex: 1,
  },
  topLabel: {
    fontSize: 12,
    fontWeight: "500",
    marginBottom: 4,
  },
  inputWrapper: {
    borderBottomWidth: 1,
    paddingBottom: 8,
  },
  textInput: {
    color: defaultStyles.colors.dark,
    fontSize: 16,
    paddingVertical: 8,
    minHeight: 40,
  },
});

export default AppTextInput;
