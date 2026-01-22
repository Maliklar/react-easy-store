/**
 * @author Malik Elbadri
 */

import type { DBStore } from "browser-async-db";
import type { Dispatch, SetStateAction } from "react";

export type StoreSchema<T> = {
  ID: string;
  data: T;
};
export type StoreType<T = unknown> = DBStore<StoreSchema<T>>;

export type WindowStoreKey<T> = { [key: string]: T };

export type WindowOverride<T> = Window & WindowStoreKey<T>;
export type StoreHookREturnType<T> = [T, Dispatch<SetStateAction<T>>, boolean];
