const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");

/**
 * Metro configuration for the React Native app.
 * https://reactnative.dev/docs/metro
 */
const config = {
  resolver: {
    // Allows Metro to resolve workspace packages (e.g. @labourera/types).
    nodeModulesPaths: ["../../node_modules", "./node_modules"],
  },
  watchFolders: ["../../packages"],
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
