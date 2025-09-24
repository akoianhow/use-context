import { useContext } from "react";
import ComponentD from "./ComponentD";
import { UserContext } from "./ComponentA";

export default function ComponentC() {
  const user = useContext(UserContext);
  return (
    <>
      <div className="component-c">
        <h3>Component C: {user}</h3>
        <ComponentD></ComponentD>
      </div>
    </>
  );
}
