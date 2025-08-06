import { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Modal, Image } from 'react-native';

function GoalInput({ onAddGoal, visible, onCancel }) {
  const [enteredText, setEnteredText] = useState('');

  function inputHandler(text) {
    setEnteredText(text);
  }

  function addGoalHandler() {
    onAddGoal(enteredText);
    setEnteredText('');
  }

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.inputContainer}>
        <Image style={styles.Image} source={require('./../assets/images/goal.png')}/>
        <TextInput
          style={styles.textInput}
          placeholder="Enter Your Goals Here"
          onChangeText={inputHandler}
          value={enteredText}
        />
        <View style={styles.buttonContainer}>
          <Button title="Add Goal" onPress={addGoalHandler} />
          <Button title="Cancel" color="red" onPress={onCancel} />
        </View>
      </View>
    </Modal>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#311b6b', 
  },
  textInput: {
    borderWidth: 1,
    width: '80%',
    borderColor: '#cccccc',
    marginBottom: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: 'white', 
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',

  },
  Image: {
    width: '100',       
    height: '100',      
    marginBottom: 20,
  },
});
