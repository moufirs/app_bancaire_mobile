import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "auth_token";

export const storage = {
  async setToken(token) {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  },
  async getToken() {
    return await AsyncStorage.getItem(TOKEN_KEY);
  },
  async removeToken() {
    await AsyncStorage.removeItem(TOKEN_KEY);
  },
  async clearAll() {
    await AsyncStorage.clear();
  },
  TOKEN_KEY,
};
