import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

/**
 * A "Classic" styled card: Large edge-to-edge image, followed by a Serif-font narrative.
 */
const TimelineCard = ({ entry }) => {
  // Format timestamp for display (fallback if invalid)
  const displayDate = entry.timestamp 
    ? new Date(entry.timestamp).toLocaleString(undefined, { 
        year: 'numeric', month: 'short', day: 'numeric', 
        hour: '2-digit', minute: '2-digit' 
      })
    : 'Unknown Date';

  return (
    <View style={styles.cardContainer}>
      {/* Edge-to-edge image */}
      {entry.imagePath && (
        <Image 
          source={{ uri: entry.imagePath }} 
          style={styles.image} 
          accessible={true}
          accessibilityLabel="Journey entry photo"
        />
      )}
      
      <View style={styles.contentContainer}>
        {/* Subtle, dimmed sub-header for metadata */}
        <Text style={styles.metadata}>
          {displayDate} {entry.gpsData ? ` • ${entry.gpsData}` : ''}
        </Text>
        
        {/* Serif-font narrative block */}
        {entry.narrative ? (
          <Text style={styles.narrative}>
            {entry.narrative}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#F8F9FA', // Paper background
    marginBottom: 48, // Meaningful white space between entries
  },
  image: {
    width: '100%',
    aspectRatio: 1, // Square aspect ratio or dynamic based on image
    resizeMode: 'cover',
  },
  contentContainer: {
    paddingTop: 24,
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  metadata: {
    color: '#888888', // Dimmed sub-header
    fontSize: 11,
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontFamily: 'System', // Clean sans-serif for metadata
    fontWeight: '500',
  },
  narrative: {
    color: '#121212', // Charcoal
    fontSize: 18,
    lineHeight: 28, // Ample line height for reading comfort
    fontFamily: 'Georgia', // Classic Serif font
  }
});

export default TimelineCard;
