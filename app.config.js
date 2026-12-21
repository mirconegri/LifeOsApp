module.exports = {
  expo: {
    name: "LifeOS",
    slug: "lifeos",
    version: "1.2.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "dark",
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.lifeos.app"
    },
    android: {
      package: "com.mylifeos.app",
      versionCode: 2,
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#0a0a0f"
      }
    },
    web: { favicon: "./assets/favicon.png" },
    scheme: "lifeos",
    extra: {
      eas: { projectId: "922d2216-712c-47bd-a77a-9118932806b2" }
    },
    plugins: [
      "expo-asset",
      "expo-web-browser",
      [
        "expo-splash-screen",
        {
          image: "./assets/splash-icon.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#0a0a0f"
        }
      ]
    ]
  }
};