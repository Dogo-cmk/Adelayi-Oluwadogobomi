import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDot = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const renderButton = (label: string, onPress: () => void, style?: any) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>{display}</Text>
      </View>
      <View style={styles.buttonRow}>
        {renderButton('7', () => inputDigit('7'))}
        {renderButton('8', () => inputDigit('8'))}
        {renderButton('9', () => inputDigit('9'))}
        {renderButton('/', () => performOperation('/'), styles.operationButton)}
      </View>
      <View style={styles.buttonRow}>
        {renderButton('4', () => inputDigit('4'))}
        {renderButton('5', () => inputDigit('5'))}
        {renderButton('6', () => inputDigit('6'))}
        {renderButton('*', () => performOperation('*'), styles.operationButton)}
      </View>
      <View style={styles.buttonRow}>
        {renderButton('1', () => inputDigit('1'))}
        {renderButton('2', () => inputDigit('2'))}
        {renderButton('3', () => inputDigit('3'))}
        {renderButton('-', () => performOperation('-'), styles.operationButton)}
      </View>
      <View style={styles.buttonRow}>
        {renderButton('0', () => inputDigit('0'), styles.zeroButton)}
        {renderButton('.', () => inputDot())}
        {renderButton('C', clear, styles.clearButton)}
        {renderButton('+', () => performOperation('+'), styles.operationButton)}
      </View>
      <View style={styles.buttonRow}>
        {renderButton('=', performCalculation, styles.equalsButton)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    padding: 20,
  },
  display: {
    backgroundColor: '#1c1c1c',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: '#333',
  },
  displayText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#e0e0e0',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 20,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  zeroButton: {
    flex: 2,
  },
  operationButton: {
    backgroundColor: '#ff9500',
  },
  clearButton: {
    backgroundColor: '#ff3b30',
  },
  equalsButton: {
    backgroundColor: '#34c759',
    flex: 4,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
});
