export type NotificationUnreadSummary = {
  totalUnread: number;
  newUnread: number;
  updateUnread: number;
  attemptUnread: number;
};

const toSafeNumber = (value: any): number => {
  const parsedValue = Number(value ?? 0);
  return Number.isFinite(parsedValue) ? parsedValue : 0;
};

const getUnreadCountValue = (
  summary: any,
  keys: string[],
  typeKey?: string,
): number => {
  for (const key of keys) {
    const value = summary?.[key];
    if (value !== undefined && value !== null) {
      return toSafeNumber(value);
    }
  }

  const typeCounts = summary?.countsByType ?? summary?.countByType;
  if (typeKey && typeCounts) {
    if (Array.isArray(typeCounts)) {
      const matchedType = typeCounts.find(
        (item: any) => item?.type === typeKey || item?.name === typeKey,
      );
      if (matchedType) {
        return toSafeNumber(
          matchedType?.unreadCount ??
            matchedType?.count ??
            matchedType?.total ??
            matchedType?.value,
        );
      }
    }

    if (typeof typeCounts === 'object') {
      return toSafeNumber(typeCounts?.[typeKey]);
    }
  }

  return 0;
};

export const normalizeNotificationUnreadSummary = (
  responsePayload: any,
): NotificationUnreadSummary => {
  const summary =
    responsePayload?.data?.data ??
    responsePayload?.data?.summary ??
    responsePayload?.data?.payload ??
    responsePayload?.data ??
    responsePayload?.summary ??
    responsePayload?.payload ??
    responsePayload ??
    {};

  return {
    totalUnread: getUnreadCountValue(summary, [
      'totalUnread',
      'unreadTotal',
      'total',
      'unreadCount',
      'count',
    ]),
    newUnread: getUnreadCountValue(
      summary,
      ['newUnread', 'newCount', 'newNotificationUnread', 'new'],
      'NEW',
    ),
    updateUnread: getUnreadCountValue(
      summary,
      ['updateUnread', 'updateCount', 'updateNotificationUnread', 'update'],
      'UPDATE',
    ),
    attemptUnread: getUnreadCountValue(
      summary,
      ['attemptUnread', 'attemptCount', 'attemptNotificationUnread', 'attempt'],
      'ATTEMPT',
    ),
  };
};
