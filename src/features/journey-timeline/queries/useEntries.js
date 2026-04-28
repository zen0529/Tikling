import { Q } from '@nozbe/watermelondb';
import { useDatabase } from '@nozbe/watermelondb/hooks';
import { useEffect, useState } from 'react';

/**
 * WatermelonDB observer to fetch entries for a specific trip_id.
 * It is reactive, so UI updates automatically when entries are added/modified.
 */
export function useEntries(tripId) {
  const database = useDatabase();
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    if (!tripId) return;

    const entriesCollection = database.collections.get('entries');

    // Query entries by trip_id, sorted by timestamp descending
    const query = entriesCollection.query(
      Q.where('trip_id', tripId),
      Q.sortBy('timestamp', Q.desc)
    );

    // Subscribe to query changes to make it reactive
    const subscription = query.observe().subscribe(data => {
      setEntries(data);
    });

    // Cleanup subscription on unmount
    return () => subscription.unsubscribe();
  }, [database, tripId]);

  return entries;
}
