import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import theme from '../styles/theme';
import names from '../utils/names';
import BackButton from '../components/BackButton';

const defaultProfileImage = require('../assets/default-profile-image.png');

export default function NewPayment({ navigation }) {
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState(1);
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [availableContacts, setAvailableContacts] = useState(names.slice(0, 10));

  const handleNext = () => {
    if (step === 1 && amount) setStep(2);
  };

  const handleFinish = () => {
    if (selectedContacts.length > 0) {
      navigation.navigate('Review', { amount, selectedContacts });
    }
  };

  const addContact = (contact) => {
    setSelectedContacts((prev) => [...prev, contact]);
    setAvailableContacts((prev) => prev.filter((c) => c !== contact));
  };

  const removeContact = (contact) => {
    setSelectedContacts((prev) => prev.filter((c) => c !== contact));
    setAvailableContacts((prev) => [...prev, contact]);
  };

  const filteredContacts = availableContacts.filter((contact) =>
    contact.toLowerCase().startsWith(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <BackButton navigation={navigation} />

      <View style={styles.bubbleContainer}>
        <View style={styles.chatBubble}>
          <Text style={styles.chatText}>How much?</Text>
          <View style={styles.bubbleTailLeft} />
        </View>

        <View style={styles.inputBubbleContainer}>
          <TextInput
            style={styles.inputBubble}
            placeholder="$0.00"
            placeholderTextColor={theme.colours.textLight}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            onSubmitEditing={handleNext}
          />
          <View style={styles.bubbleTailRight} />
        </View>

        {step >= 2 && (
          <View style={styles.chatBubble}>
            <Text style={styles.chatText}>With who?</Text>
            <View style={styles.bubbleTailLeft} />
          </View>
        )}
      </View>

      {step >= 2 && selectedContacts.length > 0 && (
        <View style={styles.userBubble}>
          {selectedContacts.map((contact, index) => (
            <View key={index} style={styles.selectedContactBubble}>
              <Image source={defaultProfileImage} style={styles.profileImage} />
              <Text style={styles.contactName}>{contact}</Text>
              <TouchableOpacity onPress={() => removeContact(contact)}>
                <Text style={styles.removeIcon}>✖</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {step >= 2 && (
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search contacts..."
            placeholderTextColor="#000"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      )}

      {step >= 2 && (
        <ScrollView style={styles.contactList}>
          <FlatList
            data={filteredContacts.map((name, index) => ({ id: index.toString(), name }))}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.contactItem}
                onPress={() => addContact(item.name)}
              >
                <Image source={defaultProfileImage} style={styles.profileImage} />
                <Text style={styles.contactText}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        </ScrollView>
      )}

      {step >= 2 && selectedContacts.length > 0 && (
        <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
          <Text style={styles.finishButtonText}>DONE</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colours.primary,
    padding: theme.spacing.medium,
  },
  bubbleContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginTop: theme.spacing.medium,
  },
  chatBubble: {
    backgroundColor: theme.colours.secondary,
    padding: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 20,
    position: 'relative',
  },
  inputBubbleContainer: {
    alignSelf: 'flex-end',
    position: 'relative',
    marginBottom: 20,
  },
  inputBubble: {
    backgroundColor: 'black',
    padding: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    color: theme.colours.textLight,
    fontSize: theme.fonts.medium,
    fontFamily: theme.fonts.primary,
  },
  bubbleTailLeft: {
    position: 'absolute',
    bottom: -10,
    left: 15,
    width: 0,
    height: 0,
    borderTopWidth: 10,
    borderTopColor: theme.colours.secondary,
    borderLeftWidth: 10,
    borderLeftColor: 'transparent',
    borderRightWidth: 10,
    borderRightColor: 'transparent',
  },
  bubbleTailRight: {
    position: 'absolute',
    bottom: -10,
    right: 15,
    width: 0,
    height: 0,
    borderTopWidth: 10,
    borderTopColor: theme.colours.textDark,
    borderLeftWidth: 10,
    borderLeftColor: 'transparent',
    borderRightWidth: 10,
    borderRightColor: 'transparent',
  },
  chatText: {
    fontFamily: theme.fonts.primary,
    fontSize: theme.fonts.medium,
    color: theme.colours.textDark,
  },
  userBubble: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    fontFamily: theme.fonts.primary,
  },
  selectedContactBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ddd',
    padding: 8,
    borderRadius: 15,
    margin: 5,
  },
  profileImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 5,
  },
  contactName: {
    fontSize: 14,
    color: theme.colours.textDark,
    marginRight: 5,
    fontFamily: theme.fonts.primary,
  },
  removeIcon: {
    fontSize: 14,
    color: 'red',
  },
  searchContainer: {
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: theme.colours.secondary,
    padding: 10,
    borderRadius: 10,
    fontSize: 16,
    color: theme.colours.textDark,
    fontFamily: theme.fonts.primary,
  },
  contactList: {
    maxHeight: 250,
    marginTop: 10,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    backgroundColor: theme.colours.primary,
    borderRadius: 10,
  },
  contactText: {
    color: theme.colours.textDark,
    marginLeft: 10,
    fontFamily: theme.fonts.primary,
  },
  finishButton: {
    marginTop: 20,
    padding: 15,
    backgroundColor: theme.colours.secondary,
    borderRadius: 20,
    alignItems: 'center',
    alignSelf: 'center',
    width: 150,
    shadowColor: theme.colours.shadow,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  finishButtonText: {
    color: theme.colours.primary,
    fontFamily: theme.fonts.primary,
    fontSize: theme.fonts.medium,
  },
});
