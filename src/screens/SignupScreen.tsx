import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View, Modal } from 'react-native';
import { FormInput } from '../components/FormInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenBackground } from '../components/ScreenBackground';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../types/navigation';
import { hasMinLength, isValidEmail } from '../utils/validators';

type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;

export function SignupScreen({ navigation }: Props) {
  const { signup } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [nameError, setNameError] = useState<string | undefined>();
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | undefined>();
  const [generalError, setGeneralError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSignup = async () => {
    setGeneralError(undefined);
    let valid = true;

    if (!name.trim()) {
      setNameError('Name is required.');
      valid = false;
    } else {
      setNameError(undefined);
    }

    if (!isValidEmail(email)) {
      setEmailError('Enter a valid email address.');
      valid = false;
    } else {
      setEmailError(undefined);
    }

    if (!hasMinLength(password, 6)) {
      setPasswordError('Password must be at least 6 characters.');
      valid = false;
    } else {
      setPasswordError(undefined);
    }

    if (!confirmPassword.trim()) {
      setConfirmPasswordError('Please confirm your password.');
      valid = false;
    } else if (confirmPassword !== password) {
      setConfirmPasswordError('Passwords do not match.');
      valid = false;
    } else {
      setConfirmPasswordError(undefined);
    }

    if (!valid) {
      return;
    }

    setIsSubmitting(true);
    const result = await signup(name, email, password);
    setIsSubmitting(false);

    if (!result.success) {
      setGeneralError(result.error ?? 'Unable to create account.');
    } else {
      // After successful signup, show success modal and require the user to sign in.
      setShowSuccessModal(true);
    }
  };

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <Image
            source={require('../../assets/images/klodiusLogo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <View style={styles.card}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up and start using the app.</Text>

            <FormInput
              autoCapitalize="words"
              label="Name"
              onChangeText={setName}
              placeholder="John Doe"
              value={name}
              error={nameError}
            />

            <FormInput
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              label="Email"
              onChangeText={setEmail}
              placeholder="you@example.com"
              value={email}
              error={emailError}
            />

            <FormInput
              autoCapitalize="none"
              autoCorrect={false}
              label="Password"
              onChangeText={setPassword}
              placeholder="At least 6 characters"
              secureTextEntry={!showPassword}
              value={password}
              error={passwordError}
              rightIcon={
                <Pressable onPress={() => setShowPassword((prev) => !prev)} hitSlop={8}>
                  <Ionicons
                    name={showPassword ? 'eye' : 'eye-off'}
                    size={20}
                    color="#667085"
                  />
                </Pressable>
              }
            />

            <FormInput
              autoCapitalize="none"
              autoCorrect={false}
              label="Confirm Password"
              onChangeText={setConfirmPassword}
              placeholder="Re-enter your password"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              error={confirmPasswordError}
              rightIcon={
                <Pressable onPress={() => setShowConfirmPassword((prev) => !prev)} hitSlop={8}>
                  <Ionicons
                    name={showConfirmPassword ? 'eye' : 'eye-off'}
                    size={20}
                    color="#667085"
                  />
                </Pressable>
              }
            />

            {generalError ? <Text style={styles.generalError}>{generalError}</Text> : null}

            <PrimaryButton title="Signup" onPress={handleSignup} loading={isSubmitting} />
            <PrimaryButton
              title="Go to Login"
              onPress={() => navigation.navigate('Login')}
              variant="ghost"
            />
          </View>
          <Modal
            visible={showSuccessModal}
            transparent
            animationType="fade"
            onRequestClose={() => setShowSuccessModal(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Account Created</Text>
                <Text style={styles.modalMessage}>Your account was created successfully. Please sign in to continue.</Text>
                <View style={styles.modalButtonWrapper}>
                  <PrimaryButton
                    title="Go to Login"
                    onPress={() => {
                      setShowSuccessModal(false);
                      navigation.navigate('Login', { email });
                    }}
                  />
                </View>
              </View>
            </View>
          </Modal>
        </ScrollView>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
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
  title: {
    color: '#101828',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: '#667085',
    marginBottom: 20,
    fontSize: 14,
  },
  generalError: {
    color: '#D92D20',
    marginBottom: 8,
    fontSize: 13,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 8,
  },
  modalMessage: {
    color: '#344054',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },
  modalButtonWrapper: {
    width: '60%',
    minWidth: 200,
  },
});
