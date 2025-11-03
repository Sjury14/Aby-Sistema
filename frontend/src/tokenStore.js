import { Preferences } from "@capacitor/preferences";
const KEY = "abyph_token";

const supportsCapacitor = () => {
  try {
    return typeof Preferences?.get === "function";
  } catch {
    return false;
  }
};

export const tokenStore = {
  async get() {
    if (supportsCapacitor()) {
      const { value } = await Preferences.get({ key: KEY });
      return value || null;
    }
    return localStorage.getItem(KEY);
  },
  async set(token) {
    if (supportsCapacitor()) await Preferences.set({ key: KEY, value: token });
    else localStorage.setItem(KEY, token);
  },
  async remove() {
    if (supportsCapacitor()) await Preferences.remove({ key: KEY });
    else localStorage.removeItem(KEY);
  },
};
