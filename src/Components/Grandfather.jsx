import UserContext from "../context/UserContext";
import Father from "./Father";

function Grandfather() {
  const name = "Varun Awasthi";

  return (
    <UserContext.Provider value={name}>
      <div>
        <h2>Grandfather</h2>
        <Father />
      </div>
    </UserContext.Provider>
  );
}

export default Grandfather;


