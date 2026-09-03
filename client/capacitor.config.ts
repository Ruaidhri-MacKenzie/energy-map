import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.energymap.app',
  appName: 'Energy Map',
  webDir: 'build',
  server: {
    androidScheme: 'https'
  }
};

export default config;
