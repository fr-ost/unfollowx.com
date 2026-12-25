'use client';

import { createContext, useContext } from 'react';

// Short interface strings that client components need on every page: the
// phone call to action, the Microsoft Edge labels and the consent banner.
// app/_root/RootDocument.jsx passes the page's language here
// (content/tool-pages/<lang>/_frame.json), so InstallLink and SendToComputer
// are translated everywhere without every page passing labels down.
const UiLabelsContext = createContext(null);

export function UiLabelsProvider({ value, children }) {
  return <UiLabelsContext.Provider value={value}>{children}</UiLabelsContext.Provider>;
}

export const useUiLabels = () => useContext(UiLabelsContext) || {};
