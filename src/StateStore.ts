/**
 * @author Malik Elbadri
 */
import type { StoreSchema, StoreType } from "./types";

export default class StateStore<T> {
  private store: StoreType<T>;
  private key: string;

  constructor(store: StoreType<T>, key: string) {
    this.store = store;
    this.key = key;
  }
  async set(data: T) {
    const value: StoreSchema<T> = { ID: this.key, data };
    const result = await this.store.update(value);
    return result;
  }
  async get() {
    const result = await this.store.get(this.key);
    const { data } = result;
    return data;
  }
}
