import { createContext, useContext, useEffect, useState } from "react";
import { getUsers } from "../api/usersApi";

const UsersContext = createContext(null);

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  function addUser(user) {
    setUsers((prev) => [{ ...user, id: Date.now() }, ...prev]);
  }

  function updateUser(id, data) {
    setUsers((prev) =>
      prev.map((u) => (u.id === Number(id) ? { ...u, ...data } : u))
    );
  }

  function deleteUser(id) {
    setUsers((prev) => prev.filter((u) => u.id !== Number(id)));
  }

  return (
    <UsersContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error("useUsers doit être utilisé dans UsersProvider");
  return ctx;
}
