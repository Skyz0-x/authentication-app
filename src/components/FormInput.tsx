import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

type FormInputProps = TextInputProps & {
  label: string;
  error?: string;
  rightIcon?: React.ReactNode;
};

export function FormInput({ label, error, rightIcon, style, onFocus, onBlur, ...props }: FormInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputWrapper,
          isFocused && styles.inputWrapperFocused,
          error ? styles.inputWrapperError : null,
        ]}
      >
        <TextInput
          placeholderTextColor="#98a2b3"
          style={[styles.input, rightIcon ? styles.inputWithIcon : null, style]}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...props}
        />
        {rightIcon ? <View style={styles.iconSlot}>{rightIcon}</View> : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    color: '#344054',
    fontSize: 12,
    marginBottom: 6,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderColor: '#d0d5dd',
    borderWidth: 1,
    borderRadius: 12,
  },
  inputWrapperFocused: {
    borderColor: '#C01E30',
    backgroundColor: '#ffffff',
    shadowColor: '#C01E30',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },
  inputWrapperError: {
    borderColor: '#D92D20',
  },
  input: {
    flex: 1,
    color: '#101828',
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  inputWithIcon: {
    paddingRight: 6,
  },
  iconSlot: {
    paddingHorizontal: 12,
  },
  errorText: {
    color: '#D92D20',
    marginTop: 5,
    fontSize: 12,
  },
});
