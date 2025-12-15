import client from "./client";

const endpoint = "/listings";

const getListings = () => client.get(endpoint);

export const addListing = (listing, onUploadProgress) => {
  console.log("API: addListing received data type:", typeof listing);
  console.log("API: Is FormData?", listing instanceof FormData);

  // If it's already FormData, send it directly
  if (listing instanceof FormData) {
    console.log("API: Sending FormData directly");

    // Debug: Log FormData contents
    for (let pair of listing.entries()) {
      console.log(`API FormData: ${pair[0]} =`, pair[1]);
    }

    return client.post(endpoint, listing, {
      onUploadProgress: (progress) =>
        onUploadProgress(progress.loaded / progress.total),
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  // Otherwise, create FormData from the object (for backward compatibility)
  console.log("API: Creating FormData from object");
  const data = new FormData();
  data.append("title", listing.title);
  data.append("categoryId", listing.category.value.toString());
  data.append("description", listing.description || "");

  // Add userId if available
  if (listing.userId) {
    data.append("userId", listing.userId.toString());
  }

  listing.images.forEach((image, index) => {
    // Handle both string URIs and image objects
    const imageUri = typeof image === "string" ? image : image.uri;
    if (imageUri) {
      data.append("images", {
        name: "image" + index,
        type: "image/jpeg",
        uri: imageUri,
      });
    }
  });

  if (listing.location)
    data.append("location", JSON.stringify(listing.location));

  return client.post(endpoint, data, {
    onUploadProgress: (progress) =>
      onUploadProgress(progress.loaded / progress.total),
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export default {
  addListing,
  getListings,
};
