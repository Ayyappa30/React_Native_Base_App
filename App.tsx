import React, {useEffect} from 'react';
import {ActivityIndicator, StatusBar, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {RouteStack} from './src/routes';
import {useAppDispatch, useAppSelector} from './src/redux/hooks';
import {bootstrapAuth} from './src/redux/slices/commonSlice';
import {persistor, store} from './src/redux/store';

const RootNavigator = () => {
  const dispatch = useAppDispatch();
  const {initialRouteName, isHydrated} = useAppSelector(state => state.common);

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);

  if (!isHydrated) {
    return (
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <RouteStack initialRouteName={initialRouteName} />;
};

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <SafeAreaProvider>
          <NavigationContainer>
            <StatusBar barStyle="dark-content" />
            <RootNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
