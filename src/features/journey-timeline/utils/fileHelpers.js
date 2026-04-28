import * as FileSystem from 'expo-file-system';

/**
 * Copies an imported image from the system picker to the local Tikling trip folder.
 * Ensures atomicity by copying before DB creation.
 * 
 * @param {string} sourceUri - The original URI from the system image picker
 * @param {string} tripId - The ID of the current trip
 * @returns {Promise<string>} The new localPath in the app's document directory
 */
export const processImageImport = async (sourceUri, tripId) => {
  if (!sourceUri || !tripId) {
    throw new Error('sourceUri and tripId are required');
  }

  const timestamp = Date.now();
  
  // Extract extension from sourceUri, fallback to 'jpg' if not found
  const parts = sourceUri.split('.');
  const extension = parts.length > 1 ? parts.pop() : 'jpg';
  const filename = `${timestamp}.${extension}`;
  
  // Base directory strategy: /Documents/Tikling/Trips/[TripID]/
  const tripFolder = `${FileSystem.documentDirectory}Tikling/Trips/${tripId}/`;
  const localPath = `${tripFolder}${filename}`;

  try {
    // Ensure the trip directory exists before copying
    const dirInfo = await FileSystem.getInfoAsync(tripFolder);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(tripFolder, { intermediates: true });
    }

    // Copy file to the internal directory (Atomic operation prior to DB record)
    await FileSystem.copyAsync({
      from: sourceUri,
      to: localPath
    });

    return localPath;
  } catch (error) {
    console.error('Failed to process image import:', error);
    throw error;
  }
};
