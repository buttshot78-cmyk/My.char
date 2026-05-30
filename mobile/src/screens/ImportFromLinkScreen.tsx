import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS, SIZES } from '../config';
import APIService from '../services/api';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ImportFromLink'>;

interface Props {
  navigation: NavigationProp;
}

const ImportFromLinkScreen: React.FC<Props> = ({ navigation }) => {
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImport = async () => {
    if (!link.trim()) {
      Alert.alert('Error', 'Please enter a link');
      return;
    }

    try {
      setLoading(true);
      const response = await APIService.importFromLink(link);
      Alert.alert('Success', 'Character imported successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to import character. Please check the link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Import from Link</Text>
        <Text style={styles.description}>
          Paste a link from Chai or Character AI to import a character
        </Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Character Link</Text>
          <TextInput
            style={styles.input}
            placeholder="https://..."
            value={link}
            onChangeText={setLink}
            editable={!loading}
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleImport}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <Text style={styles.buttonText}>Import Character</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.sm,
  },
  description: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: SIZES.lg,
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: SIZES.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.sm,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    fontSize: 14,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default ImportFromLinkScreen;
