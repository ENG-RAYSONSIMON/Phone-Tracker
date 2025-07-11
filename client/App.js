import React from 'react';
import StackNavigator from './src/layout/StackNavigator';
import { DeviceProvider } from './src/context/DeviceContext';
import { PhotoProvider } from './src/context/PhotoContext';
const App = () => {
  return (
    <DeviceProvider>
      <PhotoProvider>
        <StackNavigator />
      </PhotoProvider>
    </DeviceProvider>
  );
};

export default App;
