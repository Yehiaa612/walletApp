import { useState } from 'react';
import { Text, View, StyleSheet, Pressable } from 'react-native';
import { TextInput } from 'react-native-gesture-handler'; // تأكد من استيرادها بشكل صحيح إذا كانت جزءاً من مكتبة gesture-handler

interface CardContainerProps {
  data: {
    name: string;
    income: number;
    expense: number;
  };
}

const CardContainer = ({ data }: CardContainerProps) => {
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleButtonClick = () => {
    if (showInput) {
      setInputValue(inputValue);
    }
    setShowInput(!showInput);
  };

  return (
    <View style={styles.cardContainer}>
      <Text style={[styles.textBody, { color: '#000', textAlign: 'center' }]}>
        My finance in november
      </Text>
      <Text
        style={[styles.textBody, { color: '#5d5b5beb', textAlign: 'center' }]}
      >
        net income
      </Text>
      <Text style={[styles.textBody, { color: '#000', textAlign: 'center' }]}>
        {data.income} EGP
      </Text>
      <View style={styles.divider} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 16 }}>Set Budget</Text>
        <View
          style={{
            flexDirection: 'row',
            gap: 12,
          }}
        >
          <Text style={{ fontSize: 32, textAlign: 'center' }}>
            {inputValue || '0'} EGP
          </Text>
          <Pressable onPress={handleButtonClick}>
            <Text
              style={{
                color: '#006c19eb',
                fontSize: 32,
                textAlign: 'center',
              }}
            >
              {showInput ? '-' : '+'}
            </Text>
          </Pressable>
        </View>
      </View>
      {showInput && (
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
          placeholder="Enter your value here..."
          value={inputValue}
          onChangeText={setInputValue}
        />
      )}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ color: 'green' }}>On budget</Text>
        <Text>EGP {data.expense} Left</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  textBody: {
    fontSize: 16,
    fontWeight: 'normal',
    flexWrap: 'wrap',
  },

  divider: {
    height: 1,
    backgroundColor: '#5d5b5beb',
  },

  cardContainer: {
    gap: 8,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
export default CardContainer;
