/**
 * @author Malik Elbadri
 */
export default class StoreEvent<T> extends Event {
  value!: T;
  constructor(type: string, eventInit?: EventInit) {
    super(type, eventInit);
  }
}
