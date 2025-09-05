import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import theme from '../styles/theme';
import BackButton from '../components/BackButton';


export default function Login({ navigation }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [form, setForm] = useState({ user: '', pass: '' });
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { user, pass } = form;
    if (isSignup || (user === 'User' && pass === '123')) {
      setLoggedIn(true);
      setUsername(user);
    } else {
      alert('Invalid credentials');
    }
  };

  if (loggedIn) {
    return (
      <View style={styles.container}>
        <Text style={styles.welcome}>Welcome, {username}!</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home', { username })}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Enter App</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isSignup ? 'Sign Up' : 'Login'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={form.user}
        onChangeText={(text) => setForm({ ...form, user: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={form.pass}
        onChangeText={(text) => setForm({ ...form, pass: text })}
      />
      <TouchableOpacity onPress={handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>{isSignup ? 'Sign Up' : 'Login'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setIsSignup(!isSignup)}>
        <Text style={styles.link}>{isSignup ? 'Have an account? Log in' : 'New here? Sign up'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colours.primary,
      padding: theme.spacing.medium,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      fontSize: theme.fonts.large,
      fontFamily: theme.fonts.header,
      color: theme.colours.textDark,
      marginBottom: theme.spacing.large,
      textAlign: 'center',
    },
    input: {
      width: '100%',
      borderWidth: 1,
      borderColor: theme.colours.textDark,
      backgroundColor: theme.colours.secondary,
      padding: theme.spacing.small,
      borderRadius: theme.borderRadius.small,
      marginBottom: theme.spacing.medium,
      fontFamily: theme.fonts.mont,
      fontSize: theme.fonts.medium,
    },
    button: {
      backgroundColor: theme.colours.darkBackground,
      paddingVertical: theme.spacing.small,
      paddingHorizontal: theme.spacing.large,
      borderRadius: theme.borderRadius.medium,
      marginVertical: theme.spacing.medium,
    },
    buttonText: {
      color: theme.colours.textLight,
      fontFamily: theme.fonts.primary,
      fontSize: theme.fonts.medium,
    },
    link: {
      color: theme.colours.textDark,
      fontFamily: theme.fonts.mont,
      marginTop: theme.spacing.small,
    },
    welcome: {
      fontSize: theme.fonts.large,
      fontFamily: theme.fonts.header,
      marginBottom: theme.spacing.large,
      color: theme.colours.textDark,
    },
  });
  