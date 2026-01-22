/**
 * @author Malik Elbadri
 */
import AsyncDB from "browser-async-db";
import StateStore from "./StateStore";
import type { StoreSchema, StoreType, WindowOverride } from "./types";
import WindowStore from "./WindowStore";

export default class StateManager {
  private static instance: IDBDatabase;
  private static dbName = "GLOBAL_STATE_MANAGER_DB" as const;
  private static version = 3;

  private static storeName = "STATE_MANAGER_STORE" as const;
  private static ID = "ID";

  private static wKey = `${this.dbName}${this.storeName}` as const;
  private static wObject: WindowOverride<unknown>;

  private static store: StoreType;

  private constructor() {}

  public static async getInstance() {
    this.initializeWindowObject();
    if (this.instance) {
      return this;
    }
    const asyncDB = AsyncDB.open(this.dbName, this.version);
    this.store = asyncDB.createStore<StoreSchema<unknown>>(this.storeName, {
      keyPath: this.ID,
    });
    asyncDB.addStore(this.store);
    this.instance = await asyncDB.build();

    return this.instance;
  }

  private static initializeWindowObject() {
    const w = window as unknown as WindowOverride<unknown>;
    if (!w[this.wKey]) w[this.wKey] = {};
    this.wObject = w[this.wKey] as WindowOverride<unknown>;
  }

  public static async createStore<T>(name: string, data?: T) {
    const entry = await this.store.get(name);
    if (!entry) this.store.add({ ID: name, data });

    const eventName = name + this.dbName + this.storeName;
    const storeState = new StateStore(this.store as StoreType<T>, name);
    if (!this.wObject[name]) this.wObject[name] = data;

    const windowStore = new WindowStore<T>(
      this.wObject[name] as T,
      storeState,
      eventName,
    );

    return windowStore;
  }
}
