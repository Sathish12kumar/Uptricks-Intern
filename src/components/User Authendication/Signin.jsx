import React, { useState } from "react";
import usePostmap from "../Custom Hooks/usePostmap";

const Signin = () => {
  const { getDatas } = usePostmap();
  const [fromData, setFormData] = useState({ name: "", password: "" });

  const setData = (e) => {
    setFormData({ ...fromData, [e.target.name]: e.target.value });
  };

  const sendData = () => {
    const error = fromData.name === "" || fromData.password === "";

    if (!error) {
      getDatas("registor", fromData.name, fromData.password);
    }
  };

  return (
    <div className="signin">
      <input type="text" name="name" placeholder="email" onChange={setData} />
      <input
        type="password"
        name="password"
        placeholder="password"
        onChange={setData}
      />
      <button onClick={sendData}>click</button>
    </div>
  );
};

export default Signin;
