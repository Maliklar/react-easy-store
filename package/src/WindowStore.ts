/**
 * @author Malik Elbadri
 */

import type StateStore from "./StateStore";
import StoreEvent from "./StoreEvent";

export default class WindowStore<T> {
  public stateStore?: StateStore<T>;
  private wStore: T;
  public eventName: string;
  private event: StoreEvent<T>;

  constructor(wStore: T, eventName: string, stateStore?: StateStore<T>) {
    this.wStore = wStore;
    this.stateStore = stateStore;
    this.eventName = eventName;
    this.event = new StoreEvent<T>(this.eventName);
  }

  set(data: T) {
    this.wStore = data;
    if (this.stateStore) this.stateStore.set(data);
    this.event.value = data;
    window.dispatchEvent(this.event);
    return data;
  }

  get() {
    return this.wStore;
  }
}
