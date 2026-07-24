import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const DetailListItem = ({ icon, title, subtitle }) => {
  return (
    <View style={styles.borderContainer}>
      <View style={styles.wrapper}>
        <Icon name={icon} size={24} color="black" />
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  borderContainer: { paddingLeft: 24 },
  wrapper: {
    flexDirection: 'row', paddingTop: 16, paddingBottom: 16, paddingRight: 24,
    borderBottomColor: "grey", borderBottomWidth: StyleSheet.hairlineWidth, alignItems: 'center'
  },
  contentContainer: { justifyContent: 'center', flex: 1, marginLeft: 20 },
  title: { color: "black", fontWeight: 'bold', fontSize: 16 },
  subtitle: { color: "blue", fontSize: 15, marginTop: 4 },
});

export default DetailListItem;