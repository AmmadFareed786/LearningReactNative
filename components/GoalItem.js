import { Text, StyleSheet, Pressable } from 'react-native';

function GoalItem({ text, id, onDelete }) {
  return (
    <Pressable
      android_ripple={{ color: 'black' }} 
      onPress={() => onDelete(id)}
      style={({ pressed }) => pressed && styles.pressedItem} // FOR iOS DEVICES
    >
      <Text style={styles.goalItem}>{text}</Text>
    </Pressable>
  );
}


export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    marginTop: 15,
    fontSize: 20,
    padding: 10,
    marginLeft: 20,
    borderWidth: 1,
    width: '80%',
    borderColor: '#cccccc',
    borderRadius: 10,
    backgroundColor: 'green',
    color: 'white',
  },
  pressedItem:{
    opacity: 0.5,
  }
});
