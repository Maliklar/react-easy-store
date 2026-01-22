/**
 * @author Malik Elbadri
 */

import { useEffect, useRef, useState } from "react";
import StateManager from "./StateManager";
import type StoreEvent from "./StoreEvent";
import type WindowStore from "./WindowStore";
import type { StoreHookREturnType } from "./types";

/**
 *
 * @param name {string} Store Name: Must be unique
 * @param data Optional: initial value of the store
 * @returns React hook: use to update and get the value
 */
export default function createStore<T>(name: string, data?: T) {
  return function useStore(): StoreHookREturnType<T> {
    const [value, setValue] = useState<T>(data as T);
    const [initialized, setInitialized] = useState(false);
    const storeRef = useRef<WindowStore<T>>(null);
    useEffect(() => {
      if (storeRef.current) return;
      async function run() {
        await StateManager.getInstance();
        const store = await StateManager.createStore(name, data);
        const value = await store.stateStore.get();
        if (value) setValue(value);
        storeRef.current = store;
        setInitialized(true);
      }
      run();
    }, []);

    useEffect(() => {
      const store = storeRef.current;
      if (!store) return;
      store.set(value);
    }, [value]);

    useEffect(() => {
      const store = storeRef.current;
      if (!store) return;

      function handler(e: StoreEvent<T>) {
        setValue(e.value);
      }

      window.addEventListener(
        store.eventName,
        handler as unknown as (e: Event) => void,
      );
      return () => {
        window.removeEventListener(
          store.eventName,
          handler as unknown as (e: Event) => void,
        );
      };
    }, [initialized]);

    return [value, setValue, initialized];
  };
}
