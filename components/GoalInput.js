import { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Modal } from 'react-native';

function GoalInput({ onAddGoal }) {
  const [enteredText, setEnteredText] = useState('');

  function inputHandler(text) {
    setEnteredText(text);
  }

function addGoalHandler() {
  onAddGoal(enteredText);
  setEnteredText('');
}

  return (
    <Modal>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter Your Goals Here"
          onChangeText={inputHandler}
          value={enteredText}
        />
        <Button title="Add Goal" onPress={addGoalHandler} />
      </View>
    </Modal>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 10,
    marginTop: 50,
  },
  textInput: {
    borderWidth: 1,
    width: '70%',
    borderColor: '#cccccc',
    marginRight: 10,
    paddingLeft: 10,
    borderRadius: 10,
  },
});
