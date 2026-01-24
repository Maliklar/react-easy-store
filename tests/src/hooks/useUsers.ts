import { createStore, createStorePersist } from "react-easy-store";

type User = {
  name: string;
  age: number;
};
const useUsers = createStore<User>("userPer", {
  name: "Malik",
  age: 30,
});

const useUserPersist = createStorePersist<User>("user", {
  name: "Malik",
  age: 30,
});

export { useUsers, useUserPersist };
