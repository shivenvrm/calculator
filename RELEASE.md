# Calculator App - Release Documentation

## Version 1.0.0
**Release Date:** January 25, 2026

---

## Overview
A feature-rich React Native calculator application with three distinct modes: Basic Calculator, Scientific Calculator, and Unit Converter. The app provides an intuitive interface for performing mathematical calculations and unit conversions across iOS and Android platforms.

---

## Features

### 1. Basic Calculator Mode
- Standard arithmetic operations: Addition (+), Subtraction (−), Multiplication (×), Division (÷)
- Clear (C) and Backspace (⌫) functions
- Decimal point support
- Real-time expression display
- Equals (=) button for calculation results

### 2. Scientific Calculator Mode
- All basic calculator functions
- Advanced mathematical functions:
  - Square root (√)
  - Square (x²)
  - Trigonometric functions: sin, cos, tan (in degrees)
  - Logarithmic functions: log (base 10), ln (natural logarithm)
  - Mathematical constant: π (pi)
  - Percentage (%)
  - Reciprocal (1/x)
  - Absolute value (|x|)
- Full number pad (0-9) and decimal support

### 3. Unit Converter Mode
- **Temperature Conversion:** Celsius ↔ Fahrenheit
- **Length Conversion:** Meters ↔ Feet, Kilometers ↔ Miles
- **Weight Conversion:** Kilograms ↔ Pounds
- Quick conversion button (→) for instant results
- Full calculator keypad for input values

### 4. Settings Mode
- Mode selection interface with descriptions
- Easy switching between calculator modes
- Accessible via settings button (⚙️) in the top-left corner

---

## User Interface

### Layout Components
- **Header Display Area:** Shows current mode selector and calculation expression
- **Main Display:** Shows the current input value and calculation results
- **Expression Display:** Shows the complete calculation history (e.g., "5 + 3 +")
- **Button Grid:** 4-column layout with responsive button sizing
- **Settings Button:** Top-left accessibility to mode selection

### Visual Design
- Dark theme with black background (#000)
- Orange function buttons (#ff9500)
- Purple scientific function buttons (#9c27b0)
- Green equals button (#4CAF50)
- Large, accessible buttons (60px height)
- 18px font size for number labels

---

## Technical Details

### Technology Stack
- **Framework:** React Native
- **Language:** TypeScript
- **State Management:** React Hooks (useState)
- **Styling:** React Native StyleSheet
- **Safe Area:** react-native-safe-area-context
- **Build System:** Expo/Metro

### Key Functions

#### Math Operations
- `evaluateExpression()`: Safely evaluates mathematical expressions with floating-point precision handling
- `handleScientificFunction()`: Processes advanced mathematical operations
- `handleConversion()`: Converts between different unit systems
- `handleEquals()`: Computes results and manages expression state

#### State Management
- `display`: Current display value
- `expression`: Full calculation expression
- `waitingForNewValue`: Flag for input state
- `mode`: Current calculator mode (basic, scientific, conversion, settings)
- `conversionType`: Selected conversion category
- `conversionFrom`: Source unit for conversion

### Bug Fixes & Improvements
- **Floating Point Precision:** Results rounded to 10 decimal places (e.g., 3×0.3 = 0.9)
- **Continuous Calculation:** Chain operations work correctly (e.g., 5+6+2 = 13)
- **Post-Equals Operations:** Operations after equals properly use the previous result
- **Button Layout:** All buttons visible and properly positioned at bottom of screen

---

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- React Native development environment

### Installation Steps
```bash
cd /Users/shambhulalverma/Projects/calculator
npm install
```

### Running the App
```bash
# For iOS
npx react-native run-ios

# For Android
npx react-native run-android

# Using Expo (if available)
expo start
```

---

## Usage Examples

### Basic Calculation
1. Press numbers: 5, 6
2. Press operator: +
3. Press numbers: 3
4. Press equals: = 
5. Result: 59

### Scientific Calculation
1. Enter number: 16
2. Press √ button
3. Result: 4

### Unit Conversion
1. Select conversion type: °C/°F
2. Enter value: 0
3. Press → button
4. Result: 32 (0°C = 32°F)

---

## Known Limitations
- Trigonometric functions work with degree inputs (not radians)
- Maximum decimal precision: 10 decimal places
- Expression history limited to display line

---

## Future Enhancements
- History log of previous calculations
- Custom themes and color schemes
- Keyboard input support
- Export calculation results
- Advanced algebra and calculus functions
- Dark/Light mode toggle

---

## Support & Maintenance

### File Structure
```
calculator/
├── App.tsx              # Main application component
├── App.test.tsx         # Test file
├── app.json             # App configuration
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript configuration
├── ios/                 # iOS native code
├── android/             # Android native code
└── RELEASE.md          # This file
```

### Code Quality
- TypeScript for type safety
- React best practices implemented
- Optimized rendering with proper state management
- Safe mathematical operations with error handling

---

## Contact & Feedback
For issues or feature requests, please refer to the project repository or contact the development team.

---

**End of Release Documentation**
