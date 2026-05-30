import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS, SIZES } from '../config';
import APIService from '../services/api';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CreateFromPhoto'>;

interface Props {
  navigation: NavigationProp;
}

const CreateFromPhotoScreen: React.FC<Props> = ({ navigation }) => {
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generatedData, setGeneratedData] = useState<any>(null);

  const handlePickPhoto = async () => {
    // Photo picker logic would go here
    // For now, show placeholder
    Alert.alert('Info', 'Photo picker coming soon!');
  };

  const handleGenerateFromPhoto = async () => {
    if (!photoUri) {
      Alert.alert('Error', 'Please select a photo first');
      return;
    }

    try {
      setGenerating(true);
      const response = await APIService.generateFromPhoto(photoUri);
      setGeneratedData(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate character from photo');
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveCharacter = async () => {
    if (!generatedData) return;

    try {
      setLoading(true);
      const characterData = {
        ...generatedData,
        creation_method: 'photo_upload',
        filter_mode: 'clean',
      };
      await APIService.createCharacter(characterData);
      Alert.alert('Success', 'Character created from photo!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save character');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Create from Photo</Text>
        <Text style={styles.description}>
          Upload a photo and AI will generate character attributes
        </Text>

        {/* Photo Picker */}
        <TouchableOpacity
          style={styles.photoPicker}
          onPress={handlePickPhoto}
          disabled={loading || generating}
        >
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.photoPreview} />
          ) : (
            <View style={styles.photoPlaceholder}>
              <Text style={styles.photoPlaceholderText}>📸</Text>
              <Text style={styles.photoPlaceholderLabel}>Select Photo</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Generate Button */}
        {photoUri && !generatedData && (
          <TouchableOpacity
            style={[styles.button, generating && styles.buttonDisabled]}
            onPress={handleGenerateFromPhoto}
            disabled={generating}
          >
            {generating ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>Generate Character</Text>
            )}
          </TouchableOpacity>
        )}

        {/* Generated Data Preview */}
        {generatedData && (
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Generated Character</Text>
            <View style={styles.previewField}>
              <Text style={styles.previewLabel}>Name:</Text>
              <Text style={styles.previewValue}>{generatedData.name}</Text>
            </View>
            <View style={styles.previewField}>
              <Text style={styles.previewLabel}>Gender:</Text>
              <Text style={styles.previewValue}>{generatedData.gender}</Text>
            </View>
            <View style={styles.previewField}>
              <Text style={styles.previewLabel}>Backstory:</Text>
              <Text style={styles.previewValue}>{generatedData.backstory}</Text>
            </View>

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSaveCharacter}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <Text style={styles.buttonText}>Save Character</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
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
  photoPicker: {
    marginBottom: SIZES.lg,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
  },
  photoPreview: {
    width: '100%',
    height: 300,
  },
  photoPlaceholder: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoPlaceholderText: {
    fontSize: 48,
    marginBottom: SIZES.md,
  },
  photoPlaceholderLabel: {
    fontSize: 16,
    color: COLORS.textLight,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.md,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  previewContainer: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: SIZES.md,
    marginTop: SIZES.lg,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },
  previewField: {
    marginBottom: SIZES.md,
  },
  previewLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textLight,
    marginBottom: SIZES.xs,
  },
  previewValue: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
  },
});

export default CreateFromPhotoScreen;
