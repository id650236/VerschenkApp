import React, { useContext, useState } from "react";
import { StyleSheet } from "react-native";
import * as Yup from "yup";

import Screen from "../components/Screen";
import {
  ErrorMessage,
  Form,
  FormField,
  SubmitButton,
} from "../components/forms";
import usersApi from "../api/users";
import authApi from "../api/auth";
import { jwtDecode } from "jwt-decode";
import AuthContext from "../auth/context";
import authStorage from "../auth/storage";

const validationSchema = Yup.object().shape({
  name: Yup.string().required().label("Name"),
  email: Yup.string().required().email().label("Email"),
  phone: Yup.string()
    .required()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be at least 10 digits")
    .max(15, "Cannot exceed 15 digits")
    .label("Phone Number"),
  password: Yup.string().required().min(4).label("Password"),
});

function RegisterScreen() {
  const authContext = useContext(AuthContext);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (userInfo) => {
    setLoading(true);
    setError("");

    try {
      // Step 1: Register the user (direct API call like LoginScreen)
      console.log("Registering user:", userInfo.email);
      const registerResult = await usersApi.register(userInfo);

      if (!registerResult.ok) {
        console.log("Registration failed:", registerResult.data);
        setError(registerResult.data?.error || "Registration failed");
        setLoading(false);
        return;
      }

      console.log("Registration successful");

      // Step 2: Login with the new credentials (direct API call like LoginScreen)
      console.log("Logging in with new credentials");
      const loginResult = await authApi.login(
        userInfo.email,
        userInfo.password
      );

      if (!loginResult.ok) {
        console.log("Login after registration failed:", loginResult.data);
        setError("Registered! Please login manually.");
        setLoading(false);
        return;
      }

      console.log("Login successful, token received");

      // Step 3: Decode token and set user (same as LoginScreen)
      const user = jwtDecode(loginResult.data);
      authContext.setUser(user);
      authStorage.storeToken(loginResult.data);

      console.log("User registered and logged in successfully");
    } catch (error) {
      console.log("Registration error:", error);
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen style={styles.container}>
      <ErrorMessage error={error} visible={!!error} />
      <Form
        initialValues={{ name: "", email: "", phone: "", password: "" }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <FormField
          autoCorrect={false}
          icon="account"
          name="name"
          placeholder="Full Name"
        />

        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="email"
          keyboardType="email-address"
          name="email"
          placeholder="Email Address"
          textContentType="emailAddress"
        />

        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="phone"
          keyboardType="phone-pad"
          name="phone"
          placeholder="Phone Number"
          textContentType="telephoneNumber"
        />

        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="lock"
          name="password"
          placeholder="Password"
          secureTextEntry
          textContentType="password"
        />

        <SubmitButton title={loading ? "Registering..." : "Register"} />
      </Form>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
});

export default RegisterScreen;
