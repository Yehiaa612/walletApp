import { useState } from 'react';
import { View, Text, Pressable, ImageComponent } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';

const Transactions = () => {
  const [showInputValue, setShowInputValue] = useState(false);
  const handleTransaction = () => {
    setShowInputValue(!showInputValue);
  };

  return (
    <>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 16 }}>Recent Transactions</Text>
        <Pressable onPress={handleTransaction}>
          <Text style={{ color: '#006c19eb', fontSize: 16 }}>
            Add Transaction +
          </Text>
        </Pressable>
      </View>
      {showInputValue && (
        <TextInput
          style={{
            height: 40,
            borderColor: '#ccc',
            borderWidth: 1,
            paddingHorizontal: 10,
            borderRadius: 5,
            alignSelf: 'stretch',
            marginTop: 8,
          }}
          keyboardType="numeric"
          placeholder="Type your transaction"
          //   value={}
          //   onChangeText={}
        />
      )}
    </>
  );
};

export default Transactions;
