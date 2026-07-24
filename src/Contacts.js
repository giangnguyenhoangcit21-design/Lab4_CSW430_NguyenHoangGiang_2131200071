import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import uuid from 'react-native-uuid';
import 'react-native-get-random-values'; 

import ContactListItem from './ContactListItem';

const keyExtractor = ({ id }) => id;

const mapContacts = (contact) => {
  const { name, picture, phone, cell, email } = contact;
  return {
    id: uuid.v4(),
    name: name.first + ' ' + name.last,
    avatar: picture.large,
    phone,
    cell,
    email,
    favorite: Math.random() < 0.1 ? true : false,
  };
};

const Contacts = ({ navigation }) => {
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    try {
      const storedContacts = await AsyncStorage.getItem('@contacts_data');
      if (storedContacts !== null) {
        setContacts(JSON.parse(storedContacts));
      } else {
        const response = await fetch("https://randomuser.me/api/?results=50");
        const data = await response.json();
        const formattedContacts = data.results.map(mapContacts);
        
        await AsyncStorage.setItem('@contacts_data', JSON.stringify(formattedContacts));
        setContacts(formattedContacts);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadContacts();
    }, [])
  );

  const renderContacts = ({ item }) => {
    return (
      <ContactListItem
        name={item.name}
        avatar={item.avatar}
        phone={item.phone}
        onPress={() => navigation.navigate("ProfileContact", { contact: item })}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={keyExtractor}
        renderItem={renderContacts}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'center', flex: 1, paddingLeft: 10, paddingRight: 10, backgroundColor: 'white' }
});

export default Contacts;