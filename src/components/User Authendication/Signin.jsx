import React, { useState } from "react";

const Signin = () => {
  const [fromData, setFormData] = useState({ email: "", password: "" });
  const setData = (e) => {
    setFormData({ ...fromData, [e.target.name]: [e.target.value] });
  };

  const sendData = () => {
    const error = fromData.email === "" || fromData.password === "";

    if (error) {
      console.log("error");
    }
  };

  return (
    <div className="signin">
      <input type="email" name="email" placeholder="email" onChange={setData} />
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
