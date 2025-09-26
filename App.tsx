/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  useColorScheme,
} from 'react-native';

import { setupPowerSync, powersync } from './src/powersync/system';
import { PowerSyncContext } from '@powersync/react';
import ProductsScreen from './src/screens/ProductsScreen';  

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    setupPowerSync().catch(error => {
      console.error('Failed to setup PowerSync', error);
    });
  }, []);

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#333' : '#FFF',
    flex: 1,
  };

  return (
    <PowerSyncContext.Provider value={powersync}>
      <SafeAreaView style={backgroundStyle}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={backgroundStyle.backgroundColor}
        />
        <ProductsScreen />
      </SafeAreaView>
    </PowerSyncContext.Provider>
  );
}

export default App;
