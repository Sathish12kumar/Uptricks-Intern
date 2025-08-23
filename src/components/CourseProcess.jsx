import {
  Link,
  MemoryRouter,
  Outlet,
  Route,
  Router,
  Routes,
} from "react-router-dom";
import "./process.css";
import AllRouters from "./AllRouters";
import Signin from "./User Authendication/Signin";
import TestFile from "./Course Process/TestFile";
import ViedoFile from "./Course Process/ViedoFile";

const CourseProcess = () => {
  return (
    <>
      <div className="process">
        <div className="slider">
          <div className="logo">
            <span>name</span>
            <i>kk</i>
          </div>
          <ul>
            <li>
              <Link to={"test"}>home</Link>
            </li>
            <li>
              <Link to={"block"}>home</Link>
            </li>
          </ul>
        </div>
        <main>
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default CourseProcess;
