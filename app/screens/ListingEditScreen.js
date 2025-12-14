import React, { useState } from "react";
import { StyleSheet } from "react-native";
import * as Yup from "yup";

import {
  Form,
  FormField,
  FormPicker as Picker,
  SubmitButton,
} from "../components/forms";
import CategoryPickerItem from "../components/CategoryPickerItem";
import Screen from "../components/Screen";
import FormImagePicker from "../components/forms/FormImagePicker";
import listingsApi from "../api/listings";
import useLocation from "../hooks/useLocation";
import UploadScreen from "./UploadScreen";

const validationSchema = Yup.object().shape({
  title: Yup.string().required().min(1).label("Title"),
  description: Yup.string().label("Description"),
  category: Yup.object().required().nullable().label("Category"),
  images: Yup.array().min(1, "Please select at least one image."),
});

const categories = [
  {
    backgroundColor: "#fc5c65",
    icon: "floor-lamp",
    label: "Furniture",
    value: 1,
  },
  {
    backgroundColor: "#fd9644",
    icon: "car",
    label: "Cars",
    value: 2,
  },
  {
    backgroundColor: "#fed330",
    icon: "camera",
    label: "Cameras",
    value: 3,
  },
  {
    backgroundColor: "#26de81",
    icon: "cards",
    label: "Games",
    value: 4,
  },
  {
    backgroundColor: "#2bcbba",
    icon: "shoe-heel",
    label: "Clothing",
    value: 5,
  },
  {
    backgroundColor: "#45aaf2",
    icon: "basketball",
    label: "Sports",
    value: 6,
  },
  {
    backgroundColor: "#4b7bec",
    icon: "headphones",
    label: "Movies & Music",
    value: 7,
  },
  {
    backgroundColor: "#a55eea",
    icon: "book-open-variant",
    label: "Books",
    value: 8,
  },
  {
    backgroundColor: "#778ca3",
    icon: "application",
    label: "Other",
    value: 9,
  },
];

function ListingEditScreen() {
  const location = useLocation();
  const [uploadVisible, setUploadVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadMessage, setUploadMessage] = useState("Uploading...");

  const handleSubmit = async (listing, { resetForm }) => {
    console.log("Submitting form data:", listing);

    setProgress(0);
    setUploadMessage("Uploading...");
    setUploadVisible(true);

    try {
      const result = await listingsApi.addListing(
        { ...listing, location },
        (progress) => {
          console.log("Upload progress:", progress);
          setProgress(progress);
        }
      );

      console.log("API response:", result);

      if (!result.ok) {
        console.error("API error details:", {
          status: result.status,
          problem: result.problem,
          data: result.data,
        });

        setUploadMessage("Upload failed");
        // Keep visible for a moment to show error
        setTimeout(() => {
          setUploadVisible(false);
        }, 1500);

        // Try to show specific error message from backend
        let errorMessage = "Could not save the listing";
        if (result.data?.message) {
          errorMessage = result.data.message;
        } else if (result.problem === "NETWORK_ERROR") {
          errorMessage = "Network error. Please check your connection.";
        } else if (result.problem === "SERVER_ERROR") {
          errorMessage = "Server error. Please try again later.";
        }

        return alert(errorMessage);
      }

      console.log("Listing saved successfully!");
      setUploadMessage("Upload complete!");
      setProgress(100);

      // Reset form after successful upload
      setTimeout(() => {
        setUploadVisible(false);
        resetForm();
        setProgress(0);
      }, 1000);
    } catch (error) {
      console.error("Unexpected error:", error);
      setUploadMessage("Upload failed");
      setTimeout(() => {
        setUploadVisible(false);
      }, 1500);
      alert("An unexpected error occurred: " + error.message);
    }
  };

  return (
    <Screen style={styles.container}>
      <UploadScreen
        onDone={() => setUploadVisible(false)}
        progress={progress}
        visible={uploadVisible}
        message={uploadMessage}
      />
      <Form
        initialValues={{
          title: "",
          description: "",
          category: null,
          images: [],
        }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <FormImagePicker name="images" />
        <FormField maxLength={255} name="title" placeholder="Title" />
        <FormField
          maxLength={255}
          multiline
          name="description"
          numberOfLines={3}
          placeholder="Description"
        />
        <Picker
          items={categories}
          name="category"
          numberOfColumns={3}
          PickerItemComponent={CategoryPickerItem}
          placeholder="Category"
          width="100%"
        />
        <SubmitButton title="Post" />
      </Form>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
});

export default ListingEditScreen;
