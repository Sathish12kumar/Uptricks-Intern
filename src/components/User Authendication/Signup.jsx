import { useState } from "react";
import "./signup.css";
import usePostmap from "../Custom Hooks/usePostmap";
import axios from "axios";

const Signup = () => {
  const { getDatas } = usePostmap();
  const [signup, setSignup] = useState({
    name: "",
    email: "",
    password: "",
    conformpass: "",
    code: "",
  });

  const setData = (e) => {
    setSignup({ ...signup, [e.target.name]: e.target.value });
  };
  const submit = () => {
    const errors =
      signup.name == "" ||
      signup.email == "" ||
      signup.password == "" ||
      signup.password != signup.conformpass;

    if (!errors) {
      getDatas("login", signup.name, signup.password);
      console.log("error found");
    } else {
      console.log("error");
    }
  };
  return (
    <>
      <div className="signup">
        <input
          type="text"
          placeholder="sathish"
          name="name"
          onChange={setData}
        />
        <input
          type="email"
          placeholder="sathish120305@gmail.com"
          onChange={setData}
          name="email"
        />
        <input
          type="password"
          placeholder="1234"
          name="password"
          onChange={setData}
        />
        <input
          type="password"
          placeholder="1234"
          name="conformpass"
          onChange={setData}
        />
        <input
          type="text"
          placeholder="secret code"
          name="code"
          onChange={setData}
        />
        <button onClick={submit}>click</button>
      </div>
      {/* <a href="./Signin.jsx">signin</a> */}
    </>
  );
};

export default Signup;
