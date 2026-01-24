import { useUserPersist, useUsers } from "../hooks/useUsers";
import Input from "./Input";

export default function Box() {
  const [userPer, setUserPer] = useUserPersist();
  const [user, setUser] = useUsers();
  return (
    <div className="border p-5 rounded-2xl flex flex-col gap-5 bg-white/10">
      <div className="flex flex-col gap-2 items-start border p-3 rounded-2xl shadow-2xl">
        <h3 className="font-extrabold">User</h3>
        <hr className="w-full" />
        <label>Name</label>
        <Input
          value={user.name}
          onChange={(e) =>
            setUser((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <label>Age</label>

        <Input
          type="number"
          value={user.age}
          onChange={(e) =>
            setUser((prev) => ({ ...prev, age: +e.target.value }))
          }
        />
      </div>
      <div className="flex flex-col gap-2 items-start border p-3 rounded-2xl shadow-2xl">
        <h3 className="font-extrabold">User Persist</h3>
        <hr className="w-full" />
        <label>Name</label>
        <Input
          value={userPer.name}
          onChange={(e) =>
            setUserPer((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <label>Age</label>
        <Input
          type="number"
          value={userPer.age}
          onChange={(e) =>
            setUserPer((prev) => ({ ...prev, age: +e.target.value }))
          }
        />
      </div>
    </div>
  );
}
