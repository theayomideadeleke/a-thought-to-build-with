import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ThoughtWidget from './src/widgets/ThoughtWidget';
import { getTodayThought, type Thought } from './src/lib/thoughts';

const CACHE_KEY = 'thoughts-to-build-with:latest-thought';

export default function App() {
  const [thought, setThought] = useState<Thought | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const refreshThought = useCallback(async () => {
    setRefreshing(true);
    setMessage(null);

    try {
      const latest = await getTodayThought();
      if (latest) {
        setThought(latest);
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(latest));
        ThoughtWidget.updateSnapshot({
          thought: latest.thought,
          publishDate: latest.publish_date,
          thoughtId: latest.id,
        });
      } else {
        setMessage('Your next thought is being prepared.');
      }
    } catch {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        const saved = JSON.parse(cached) as Thought;
        setThought(saved);
        ThoughtWidget.updateSnapshot({
          thought: saved.thought,
          publishDate: saved.publish_date,
          thoughtId: saved.id,
        });
        setMessage('Showing your last available thought.');
      } else {
        setMessage('We could not load today’s thought. Please try again.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void refreshThought();
  }, [refreshThought]);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F2EA" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>A DAILY THINKING COMPANION</Text>
        <Text style={styles.heading}>Thoughts to Build With</Text>

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator color="#68483D" size="large" />
          </View>
        ) : thought ? (
          <View style={styles.thoughtArea}>
            <Text style={styles.date}>{formatDisplayDate(thought.publish_date)}</Text>
            <Text style={styles.thought}>{thought.thought}</Text>
          </View>
        ) : (
          <View style={styles.thoughtArea}>
            <Text style={styles.empty}>{message ?? 'Your next thought is being prepared.'}</Text>
          </View>
        )}

        {message && thought && <Text style={styles.note}>{message}</Text>}

        <Pressable
          accessibilityRole="button"
          onPress={() => void refreshThought()}
          disabled={refreshing}
          style={({ pressed }) => [styles.refresh, pressed && styles.refreshPressed]}
        >
          <Text style={styles.refreshText}>
            {refreshing ? 'Checking…' : 'Refresh thought'}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function formatDisplayDate(value: string) {
  const date = new Date(`${value}T12:00:00+01:00`);
  return new Intl.DateTimeFormat('en-NG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Lagos',
  }).format(date);
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F6F2EA',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 76,
    paddingBottom: 48,
  },
  eyebrow: {
    color: '#8A7468',
    fontSize: 10,
    letterSpacing: 2.1,
    marginBottom: 12,
  },
  heading: {
    color: '#4B332D',
    fontSize: 23,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  loading: {
    minHeight: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thoughtArea: {
    marginTop: 76,
    marginBottom: 48,
  },
  date: {
    color: '#8A7468',
    fontSize: 12,
    letterSpacing: 0.7,
    marginBottom: 22,
  },
  thought: {
    color: '#392A26',
    fontSize: 29,
    lineHeight: 40,
    fontWeight: '500',
    letterSpacing: -0.65,
  },
  empty: {
    color: '#6E5A50',
    fontSize: 19,
    lineHeight: 29,
  },
  note: {
    color: '#8A7468',
    fontSize: 12,
    marginTop: -26,
    marginBottom: 24,
  },
  refresh: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#C9B9AA',
    borderRadius: 3,
  },
  refreshPressed: {
    opacity: 0.6,
  },
  refreshText: {
    color: '#68483D',
    fontSize: 13,
    fontWeight: '500',
  },
});