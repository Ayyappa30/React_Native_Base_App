import AsyncStorage from '@react-native-async-storage/async-storage';

export type PendingNotificationRoute = {
  openedNotificationId: number | null;
  openedNotificationType: string | null;
  requiresUnlock?: boolean;
};

const PENDING_NOTIFICATION_ROUTE_KEY = '__PENDING_NOTIFICATION_ROUTE__';

const getGlobalState = () =>
  globalThis as typeof globalThis & {
    __PENDING_NOTIFICATION_ROUTE__?: PendingNotificationRoute | null;
  };

export const setPendingNotificationRoute = (
  route: PendingNotificationRoute,
) => {
  getGlobalState()[PENDING_NOTIFICATION_ROUTE_KEY] = route;
};

export const persistPendingNotificationRoute = async (
  route: PendingNotificationRoute | null,
) => {
  if (!route) {
    clearPendingNotificationRoute();
    await AsyncStorage.removeItem(PENDING_NOTIFICATION_ROUTE_KEY);
    return;
  }

  setPendingNotificationRoute(route);
  await AsyncStorage.setItem(
    PENDING_NOTIFICATION_ROUTE_KEY,
    JSON.stringify(route),
  );
};

export const getPendingNotificationRoute = () =>
  getGlobalState()[PENDING_NOTIFICATION_ROUTE_KEY] ?? null;

export const getPendingNotificationRouteAsync = async () => {
  const inMemoryRoute = getPendingNotificationRoute();
  if (inMemoryRoute) {
    return inMemoryRoute;
  }

  const storedRoute = await AsyncStorage.getItem(
    PENDING_NOTIFICATION_ROUTE_KEY,
  );
  if (!storedRoute) {
    return null;
  }

  try {
    const parsedRoute = JSON.parse(storedRoute) as PendingNotificationRoute;
    setPendingNotificationRoute(parsedRoute);
    return parsedRoute;
  } catch (error) {
    await AsyncStorage.removeItem(PENDING_NOTIFICATION_ROUTE_KEY);
    return null;
  }
};

export const clearPendingNotificationRoute = () => {
  getGlobalState()[PENDING_NOTIFICATION_ROUTE_KEY] = null;
};

export const clearPendingNotificationRouteAsync = async () => {
  clearPendingNotificationRoute();
  await AsyncStorage.removeItem(PENDING_NOTIFICATION_ROUTE_KEY);
};

export const consumePendingNotificationRoute = () => {
  const route = getPendingNotificationRoute();
  clearPendingNotificationRoute();
  return route;
};

export const consumePendingNotificationRouteAsync = async () => {
  const route = await getPendingNotificationRouteAsync();
  await clearPendingNotificationRouteAsync();
  return route;
};
