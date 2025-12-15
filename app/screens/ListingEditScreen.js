import React, { useState, useContext } from "react";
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
import AuthContext from "../auth/context";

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
  const { user } = useContext(AuthContext);
  const [uploadVisible, setUploadVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadMessage, setUploadMessage] = useState("Uploading...");

  const handleSubmit = async (listing, { resetForm }) => {
    console.log("Submitting form data:", listing);
    console.log("Current user:", user);

    setProgress(0);
    setUploadMessage("Uploading...");
    setUploadVisible(true);

    try {
      // Check if category is selected
      if (!listing.category || !listing.category.value) {
        alert("Please select a category");
        setUploadVisible(false);
        return;
      }

      // Prepare data with user ID
      const formData = new FormData();

      // Add all form fields
      formData.append("title", listing.title);
      formData.append("description", listing.description || "");
      formData.append("categoryId", listing.category.value.toString());

      // FIX: Your user object has 'userId' not 'id'
      if (user?.userId) {
        // Changed from user?.id to user?.userId
        formData.append("userId", user.userId.toString()); // Changed from user.id
        console.log("Adding userId to formData:", user.userId);
      } else if (user?.id) {
        // Fallback check
        formData.append("userId", user.id.toString());
        console.log("Adding id to formData:", user.id);
      } else {
        console.log("No user ID available, checking user object:", user);
      }

      // Add location if available
      if (location) {
        formData.append("location", JSON.stringify(location));
      }

      // Add images - check if images is an array
      if (listing.images && Array.isArray(listing.images)) {
        listing.images.forEach((image, index) => {
          // Check if image is a string (file path) or object
          const imageUri = typeof image === "string" ? image : image.uri;
          if (imageUri) {
            formData.append("images", {
              uri: imageUri,
              type: "image/jpeg",
              name: `image_${index}.jpg`,
            });
          }
        });
      }

      console.log("FormData prepared, making API call...");

      // Make API call with FormData
      const result = await listingsApi.addListing(formData, (progress) => {
        console.log("Upload progress:", progress);
        setProgress(progress);
      });

      console.log("API response:", result);

      if (!result.ok) {
        console.error("API error details:", {
          status: result.status,
          problem: result.problem,
          data: result.data,
        });

        setUploadMessage("Upload failed");
        setTimeout(() => {
          setUploadVisible(false);
        }, 1500);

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

      setTimeout(() => {
        setUploadVisible(false);
        resetForm();
        setProgress(0);
      }, 1000);
    } catch (error) {
      console.error("Unexpected error:", error);
      console.error("Error details:", error.message, error.stack);
      setUploadMessage("Upload failed");
      setTimeout(() => {
        setUploadVisible(false);
      }, 1500);
      alert("An error occurred: " + error.message);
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
