/**
 * @author Malik Elbadri
 */
import AsyncDB, { AsyncDBInstance } from "promise-idb";
import StateStore from "./StateStore";
import type { StoreSchema, StoreType, WindowOverride } from "./types";
import WindowStore from "./WindowStore";

const dbName = "GLOBAL_STATE_MANAGER_DB" as const;
const version = 3 as const;

const storeName = "STATE_MANAGER_STORE" as const;
const keyPath = "ID" as const;
const wKey = `${dbName}${storeName}` as const;

export default class StateManager {
  private static instance: AsyncDBInstance;

  private static wObject: WindowOverride<unknown>;

  private static store: StoreType;

  private constructor() {}

  public static async init() {
    this.initializeWindowObject();
    if (this.instance) return this;
    const db = AsyncDB.init(dbName, version);
    this.store = db.createStore<StoreSchema<unknown>>(storeName, { keyPath });
    this.instance = await db.build();
    this.store.db = this.instance.db;
    return this;
  }

  private static initializeWindowObject() {
    const w = window as unknown as WindowOverride<unknown>;
    if (!w[wKey]) w[wKey] = {};
    this.wObject = w[wKey] as WindowOverride<unknown>;
  }

  public static async createStorePersist<T>(name: string, data?: T) {
    const entry = await this.store.get(name);
    if (!entry) this.store.add({ ID: name, data });

    const eventName = name + dbName + storeName;
    const storeState = new StateStore(this.store as StoreType<T>, name);
    if (!this.wObject[name]) this.wObject[name] = data;

    const windowStore = new WindowStore<T>(
      this.wObject[name] as T,
      eventName,
      storeState,
    );

    return windowStore;
  }

  public static async createStore<T>(name: string, data?: T) {
    const eventName = name + dbName + storeName;
    if (!this.wObject[name]) this.wObject[name] = data;
    const windowStore = new WindowStore<T>(this.wObject[name] as T, eventName);
    return windowStore;
  }
}
