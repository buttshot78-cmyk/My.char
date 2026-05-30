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
  Picker,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS, SIZES } from '../config';
import APIService from '../services/api';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CreateFromScratch'>;

interface Props {
  navigation: NavigationProp;
}

const CreateFromScratchScreen: React.FC<Props> = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: '',
    gender: 'male',
    backstory: '',
    traits: '',
    speech_style: '',
  });
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!formData.name.trim() || !formData.backstory.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      const characterData = {
        name: formData.name,
        gender: formData.gender,
        backstory: formData.backstory,
        personality: {
          traits: formData.traits.split(',').map(t => t.trim()),
          speech_style: formData.speech_style,
          tone: 'neutral',
        },
        creation_method: 'from_scratch',
        filter_mode: 'clean',
      };

      const response = await APIService.createCharacter(characterData);
      Alert.alert('Success', 'Character created successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to create character');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Create Character</Text>
        <Text style={styles.description}>Fill in the details for your character</Text>

        {/* Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Character name"
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            editable={!loading}
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        {/* Gender */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.gender}
              onValueChange={(value) =>
                setFormData({ ...formData, gender: value })
              }
              enabled={!loading}
            >
              <Picker.Item label="Male" value="male" />
              <Picker.Item label="Female" value="female" />
              <Picker.Item label="Non-binary" value="non-binary" />
            </Picker>
          </View>
        </View>

        {/* Backstory */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Backstory *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Character's background and history"
            value={formData.backstory}
            onChangeText={(text) =>
              setFormData({ ...formData, backstory: text })
            }
            multiline
            numberOfLines={4}
            editable={!loading}
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        {/* Traits */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Personality Traits</Text>
          <TextInput
            style={styles.input}
            placeholder="Separate with commas (e.g., brave, curious, kind)"
            value={formData.traits}
            onChangeText={(text) => setFormData({ ...formData, traits: text })}
            editable={!loading}
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        {/* Speech Style */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Speech Style</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="How does this character speak?"
            value={formData.speech_style}
            onChangeText={(text) =>
              setFormData({ ...formData, speech_style: text })
            }
            multiline
            numberOfLines={3}
            editable={!loading}
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleCreate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <Text style={styles.buttonText}>Create Character</Text>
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
  textArea: {
    textAlignVertical: 'top',
  },
  pickerContainer: {
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.md,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: SIZES.md,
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

export default CreateFromScratchScreen;
