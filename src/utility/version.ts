export const normalizeVersion = (version: string) =>
  version
    .split('.')
    .map(part => Number(part.replace(/[^\d]/g, '')) || 0)
    .slice(0, 3);

export const isVersionLessThan = (
  currentVersion: string,
  minimumVersion: string,
) => {
  const current = normalizeVersion(currentVersion);
  const minimum = normalizeVersion(minimumVersion);
  const length = Math.max(current.length, minimum.length);

  for (let index = 0; index < length; index++) {
    const currentPart = current[index] ?? 0;
    const minimumPart = minimum[index] ?? 0;

    if (currentPart < minimumPart) return true;
    if (currentPart > minimumPart) return false;
  }

  return false;
};
