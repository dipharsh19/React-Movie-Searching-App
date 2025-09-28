import { Client, Databases } from "appwrite";

const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT) // from your .env.local
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

const databases = new Databases(client);

export const updateSearchCount = async (query, movie) => {
  try {
    // Adjust for OMDb fields
    const result = await databases.createDocument(
      import.meta.env.VITE_APPWRITE_DATABASE_ID,
      import.meta.env.VITE_APPWRITE_COLLECTION_ID,
      'unique()',
      {
        query,
        title: movie.Title,
        poster: movie.Poster,
        year: movie.Year,
        imdbID: movie.imdbID,
      }
    );
    return result;
  } catch (error) {
    console.error("Appwrite error:", error);
  }
};
