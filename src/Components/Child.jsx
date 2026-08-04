import { useContext } from "react";
import UserContext from "../context/UserContext";

function Child() {
  const name = useContext(UserContext);

  return (
    <div>
      <h2>Child</h2>
      <p>Name from Grandfather: {name}</p>
    </div>
  );
}

export default Child;