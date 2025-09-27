// App.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  SafeAreaView,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import RadioButton from './components/RadioButton';

export default function App() {
  // State for form fields
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [likesCoffee, setLikesCoffee] = useState(true); // Default to Yes
  
  // State for validation errors
  const [errors, setErrors] = useState({
    name: '',
    age: '',
  });

  // Simple validation function
  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: '', age: '' };
    
    if (!name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }
    
    if (!age.trim()) {
      newErrors.age = 'Age is required';
      isValid = false;
    } else if (isNaN(age) || parseInt(age) <= 0) {
      newErrors.age = 'Age must be a positive number';
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = () => {
    if (validateForm()) {
      Alert.alert(
        'Summary',
        `My name is ${name}, I am ${age} years old. I ${likesCoffee ? 'like' : 'do not like'} coffee.`,
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingContainer}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Name:</Text>
              <TextInput
                style={[styles.input, errors.name ? styles.inputError : null]}
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) setErrors({...errors, name: ''});
                }}
                placeholder="Enter your name"
              />
              {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Age:</Text>
              <TextInput
                style={[styles.input, errors.age ? styles.inputError : null]}
                value={age}
                onChangeText={(text) => {
                  setAge(text);
                  if (errors.age) setErrors({...errors, age: ''});
                }}
                placeholder="Enter your age"
                keyboardType="numeric"
              />
              {errors.age ? <Text style={styles.errorText}>{errors.age}</Text> : null}
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Like Coffee?</Text>
              <View style={styles.radioGroup}>
                <RadioButton
                  label="Yes"
                  selected={likesCoffee === true}
                  onPress={() => setLikesCoffee(true)}
                />
                <RadioButton
                  label="No"
                  selected={likesCoffee === false}
                  onPress={() => setLikesCoffee(false)}
                />
              </View>
            </View>
            
            <View style={styles.buttonContainer}>
              <Button 
                title="Submit" 
                onPress={handleSubmit} 
                color="#2196F3"
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardAvoidingContainer: {
    flex: 1,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 5,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginTop: 5,
  },
  radioGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonContainer: {
    marginTop: 10,
  }
});
