import React from 'react';
import { StyleSheet, View } from 'react-native';
import ContactThum from './ContactThum';
import DetailListItem from './DetailListItem'; 
import { IconButton } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileContact = ({ route, navigation }) => {
  const { contact } = route.params;
  const { id, avatar, name, email, phone, cell, favorite } = contact;

  const toggleFavorite = async () => {
    try {
      const storedContacts = await AsyncStorage.getItem('@contacts_data');
      if (storedContacts !== null) {
        let parsedContacts = JSON.parse(storedContacts);
        
        const contactIndex = parsedContacts.findIndex(c => c.id === id);
        if (contactIndex > -1) {
          parsedContacts[contactIndex].favorite = !favorite;
          
          await AsyncStorage.setItem('@contacts_data', JSON.stringify(parsedContacts));
          
          navigation.setParams({
            contact: { ...contact, favorite: !favorite }
          });
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatarSection}>
        <ContactThum avatar={avatar} name={name} phone={phone} />
      </View>
      <View style={styles.detailsSection}>
        <DetailListItem icon="mail" title="Email" subtitle={email} />
        <DetailListItem icon="phone" title="Work" subtitle={phone} />
        <DetailListItem icon="smartphone" title="Personal" subtitle={cell} />
        <View style={{ alignItems: 'center' }}>
          <IconButton
            icon={favorite ? "star-check" : "star-check-outline"}
            iconColor="#663399"
            size={40}
            onPress={toggleFavorite}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  avatarSection: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'blue' },
  detailsSection: { flex: 1, backgroundColor: 'white' },
});

export default ProfileContact;