import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS, SIZES } from '../config';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CharacterCreationPortal'>;

interface Props {
  navigation: NavigationProp;
}

const CharacterCreationPortalScreen: React.FC<Props> = ({ navigation }) => {
  const portals = [
    {
      id: 'import',
      title: '📎 Import from Link',
      description: 'Paste a Chai or Character AI link to import a character card',
      screen: 'ImportFromLink',
    },
    {
      id: 'scratch',
      title: '✏️ Create from Scratch',
      description: 'Manually create a character with full control over all attributes',
      screen: 'CreateFromScratch',
    },
    {
      id: 'photo',
      title: '📸 Photo Upload',
      description: 'Upload a photo and AI generates character attributes for you',
      screen: 'CreateFromPhoto',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create a Character</Text>
        <Text style={styles.subtitle}>Choose how you'd like to create your character</Text>
      </View>

      <View style={styles.portalsContainer}>
        {portals.map((portal) => (
          <TouchableOpacity
            key={portal.id}
            style={styles.portalCard}
            onPress={() => navigation.navigate(portal.screen as any)}
          >
            <View style={styles.portalHeader}>
              <Text style={styles.portalTitle}>{portal.title}</Text>
            </View>
            <Text style={styles.portalDescription}>{portal.description}</Text>
            <View style={styles.portalFooter}>
              <Text style={styles.portalArrow}>→</Text>
            </View>
          </TouchableOpacity>
        ))}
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
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  portalsContainer: {
    paddingHorizontal: SIZES.md,
    paddingBottom: SIZES.lg,
  },
  portalCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: SIZES.md,
    marginBottom: SIZES.md,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  portalHeader: {
    marginBottom: SIZES.sm,
  },
  portalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  portalDescription: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 20,
    marginBottom: SIZES.md,
  },
  portalFooter: {
    alignItems: 'flex-end',
  },
  portalArrow: {
    fontSize: 24,
    color: COLORS.primary,
  },
});

export default CharacterCreationPortalScreen;
