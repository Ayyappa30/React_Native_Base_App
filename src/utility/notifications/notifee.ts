import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee, {
  AndroidImportance,
  AndroidVisibility,
} from '@notifee/react-native';
import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import DeviceInfo from 'react-native-device-info';
// import {getNotificaitonCount} from '../../remote/userRemote';
import { normalizeNotificationUnreadSummary } from './unreadSummary';

export const DEFAULT_CHANNEL_ID = 'default_public_v1';
export const SUMMARY_NOTIFICATION_ID = 'unread-summary';
const HANDLED_NOTIFICATION_IDS_KEY = '@handled_notification_ids';
const MAX_HANDLED_NOTIFICATION_IDS = 100;

const isNotifeeAvailable =
  !!notifee &&
  typeof notifee.setBadgeCount === 'function' &&
  typeof notifee.getBadgeCount === 'function';

export const getRemoteMessageContent = (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => {
  const title =
    remoteMessage.notification?.title ||
    remoteMessage.data?.title ||
    remoteMessage.data?.notificationTitle ||
    'New notification';
  const body =
    remoteMessage.notification?.body ||
    remoteMessage.data?.titleBody ||
    remoteMessage.data?.message ||
    remoteMessage.data?.body ||
    remoteMessage.data?.notificationBody ||
    '';

  return { title, body };
};

export const getRemoteMessageTrackingId = (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => {
  const rawId =
    remoteMessage?.data?.notificationId ??
    remoteMessage?.data?.id ??
    remoteMessage?.messageId;

  if (rawId !== undefined && rawId !== null && String(rawId).trim()) {
    return String(rawId);
  }

  const { title, body } = getRemoteMessageContent(remoteMessage);
  if (!title && !body) {
    return null;
  }

  return `${title}::${body}`;
};

const getHandledNotificationIds = async () => {
  try {
    const storedValue = await AsyncStorage.getItem(
      HANDLED_NOTIFICATION_IDS_KEY,
    );
    const parsedValue = JSON.parse(storedValue ?? '[]');
    return Array.isArray(parsedValue)
      ? parsedValue.map(item => String(item))
      : [];
  } catch (error) {
    return [];
  }
};

export const hasHandledRemoteMessage = async (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => {
  const trackingId = getRemoteMessageTrackingId(remoteMessage);
  if (!trackingId) {
    return false;
  }

  const handledIds = await getHandledNotificationIds();
  return handledIds.includes(trackingId);
};

export const markRemoteMessageHandled = async (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => {
  const trackingId = getRemoteMessageTrackingId(remoteMessage);
  if (!trackingId) {
    return;
  }

  const handledIds = await getHandledNotificationIds();
  const nextHandledIds = [
    trackingId,
    ...handledIds.filter(item => item !== trackingId),
  ].slice(0, MAX_HANDLED_NOTIFICATION_IDS);

  await AsyncStorage.setItem(
    HANDLED_NOTIFICATION_IDS_KEY,
    JSON.stringify(nextHandledIds),
  );
};

export const ensureNotificationSetup = async () => {
  if (!isNotifeeAvailable) {
    return;
  }

  if (Platform.OS === 'ios') {
    await notifee.requestPermission();
    return;
  }

  await notifee.createChannel({
    id: DEFAULT_CHANNEL_ID,
    name: 'Default',
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
    badge: true,
  });
};

export const setBadgeCount = async (count: number) => {
  if (!isNotifeeAvailable) {
    return 0;
  }

  const nextCount = Math.max(0, Number(count) || 0);
  console.log('setBadgeCount requested:', count, 'applied:', nextCount);
  await notifee.setBadgeCount(nextCount);
  return nextCount;
};

export const formatBadgeCount = (count: number) => {
  const normalizedCount = Math.max(0, Number(count) || 0);
  return normalizedCount > 99 ? '99+' : String(normalizedCount);
};

export const syncBadgeCountFromUnreadTotal = async () => {
  try {
    // const res = await getNotificaitonCount();
    // console.log('getNotificaitonCount', res);
    // const {newUnread} = normalizeNotificationUnreadSummary(
    //   res?.status ? res?.res : {},
    // );
    // console.log('syncBadgeCountFromUnreadTotal newUnread:', newUnread);
    // return await setBadgeCount(newUnread);
  } catch (error) {
    return 0;
  }
};

export const displayForegroundNotification = async (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
  badgeCount?: number,
  options?: {
    originatedWhileAppActive?: boolean;
  },
) => {
  const { title, body } = getRemoteMessageContent(remoteMessage);

  if (!title && !body) {
    return;
  }

  if (!isNotifeeAvailable) {
    return;
  }

  await ensureNotificationSetup();
  const normalizedBadgeCount =
    badgeCount === undefined ? undefined : Math.max(0, Number(badgeCount) || 0);

  if (Platform.OS === 'android') {
    await notifee.cancelDisplayedNotifications();
  }

  await notifee.displayNotification({
    id: SUMMARY_NOTIFICATION_ID,
    title,
    body,
    data: {
      ...(remoteMessage.data ?? {}),
      originatedWhileAppActive: String(
        options?.originatedWhileAppActive === true,
      ),
      notificationId:
        remoteMessage?.data?.notificationId ??
        remoteMessage?.data?.id ??
        remoteMessage?.messageId ??
        '',
      notificationType:
        remoteMessage?.data?.notificationType ??
        remoteMessage?.data?.type ??
        remoteMessage?.data?.referenceType ??
        '',
      notificationTitle: title,
      notificationBody: body,
    },
    android: {
      channelId: DEFAULT_CHANNEL_ID,
      smallIcon: 'ic_launcher',
      badgeCount: normalizedBadgeCount,
      onlyAlertOnce: true,
      visibility: AndroidVisibility.PUBLIC,
      lightUpScreen: true,
      pressAction: {
        id: 'default',
      },
    },
    ios: {
      badgeCount: normalizedBadgeCount,
      sound: 'default',
    },
  });
};

export const handleBackgroundRemoteMessage = async (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => {
  if (await hasHandledRemoteMessage(remoteMessage)) {
    return;
  }

  await markRemoteMessageHandled(remoteMessage);
  await ensureNotificationSetup();
  const newUnread = await syncBadgeCountFromUnreadTotal();
  await displayForegroundNotification(remoteMessage, newUnread, {
    originatedWhileAppActive: false,
  });
};
