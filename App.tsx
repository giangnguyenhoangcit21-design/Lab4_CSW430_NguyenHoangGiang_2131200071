import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialIcons';

import Contacts from './src/Contacts';
import ProfileContact from './src/ProfileContact';
import Favorites from './src/Favorites';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function ContactsScreens() {
  return (
    <Stack.Navigator initialRouteName="Contacts" screenOptions={{ headerShown: true }}>
      <Stack.Screen
        name="Contacts"
        component={Contacts}
        options={({ navigation }: any) => ({
          title: "Contacts",
          headerLeft: () => (
            <Icon
              name="menu"
              size={28}
              color="black"
              style={{ marginLeft: 15 }}
              onPress={() => navigation.toggleDrawer()}
            />
          )
        })}
      />
      <Stack.Screen name="ProfileContact" component={ProfileContact} options={{ title: "Profile contact" }} />
    </Stack.Navigator>
  );
}

function FavoriteScreens() {
  return (
    <Stack.Navigator initialRouteName="Favorites" screenOptions={{ headerShown: true }}>
      <Stack.Screen
        name="Favorites"
        component={Favorites}
        options={({ navigation }: any) => ({
          title: "Favorites",
          headerLeft: () => (
            <Icon
              name="menu"
              size={28}
              color="black"
              style={{ marginLeft: 15 }}
              onPress={() => navigation.toggleDrawer()}
            />
          )
        })}
      />
      <Stack.Screen
        name="ProfileContact"
        component={ProfileContact}
        options={{ title: "Profile contact" }}
      />
    </Stack.Navigator>
  );
}

const App = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="ContactsScreens">
        <Drawer.Screen
          name="ContactsScreens"
          component={ContactsScreens}
          options={{
            title: 'Contacts',
            headerShown: false,
            drawerIcon: ({ color }) => <Icon name="format-list-bulleted" size={24} color={color} />
          }}
        />
        <Drawer.Screen
          name="FavoriteScreens"
          component={FavoriteScreens}
          options={{
            title: 'Favorites',
            headerShown: false,
            drawerIcon: ({ color }) => <Icon name="star" size={24} color={color} />
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default App;