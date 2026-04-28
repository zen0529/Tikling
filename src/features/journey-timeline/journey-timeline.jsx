import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import TimelineCard from './components/TimelineCard';
import { useEntries } from './queries/useEntries';

/**
 * Header component displaying the Trip Title and an offline-sync status indicator.
 */
const Header = ({ title, isOfflineSyncing }) => (
  <View style={styles.headerContainer}>
    <Text style={styles.headerTitle}>{title || 'My Journey'}</Text>
    <View style={styles.syncStatus}>
      <Ionicons 
        name={isOfflineSyncing ? "cloud-offline-outline" : "cloud-done-outline"} 
        size={22} 
        color="#228B22" // Forest Green accent
      />
    </View>
  </View>
);

/**
 * Main entry point for the Journey Timeline feature.
 */
const JourneyTimeline = ({ tripId, tripTitle }) => {
  // Reactive fetch of entries using WatermelonDB observer
  const entries = useEntries(tripId);

  // You can derive this from your sync engine state
  const isOfflineSyncing = true; 

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={tripTitle} isOfflineSyncing={isOfflineSyncing} />
      
      <FlashList
        data={entries}
        renderItem={({ item }) => <TimelineCard entry={item} />}
        keyExtractor={(item) => item.id}
        estimatedItemSize={450} // Estimation to help FlashList optimize memory
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA', // Paper background throughout
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    backgroundColor: '#F8F9FA',
  },
  headerTitle: {
    fontSize: 28,
    color: '#121212', // Charcoal
    fontFamily: 'Georgia', // Serif font for classic journal vibe
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  syncStatus: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(34, 139, 34, 0.1)', // Subtle Forest Green background
  },
  listContent: {
    paddingBottom: 60, // Padding at the end of the timeline
  }
});

export default JourneyTimeline;
