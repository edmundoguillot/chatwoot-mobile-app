import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '@/store';
import { TALBOT_BASE_URL, TALBOT_INSTALLATION_URL, TALBOT_WEB_SOCKET_URL } from '@/constants/url';

export const selectSettings = (state: RootState) => state.settings;

// The app is locked to the Talbot installation: URL selectors always return
// the fixed Talbot endpoints, regardless of any persisted state.
export const selectInstallationUrl = () => TALBOT_INSTALLATION_URL;

export const selectLocale = createSelector(selectSettings, settings =>
  settings.localeValue === 'zh' ? 'zh_CN' : settings.localeValue,
);

export const selectIsLocaleSet = createSelector(
  selectSettings,
  settings => settings.uiFlags.isLocaleSet,
);

export const selectBaseUrl = () => TALBOT_BASE_URL;

export const selectNotificationSettings = createSelector(
  selectSettings,
  settings => settings.notificationSettings,
);

export const selectWebSocketUrl = () => TALBOT_WEB_SOCKET_URL;

export const selectTheme = createSelector(selectSettings, settings => settings.theme);

export const selectIsChatwootCloud = () => false;

export const selectChatwootVersion = createSelector(selectSettings, settings => settings.version);

export const selectPushToken = createSelector(selectSettings, settings => settings.pushToken);
