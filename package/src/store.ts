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

export function createStorePersist<T>(name: string, data?: T) {
  return function useStore(): StoreHookREturnType<T> {
    const [value, setValue] = useState<T>(data as T);
    const [initialized, setInitialized] = useState(false);
    const storeRef = useRef<WindowStore<unknown>>(null);
    useEffect(() => {
      if (storeRef.current) return;
      async function init() {
        const instance = await StateManager.init();
        const s = await instance.createStorePersist<T>(name, data);
        const value = await s.stateStore?.get();
        if (value) setValue(value);
        storeRef.current = s;
        setInitialized(true);
      }
      init();
    }, []);

    useEffect(() => {
      if (!storeRef.current) return;
      storeRef.current.set(value);
    }, [value]);

    useEffect(() => {
      if (!storeRef.current) return;

      function handler(e: StoreEvent<T>) {
        setValue(e.value);
      }

      window.addEventListener(
        storeRef.current.eventName,
        handler as unknown as (e: Event) => void,
      );
      return () => {
        if (!storeRef.current) return;
        window.removeEventListener(
          storeRef.current?.eventName,
          handler as unknown as (e: Event) => void,
        );
      };
    }, [initialized]);

    return [value, setValue, initialized];
  };
}

export function createStore<T>(name: string, data?: T) {
  return function useStore(): StoreHookREturnType<T> {
    const [value, setValue] = useState<T>(data as T);
    const [initialized, setInitialized] = useState(false);
    const storeRef = useRef<WindowStore<unknown>>(null);
    useEffect(() => {
      if (storeRef.current) return;
      async function init() {
        const instance = await StateManager.init();
        const s = await instance.createStore<T>(name, data);
        const value = await s.get();
        if (value) setValue(value);
        storeRef.current = s;
        setInitialized(true);
      }
      init();
    }, []);

    useEffect(() => {
      if (!storeRef.current) return;
      storeRef.current.set(value);
    }, [value]);

    useEffect(() => {
      if (!storeRef.current) return;

      function handler(e: StoreEvent<T>) {
        setValue(e.value);
      }

      window.addEventListener(
        storeRef.current.eventName,
        handler as unknown as (e: Event) => void,
      );
      return () => {
        if (!storeRef.current) return;
        window.removeEventListener(
          storeRef.current?.eventName,
          handler as unknown as (e: Event) => void,
        );
      };
    }, [initialized]);

    return [value, setValue, initialized];
  };
}
