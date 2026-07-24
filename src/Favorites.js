import React, { useState, useCallback } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import ContactThumbnail from './ContactThum';

const keyExtractor = ({ id }) => id;

const Favorites = ({ navigation }) => {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = async () => {
    try {
      const storedContacts = await AsyncStorage.getItem('@contacts_data');
      if (storedContacts !== null) {
        const parsedContacts = JSON.parse(storedContacts);
        const favs = parsedContacts.filter((contact) => contact.favorite);
        setFavorites(favs);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const renderFavoriteThumbnail = ({ item }) => {
    return (
      <ContactThumbnail
        avatar={item.avatar}
        onPress={() => navigation.navigate('ProfileContact', { contact: item })}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={keyExtractor}
        numColumns={3}
        contentContainerStyle={styles.list}
        renderItem={renderFavoriteThumbnail}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: "white", justifyContent: 'center', flex: 1 },
  list: { alignItems: 'center' },
});

export default Favorites;