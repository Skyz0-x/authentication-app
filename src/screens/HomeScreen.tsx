import React from 'react';
import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenBackground } from '../components/ScreenBackground';
import { useAuth } from '../context/AuthContext';

export function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.container}>
        <Image
          source={require('../../assets/images/klodiusLogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.card}>
          <Text style={styles.badge}>AUTHENTICATED</Text>
          <Text style={styles.title}>Home Screen</Text>
          <Text style={styles.subtitle}>You are successfully logged in.</Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Name</Text>
            <Text style={styles.infoValue}>{user?.name}</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{user?.email}</Text>
          </View>

          <PrimaryButton title="Logout" onPress={logout} />
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 18,
  },
  logo: {
    width: 220,
    height: 57,
    alignSelf: 'center',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#eaecf0',
    shadowColor: '#101828',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
  },
  badge: {
    color: '#067647',
    backgroundColor: '#ecfdf3',
    borderWidth: 1,
    borderColor: '#abefc6',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: 'hidden',
    fontSize: 11,
    marginBottom: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  title: {
    color: '#101828',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: '#667085',
    marginBottom: 18,
    fontSize: 14,
  },
  infoBox: {
    backgroundColor: '#f9fafb',
    borderColor: '#eaecf0',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  infoLabel: {
    color: '#667085',
    fontSize: 11,
    marginBottom: 3,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  infoValue: {
    color: '#101828',
    fontSize: 16,
    fontWeight: '700',
  },
});
