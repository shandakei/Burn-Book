import React from 'react';
import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import back from '../assets/back.png';

const BackButton = ({ style }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      onPress={() => navigation.goBack()} 
      style={[{ alignSelf: 'flex-start' }, style]}
      accessibilityLabel="back-button"
    >
      <Image source={back} style={styles.back} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  back: {
    width: 24,
    height: 24,
  },
});

export default BackButton;
