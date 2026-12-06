import { createStorage } from "unstorage";
import localStorageDriver from "unstorage/drivers/localstorage";

const storageDrivers = {
  local: () => localStorageDriver({ base: "jimtracker" })
};

export const useStorage = (driver: keyof typeof storageDrivers) => {
  if (driver === "local" && !import.meta.client) {
    return;
  }
  return createStorage({ driver: storageDrivers[driver]() });
};
