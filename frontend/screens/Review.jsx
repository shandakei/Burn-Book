import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, TextInput, StyleSheet, Alert } from 'react-native';
import theme from '../styles/theme';
import editIcon from '../assets/edit-icon.png';


const defaultProfileImage = require('../assets/default-profile-image.png');

export default function Review({ route, navigation }) {
  const { amount, selectedContacts } = route.params;
  const perPerson = (amount / selectedContacts.length).toFixed(2);
  const [proceedAnyway, setProceedAnyway] = useState(false);



  const completeSplit = () => {
    const newTransactions = selectedContacts.map(contact => ({
      title: `$${perPerson} to @${contact}`,
      date: new Date().toLocaleDateString(),
      type: 'sent',
    }));
    navigation.navigate('Home', { newTransactions: newTransactions.reverse() });
  };

  const handleDone = () => {
    const totalCents = Math.round(parseFloat(amount) * 100);

    if (!proceedAnyway && totalCents % selectedContacts.length !== 0) {
      return Alert.alert('Split not even', 'Adjust values or go back.', [
        { text: 'Back', style: 'cancel' },
        { text: 'Proceed', onPress: () => {
            setProceedAnyway(true);
            setTimeout(handleDone, 0);
          } 
        },
      ]);
    }

    completeSplit();
    setProceedAnyway(false); 
  };

console.log('amount:', amount);
console.log('perPerson:', perPerson);
console.log('parsed amount % length:', parseFloat(amount) % selectedContacts.length);


  return (
    <View style={styles.container}>
      <Text style={styles.title}>REVIEW</Text>
      <FlatList
        data={selectedContacts}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.contactRow}>
            <Image source={defaultProfileImage} style={styles.profileImage} />
            <Text style={styles.contactName}>{item}</Text>
            <TextInput
              style={styles.amountInput}
              defaultValue={`$${perPerson}`}
              keyboardType="numeric"
            />
            <TouchableOpacity>
              <Image source={editIcon} style={styles.editIcon} />
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
        <Text style={styles.doneButtonText}>DONE</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colours.primary,
    padding: theme.spacing.medium,
  },
  title: {
    fontFamily: theme.fonts.primary,
    fontSize: theme.fonts.extraLarge,
    color: theme.colours.textDark,
    textAlign: 'center',
    marginBottom: theme.spacing.large,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colours.primary,
    padding: theme.spacing.small,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.small,
    shadowColor: theme.colours.shadow,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: theme.spacing.small,
  },
  contactName: {
    flex: 1,
    fontSize: theme.fonts.medium,
    color: theme.colours.textDark,
    fontFamily: theme.fonts.primary,
  },
  amountInput: {
    backgroundColor: theme.colours.primary,
    padding: theme.spacing.small,
    borderRadius: theme.borderRadius.small,
    fontSize: theme.fonts.medium,
    color: theme.colours.textDark,
    width: 80,
    textAlign: 'right',
    fontFamily: theme.fonts.primary,
    zIndex: 1,
  },
  editIcon: {
    width: 20,
    height: 20,
    marginLeft: theme.spacing.small,
    tintColor: theme.colours.textDark, // optional: colorize the icon
  },  
  doneButton: {
    marginTop: theme.spacing.large,
    padding: theme.spacing.medium,
    backgroundColor: theme.colours.secondary,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    alignSelf: 'center',
    width: 150,
    shadowColor: theme.colours.shadow,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  doneButtonText: {
    color: theme.colours.primary,
    fontFamily: theme.fonts.primary,
    fontSize: theme.fonts.medium,
  },
});
