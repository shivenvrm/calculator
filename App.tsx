/**
 * Calculator App
 * A simple calculator with scientific and conversion features
 *
 * @format
 */

import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [mode, setMode] = useState<
    'settings' | 'basic' | 'scientific' | 'conversion'
  >('basic');
  const [conversionType, setConversionType] = useState<
    'temperature' | 'length' | 'weight'
  >('temperature');
  const [conversionFrom, _setConversionFrom] = useState('celsius');

  const handleNumberPress = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op: string) => {
    // If expression contains "=", start fresh with current display value
    if (expression.includes('=')) {
      const newExpression = display + ' ' + op + ' ';
      setExpression(newExpression);
    } else {
      const newExpression = expression + display + ' ' + op + ' ';
      setExpression(newExpression);
    }
    setDisplay('0');
    setWaitingForNewValue(true);
  };

  const evaluateExpression = (expr: string): number => {
    try {
      let evalExpr = expr.replace(/×/g, '*').replace(/÷/g, '/');
      evalExpr = evalExpr.trim().replace(/[+\-*/]+$/, '');
      // eslint-disable-next-line no-eval
      const result = eval(evalExpr);
      // Round to 10 decimal places to avoid floating point errors
      return Math.round(result * 10000000000) / 10000000000;
    } catch {
      return 0;
    }
  };

  const handleScientificFunction = (func: string) => {
    const value = parseFloat(display);
    let result = 0;

    switch (func) {
      case 'sqrt':
        result = Math.sqrt(value);
        break;
      case 'square':
        result = value * value;
        break;
      case 'sin':
        result = Math.sin((value * Math.PI) / 180);
        break;
      case 'cos':
        result = Math.cos((value * Math.PI) / 180);
        break;
      case 'tan':
        result = Math.tan((value * Math.PI) / 180);
        break;
      case 'log':
        result = Math.log10(value);
        break;
      case 'ln':
        result = Math.log(value);
        break;
      case 'pi':
        result = Math.PI;
        break;
      case 'percent':
        result = value / 100;
        break;
      case 'reciprocal':
        result = 1 / value;
        break;
      case 'abs':
        result = Math.abs(value);
        break;
    }

    setDisplay(String(result));
    setWaitingForNewValue(true);
  };

  const handleConversion = () => {
    const value = parseFloat(display);
    let result = 0;

    if (conversionType === 'temperature') {
      if (conversionFrom === 'celsius') {
        result = (value * 9) / 5 + 32;
      } else if (conversionFrom === 'fahrenheit') {
        result = ((value - 32) * 5) / 9;
      }
    } else if (conversionType === 'length') {
      if (conversionFrom === 'meters') {
        result = value * 3.28084;
      } else if (conversionFrom === 'feet') {
        result = value / 3.28084;
      } else if (conversionFrom === 'km') {
        result = value * 0.621371;
      } else if (conversionFrom === 'miles') {
        result = value / 0.621371;
      }
    } else if (conversionType === 'weight') {
      if (conversionFrom === 'kg') {
        result = value * 2.20462;
      } else if (conversionFrom === 'lbs') {
        result = value / 2.20462;
      }
    }

    setDisplay(String(result.toFixed(4)));
    setWaitingForNewValue(true);
  };

  const handleEquals = () => {
    if (expression) {
      const fullExpr = expression + display;
      const result = evaluateExpression(fullExpr);
      setExpression(fullExpr + ' =');
      setDisplay(String(result));
      setWaitingForNewValue(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setExpression('');
    setWaitingForNewValue(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: safeAreaInsets.top }]}>
      {mode === 'settings' ? (
        <View style={styles.settingsContainer}>
          <Text style={styles.settingsTitle}>Calculator Modes</Text>

          <TouchableOpacity
            style={styles.modeCard}
            onPress={() => setMode('basic')}
          >
            <Text style={styles.modeCardTitle}>Basic Calculator</Text>
            <Text style={styles.modeCardDescription}>
              Simple arithmetic operations (+, −, ×, ÷)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modeCard}
            onPress={() => setMode('scientific')}
          >
            <Text style={styles.modeCardTitle}>Scientific Calculator</Text>
            <Text style={styles.modeCardDescription}>
              Advanced math functions (sin, cos, tan, log, √, etc.)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modeCard}
            onPress={() => setMode('conversion')}
          >
            <Text style={styles.modeCardTitle}>Unit Converter</Text>
            <Text style={styles.modeCardDescription}>
              Convert temperature, length, and weight
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.calculatorContainer}>
          <View
            style={[
              styles.displayContainer,
              mode !== 'conversion' && styles.displayContainerCompact,
            ]}
          >
            <View style={styles.topRow}>
              <Text style={styles.headerText}>Calculator</Text>
              <TouchableOpacity
                style={[styles.modeButton, styles.settingsButton]}
                onPress={() => setMode('settings')}
              >
                <Text style={styles.modeButtonText}>⚙️</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.expressionText}>{expression}</Text>
            <Text style={styles.displayText}>{display}</Text>
          </View>

          <ScrollView
            style={styles.buttonsContainer}
            scrollEnabled={false}
            contentContainerStyle={styles.buttonsContent}
          >
            {mode === 'basic' && (
              <>
                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={handleClear}
                  >
                    <Text style={styles.buttonText}>C</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={handleBackspace}
                  >
                    <Text style={styles.buttonText}>⌫</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('÷')}
                  >
                    <Text style={styles.buttonText}>÷</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('×')}
                  >
                    <Text style={styles.buttonText}>×</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('7')}
                  >
                    <Text style={styles.buttonText}>7</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('8')}
                  >
                    <Text style={styles.buttonText}>8</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('9')}
                  >
                    <Text style={styles.buttonText}>9</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('-')}
                  >
                    <Text style={styles.buttonText}>−</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('4')}
                  >
                    <Text style={styles.buttonText}>4</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('5')}
                  >
                    <Text style={styles.buttonText}>5</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('6')}
                  >
                    <Text style={styles.buttonText}>6</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('+')}
                  >
                    <Text style={styles.buttonText}>+</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('1')}
                  >
                    <Text style={styles.buttonText}>1</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('2')}
                  >
                    <Text style={styles.buttonText}>2</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('3')}
                  >
                    <Text style={styles.buttonText}>3</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.equalsButton]}
                    onPress={handleEquals}
                  >
                    <Text style={styles.buttonText}>=</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.zeroButton]}
                    onPress={() => handleNumberPress('0')}
                  >
                    <Text style={styles.buttonText}>0</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleDecimal}
                  >
                    <Text style={styles.buttonText}>.</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {mode === 'scientific' && (
              <>
                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={handleClear}
                  >
                    <Text style={styles.buttonText}>C</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={handleBackspace}
                  >
                    <Text style={styles.buttonText}>⌫</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('sqrt')}
                  >
                    <Text style={styles.buttonText}>√</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('square')}
                  >
                    <Text style={styles.buttonText}>x²</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('sin')}
                  >
                    <Text style={styles.buttonText}>sin</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('cos')}
                  >
                    <Text style={styles.buttonText}>cos</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('tan')}
                  >
                    <Text style={styles.buttonText}>tan</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('log')}
                  >
                    <Text style={styles.buttonText}>log</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('ln')}
                  >
                    <Text style={styles.buttonText}>ln</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('pi')}
                  >
                    <Text style={styles.buttonText}>π</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('percent')}
                  >
                    <Text style={styles.buttonText}>%</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('reciprocal')}
                  >
                    <Text style={styles.buttonText}>1/x</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('abs')}
                  >
                    <Text style={styles.buttonText}>|x|</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('7')}
                  >
                    <Text style={styles.buttonText}>7</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('8')}
                  >
                    <Text style={styles.buttonText}>8</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('9')}
                  >
                    <Text style={styles.buttonText}>9</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('÷')}
                  >
                    <Text style={styles.buttonText}>÷</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('4')}
                  >
                    <Text style={styles.buttonText}>4</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('5')}
                  >
                    <Text style={styles.buttonText}>5</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('6')}
                  >
                    <Text style={styles.buttonText}>6</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('×')}
                  >
                    <Text style={styles.buttonText}>×</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('1')}
                  >
                    <Text style={styles.buttonText}>1</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('2')}
                  >
                    <Text style={styles.buttonText}>2</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('3')}
                  >
                    <Text style={styles.buttonText}>3</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('-')}
                  >
                    <Text style={styles.buttonText}>−</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.zeroButton]}
                    onPress={() => handleNumberPress('0')}
                  >
                    <Text style={styles.buttonText}>0</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleDecimal}
                  >
                    <Text style={styles.buttonText}>.</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.equalsButton]}
                    onPress={handleEquals}
                  >
                    <Text style={styles.buttonText}>=</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {mode === 'conversion' && (
              <>
                <View style={styles.row}>
                  <TouchableOpacity
                    style={[
                      styles.button,
                      conversionType === 'temperature' &&
                        styles.activeConvButton,
                    ]}
                    onPress={() => setConversionType('temperature')}
                  >
                    <Text style={styles.buttonTextSmall}>°C/°F</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.button,
                      conversionType === 'length' && styles.activeConvButton,
                    ]}
                    onPress={() => setConversionType('length')}
                  >
                    <Text style={styles.buttonTextSmall}>m/ft</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.button,
                      conversionType === 'weight' && styles.activeConvButton,
                    ]}
                    onPress={() => setConversionType('weight')}
                  >
                    <Text style={styles.buttonTextSmall}>kg/lb</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.equalsButton]}
                    onPress={handleConversion}
                  >
                    <Text style={styles.buttonText}>→</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={handleClear}
                  >
                    <Text style={styles.buttonText}>C</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={handleBackspace}
                  >
                    <Text style={styles.buttonText}>⌫</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('sqrt')}
                  >
                    <Text style={styles.buttonText}>√</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.sciButton]}
                    onPress={() => handleScientificFunction('square')}
                  >
                    <Text style={styles.buttonText}>x²</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('7')}
                  >
                    <Text style={styles.buttonText}>7</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('8')}
                  >
                    <Text style={styles.buttonText}>8</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('9')}
                  >
                    <Text style={styles.buttonText}>9</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('÷')}
                  >
                    <Text style={styles.buttonText}>÷</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('4')}
                  >
                    <Text style={styles.buttonText}>4</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('5')}
                  >
                    <Text style={styles.buttonText}>5</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('6')}
                  >
                    <Text style={styles.buttonText}>6</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('×')}
                  >
                    <Text style={styles.buttonText}>×</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('1')}
                  >
                    <Text style={styles.buttonText}>1</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('2')}
                  >
                    <Text style={styles.buttonText}>2</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleNumberPress('3')}
                  >
                    <Text style={styles.buttonText}>3</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('-')}
                  >
                    <Text style={styles.buttonText}>−</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[styles.button, styles.zeroButton]}
                    onPress={() => handleNumberPress('0')}
                  >
                    <Text style={styles.buttonText}>0</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleDecimal}
                  >
                    <Text style={styles.buttonText}>.</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.functionButton]}
                    onPress={() => handleOperation('+')}
                  >
                    <Text style={styles.buttonText}>+</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  calculatorContainer: {
    flex: 1,
    flexDirection: 'column',
  },
  settingsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  settingsTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 40,
  },
  modeCard: {
    width: '100%',
    backgroundColor: '#333',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#ff9500',
  },
  modeCardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  modeCardDescription: {
    fontSize: 14,
    color: '#aaa',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 10,
  },
  modeSelector: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingVertical: 10,
    marginBottom: 10,
  },
  modeButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#333',
  },
  settingsButton: {
    backgroundColor: '#555',
  },
  activeModeButton: {
    backgroundColor: '#ff9500',
  },
  modeButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  headerText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  displayContainer: {
    paddingRight: 20,
    paddingLeft: 20,
    paddingBottom: 15,
    flex: 0,
  },
  displayContainerCompact: {},
  expressionText: {
    fontSize: 18,
    fontWeight: '400',
    color: '#888',
    marginBottom: 5,
    minHeight: 24,
  },
  displayText: {
    fontSize: 48,
    fontWeight: '300',
    color: '#fff',
    marginBottom: 5,
  },
  buttonsContainer: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 5,
    flex: 1,
  },
  buttonsContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  button: {
    flex: 1,
    height: 60,
    marginHorizontal: 5,
    borderRadius: 10,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  functionButton: {
    backgroundColor: '#ff9500',
  },
  sciButton: {
    backgroundColor: '#9c27b0',
  },
  equalsButton: {
    backgroundColor: '#4CAF50',
  },
  zeroButton: {
    flex: 2,
  },
  buttonText: {
    fontSize: 40,
    fontWeight: '600',
    color: '#fff',
  },
  buttonTextSmall: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
  },
  activeConvButton: {
    backgroundColor: '#9c27b0',
  },
});

export default App;
