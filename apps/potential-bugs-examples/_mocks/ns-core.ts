export const Application = {
  run: () => {},
  on: () => {},
  off: () => {},
  getRootView: () => undefined,
  systemAppearance: () => 'light',
  systemAppearanceChangedEvent: 'systemAppearanceChanged',
  orientationChangedEvent: 'orientationChanged',
  resumeEvent: 'resume',
  suspendEvent: 'suspend',
};
export const CSSType = () => (cls: unknown) => cls;
export class Frame {}
export class Page {}
export const Screen = { mainScreen: { widthDIPs: 390, heightDIPs: 844 } };
