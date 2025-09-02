import { Link, Outlet } from "react-router-dom";
import "./process.css";

const CourseProcess = () => {
  return (
    <>
      <div className="process">
        <div className="slider">
          <div className="logo">
            <span>Course Content</span>
          </div>
          <div className="group">
            <div className="head">header</div>
            <ul>
              <li>
                <Link to={"test"}>home</Link>
              </li>
              <li>
                <Link to={"block"}>home</Link>
              </li>
            </ul>
          </div>
        </div>
        <main>
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default CourseProcess;
