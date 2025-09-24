import "./index.css";
import ComponentB from "./ComponentB";
import { useState, createContext } from "react";

export const UserContext = createContext();

export default function ComponentA() {
  const [user, setUser] = useState("IanHow");
  return (
    <div className="component-a">
      <h1>Component A : {`Hello ${user}`}</h1>
      <UserContext.Provider value={user}>
        <ComponentB user={user}></ComponentB>
      </UserContext.Provider>
    </div>
  );
}
