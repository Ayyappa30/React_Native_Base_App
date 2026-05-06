import {PermissionsAndroid, Platform} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import notifee, {EventType} from '@notifee/react-native';
import type {FirebaseMessagingTypes} from '@react-native-firebase/messaging';
import {
  displayForegroundNotification,
  ensureNotificationSetup,
  getRemoteMessageContent,
  hasHandledRemoteMessage,
  markRemoteMessageHandled,
  setBadgeCount,
  syncBadgeCountFromUnreadTotal,
} from './notifee';
import {normalizeNotificationUnreadSummary} from './unreadSummary';

type UnreadSummary = {
  totalUnread: number;
  newUnread: number;
  updateUnread: number;
  attemptUnread: number;
};

type NotificationStore = {
  getState: () => any;
  dispatch: (action: any) => void;
  subscribe: (listener: () => void) => () => void;
};

type MessagingBootstrapDeps = {
  store: NotificationStore;
  messagingInstance: any;
  requestPermission: (messagingInstance: any) => Promise<any>;
  registerDeviceForRemoteMessages: (messagingInstance: any) => Promise<void>;
  getFcmToken: (messagingInstance: any) => Promise<string>;
  onMessage: (
    messagingInstance: any,
    listener: (message: FirebaseMessagingTypes.RemoteMessage) => void,
  ) => () => void;
  onNotificationOpenedApp: (
    messagingInstance: any,
    listener: (message: FirebaseMessagingTypes.RemoteMessage) => void,
  ) => () => void;
  getInitialNotification: (
    messagingInstance: any,
  ) => Promise<FirebaseMessagingTypes.RemoteMessage | null>;
  onTokenRefresh: (
    messagingInstance: any,
    listener: (token: string) => void,
  ) => () => void;
  getNotificaitonCount: () => Promise<any>;
  postFcmToken: (payload: {
    deviceID: string;
    platform: 'android' | 'ios';
    fcmToken: string;
  }) => Promise<any>;
  setNotificationUnreadSummary: (payload: UnreadSummary) => any;
  encryptFcmToken: (token: string) => string;
  openNotificationScreenFromMessage: (
    message: any,
    options: {requiresUnlock: boolean},
  ) => void;
  persistNotificationUnlockRoute: (message: any) => Promise<void>;
  appStateSubscription?: {remove: () => void};
};

