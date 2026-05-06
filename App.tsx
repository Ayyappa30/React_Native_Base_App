import React, {useEffect} from 'react';
import {ActivityIndicator, StatusBar, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import { StripeProvider } from '@stripe/stripe-react-native';

import {RouteStack} from './src/routes';
import {useAppDispatch, useAppSelector} from './src/redux/hooks';
import {bootstrapAuth} from './src/redux/slices/commonSlice';
import {persistor, store} from './src/redux/store';
import InternetChecker from './src/components/noInternet';

const RootNavigator = () => {
  const dispatch = useAppDispatch();
  const {initialRouteName, isHydrated} = useAppSelector(state => state.common);

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);


  return(

    <SafeAreaView style={{flex:1}}>

      <RouteStack initialRouteName={initialRouteName} />
    </SafeAreaView>
  )
};

function App() {
  return (
    <StripeProvider publishableKey="pk_test_51TRnukCQNQHBZsbyML7TLvkbYVCd4jDm3n4TOomxwWzMjRl4d5ENXoc3uXL4FWGmsmHbqGzo5vMFqIInJ1LFjQNp00jNS1ZLVc">
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <SafeAreaProvider>
          <NavigationContainer>
            <StatusBar barStyle="dark-content" />
            <InternetChecker />
            <RootNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
    </StripeProvider>
  );
}

export default App;
