import { useState, useEffect } from "react";

const Form = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <>
      <div>
        <form>
          <div>
            <label>Name</label>
            <input
              value={userName}
              onChange={(ev) => {
                setUserName(ev.target.value);
              }}
            />
          </div>
          <div>
            <label>Email</label>
            <input
              value={email}
              onChange={(ev) => {
                setEmail(ev.target.value);
              }}
            />
          </div>
        </form>
      </div>
    </>
  );
};

export default Form;