export const initializeNotificationService = async (
  deps: MessagingBootstrapDeps,
) => {
  const {
    store,
    messagingInstance,
    requestPermission,
    registerDeviceForRemoteMessages,
    getFcmToken,
    onMessage,
    onNotificationOpenedApp,
    getInitialNotification,
    onTokenRefresh,
    getNotificaitonCount,
    postFcmToken,
    setNotificationUnreadSummary,
    encryptFcmToken,
    openNotificationScreenFromMessage,
    persistNotificationUnlockRoute,
    appStateSubscription,
  } = deps;

  const syncBadgeCountFromRedux = async () => {
    try {
      const newUnread = Number(
        store.getState()?.user?.notificationUnreadSummary?.newUnread ?? 0,
      );
      await setBadgeCount(newUnread);
    } catch (error) {
      console.log('Notification badge sync error:', error);
    }
  };

  await syncBadgeCountFromRedux();
  const unsubscribeBadgeStore = store.subscribe(() => {
    syncBadgeCountFromRedux();
  });

  const syncNotificationUnreadSummary = async () => {
    try {
      const res = await getNotificaitonCount();
      const {totalUnread, newUnread, updateUnread, attemptUnread} =
        normalizeNotificationUnreadSummary(res?.status ? res?.res : {});

      store.dispatch(
        setNotificationUnreadSummary({
          totalUnread,
          newUnread,
          updateUnread,
          attemptUnread,
        }),
      );
    } catch (error) {
      console.log('Notification unread sync error:', error);
    }
  };

  const requestNotificationPermission = async () => {
    if (Platform.OS !== 'android') {
      const authStatus = await requestPermission(messagingInstance);
      console.log('FCM iOS permission status:', authStatus);
      await ensureNotificationSetup();
      return;
    }

    if (Platform.Version < 33) {
      console.log('FCM Android notification permission: not required');
      await ensureNotificationSetup();
      return;
    }

    const permission = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    console.log('FCM Android notification permission:', permission);
    await ensureNotificationSetup();
  };

  const initializeMessaging = async () => {
    try {
      await requestNotificationPermission();
      await registerDeviceForRemoteMessages(messagingInstance);
      const deviceInfo = await DeviceInfo.getUniqueId();
      const token = await getFcmToken(messagingInstance);
      const encryptedToken = encryptFcmToken(token);
      await postFcmToken({
        deviceID: deviceInfo,
        platform: Platform.OS === 'android' ? 'android' : 'ios',
        fcmToken: encryptedToken,
      });
      await syncNotificationUnreadSummary();
    } catch (error) {
      console.log('FCM initialization error:', error);
    }
  };

  await initializeMessaging();

  const unsubscribeOnMessage = onMessage(
    messagingInstance,
    async remoteMessage => {
      getRemoteMessageContent(remoteMessage);

      try {
        const alreadyHandled = await hasHandledRemoteMessage(remoteMessage);
        if (alreadyHandled) {
          await syncNotificationUnreadSummary();
          return;
        }

        await markRemoteMessageHandled(remoteMessage);
        await syncNotificationUnreadSummary();
        const newUnread = await syncBadgeCountFromUnreadTotal();
        await displayForegroundNotification(remoteMessage, newUnread, {
          originatedWhileAppActive: true,
        });
      } catch (error) {
        console.log('Notifee foreground notification error:', error);
      }
    },
  );

  const unsubscribeOpenedApp = onNotificationOpenedApp(
    messagingInstance,
    remoteMessage => {
      markRemoteMessageHandled(remoteMessage).catch(error => {
        console.log('Notification handled mark error:', error);
      });
      syncNotificationUnreadSummary().catch(error => {
        console.log('Notification unread sync error:', error);
      });
      openNotificationScreenFromMessage(remoteMessage, {
        requiresUnlock: true,
      });
    },
  );

  getInitialNotification(messagingInstance).then(async remoteMessage => {
    if (!remoteMessage) {
      return;
    }

    await persistNotificationUnlockRoute(remoteMessage);
    markRemoteMessageHandled(remoteMessage).catch(error => {
      console.log('Notification handled mark error:', error);
    });
    syncNotificationUnreadSummary().catch(error => {
      console.log('Notification unread sync error:', error);
    });
  });

  notifee.getInitialNotification().then(async initialNotification => {
    const pressedNotification = initialNotification?.notification;
    if (!pressedNotification) {
      return;
    }

    const notificationPayload = {
      data: pressedNotification.data ?? {},
      notification: {
        title:
          typeof pressedNotification.title === 'string'
            ? pressedNotification.title
            : null,
        body:
          typeof pressedNotification.body === 'string'
            ? pressedNotification.body
            : null,
      },
      messageId:
        typeof pressedNotification.id === 'string'
          ? pressedNotification.id
          : null,
    };

    await persistNotificationUnlockRoute(notificationPayload);
  });

  const unsubscribeNotifeeForeground = notifee.onForegroundEvent(event => {
    if (
      event.type !== EventType.PRESS &&
      event.type !== EventType.ACTION_PRESS
    ) {
      return;
    }

    const notificationPayload = {
      data: event.detail.notification?.data ?? {},
      notification: {
        title:
          typeof event.detail.notification?.title === 'string'
            ? event.detail.notification.title
            : null,
        body:
          typeof event.detail.notification?.body === 'string'
            ? event.detail.notification.body
            : null,
      },
      messageId:
        typeof event.detail.notification?.id === 'string'
          ? event.detail.notification.id
          : null,
    };

    openNotificationScreenFromMessage(notificationPayload, {
      requiresUnlock: true,
    });
  });

  const unsubscribeTokenRefresh = onTokenRefresh(messagingInstance, token => {
    DeviceInfo.getUniqueId()
      .then(deviceId =>
        postFcmToken({
          deviceID: deviceId,
          platform: Platform.OS === 'android' ? 'android' : 'ios',
          fcmToken: token,
        }),
      )
      .catch(error => {
        console.log('FCM token refresh register error:', error);
      });
  });

  return () => {
    unsubscribeBadgeStore();
    appStateSubscription?.remove?.();
    unsubscribeOnMessage();
    unsubscribeOpenedApp();
    unsubscribeNotifeeForeground();
    unsubscribeTokenRefresh();
  };
};
