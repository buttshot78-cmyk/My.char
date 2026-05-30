import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS, SIZES } from '../config';
import APIService from '../services/api';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      setLoading(true);
      const response = await APIService.getCharacters();
      setCharacters(response.data || []);
    } catch (error) {
      console.error('Error loading characters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCharacter = () => {
    navigation.navigate('CharacterCreationPortal');
  };

  const handleCharacterPress = (characterId: string) => {
    navigation.navigate('Chat', { characterId });
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My.char</Text>
        <Text style={styles.subtitle}>AI Character Chat</Text>
      </View>

      {/* Create Character Button */}
      <TouchableOpacity
        style={styles.createButton}
        onPress={handleCreateCharacter}
      >
        <Text style={styles.createButtonText}>+ Create New Character</Text>
      </TouchableOpacity>

      {/* Characters Grid */}
      <View style={styles.charactersContainer}>
        {characters.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No characters yet</Text>
            <Text style={styles.emptyStateSubtext}>Create your first character to get started!</Text>
          </View>
        ) : (
          characters.map((character: any) => (
            <TouchableOpacity
              key={character._id}
              style={styles.characterCard}
              onPress={() => handleCharacterPress(character._id)}
            >
              {character.avatar?.url && (
                <Image
                  source={{ uri: character.avatar.url }}
                  style={styles.characterAvatar}
                />
              )}
              <View style={styles.characterInfo}>
                <Text style={styles.characterName}>{character.name}</Text>
                <Text style={styles.characterGender}>{character.gender}</Text>
              </View>
            </TouchableOpacity>
          ))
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
  header: {
    paddingHorizontal: SIZES.md,
    paddingTop: SIZES.lg,
    paddingBottom: SIZES.md,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  createButton: {
    marginHorizontal: SIZES.md,
    marginVertical: SIZES.md,
    paddingVertical: SIZES.md,
    paddingHorizontal: SIZES.md,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center',
  },
  createButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  charactersContainer: {
    paddingHorizontal: SIZES.md,
    paddingBottom: SIZES.lg,
  },
  characterCard: {
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: SIZES.md,
    marginBottom: SIZES.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  characterAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: SIZES.md,
  },
  characterInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  characterName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  characterGender: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  emptyState: {
    paddingVertical: SIZES.xl,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: COLORS.textLight,
  },
});

export default HomeScreen;
