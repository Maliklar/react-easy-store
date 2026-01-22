/**
 * @author Malik Elbadri
 */

import type StateStore from "./StateStore";
import StoreEvent from "./StoreEvent";

export default class WindowStore<T> {
  public stateStore: StateStore<T>;
  private wStore: T;
  public eventName: string;
  private event: StoreEvent<T>;

  constructor(wStore: T, stateStore: StateStore<T>, eventName: string) {
    this.wStore = wStore;
    this.stateStore = stateStore;
    this.eventName = eventName;
    this.event = new StoreEvent<T>(this.eventName);
  }

  set(data: T) {
    this.wStore = data;
    this.stateStore.set(data);
    this.event.value = data;
    window.dispatchEvent(this.event);
    return data;
  }

  get() {
    return this.wStore;
  }
}
