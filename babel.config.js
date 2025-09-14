// babel.config.js (Versione Definitiva e Corretta)
module.exports = function (api) {
    api.cache(true);
    return {
      presets: [
        ["babel-preset-expo", { jsxImportSource: "nativewind" }],
        "nativewind/babel",
      ],
      plugins: [
        // 'expo-router/babel' è stato RIMOSSO perché obsoleto.
  
        // Il vecchio 'react-native-reanimated/plugin' è stato SOSTITUITO con il nuovo.
        "react-native-worklets/plugin",
      ],
    };
  };