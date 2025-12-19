import React from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import CardContainer from '../../components/CardContainer/CardContainer';
import Transactions from '../../components/Transactions/Transactions';

type HomeScreenProps = StackScreenProps<RootStackParamList>;

const mockData = {
  name: 'Ahlan Yehia ashraf',
  income: 0,
  expense: 0,
};

const HomeScreen: React.FC<HomeScreenProps> = () => {
  return (
    <ScrollView style={{ flex: 1 }}>
      <View style={styles.screenView}>
        <Text style={styles.HeaderText}>{mockData.name}</Text>
        <CardContainer data={mockData} />
        <Transactions />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screenView: {
    flex: 1,
    padding: 12,
    gap: 12,
  },
  HeaderText: {
    fontSize: 20,
    fontWeight: 'bold',
    flexWrap: 'wrap',
  },
});

export default HomeScreen;
