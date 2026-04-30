// core
import { CommonActions, createNavigationContainerRef, NavigationContainerRef } from '@react-navigation/native';

type Params = {[key: string]: any};

const navigationRef =
  createNavigationContainerRef<NavigationContainerRef<any>>();

function navigate(name: string, params?: Params) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name as any, params as any);
  }
}

function navigateAndReset(name: string, params?: Params) {
  if (navigationRef.isReady()) {
    navigationRef.resetRoot({
      index: 0,
      routes: [{name, params}],
    });
  }
}

function goBack() {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(CommonActions.goBack());
  }
}

export default {
  navigationRef,
  navigate,
  navigateAndReset,
  goBack,
};
