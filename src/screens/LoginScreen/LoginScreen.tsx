import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import { screenEnum } from '../../navigation/screensEnum';

type LoginScreenProps = StackScreenProps<RootStackParamList>;

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Wallet App - Track Your Expenses</Text>
      <Button
        color="#5d5d5dd8"
        title="Go to Home"
        onPress={() => navigation.navigate(screenEnum.HOME_SCREEN)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    flexWrap: 'wrap',
  },
});

export default LoginScreen;
