import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'solid' | 'ghost';
};

export function PrimaryButton({ title, onPress, loading = false, variant = 'solid' }: PrimaryButtonProps) {
  const isGhost = variant === 'ghost';

  return (
    <Pressable
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isGhost ? styles.ghostButton : styles.solidButton,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isGhost ? '#C01E30' : '#ffffff'} />
      ) : (
        <Text style={[styles.buttonText, isGhost ? styles.ghostText : styles.solidText]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
    paddingHorizontal: 20,
  },
  solidButton: {
    backgroundColor: '#C01E30',
    shadowColor: '#C01E30',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  ghostButton: {
    borderWidth: 1.5,
    borderColor: '#C01E30',
    backgroundColor: '#ffffff',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  solidText: {
    color: '#ffffff',
  },
  ghostText: {
    color: '#C01E30',
  },
  pressed: {
    opacity: 0.85,
  },
});
