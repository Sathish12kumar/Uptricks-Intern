import React from "react";
import { Route, Routes } from "react-router-dom";
import App from "../App";
import CourseDetails from "./User Authendication/CourseDetails";
import Signup from "./User Authendication/Signup";
import Signin from "./User Authendication/Signin";
import CourseProcess from "./CourseProcess";
import TestFile from "./Course Process/TestFile";
import ViedoFile from "./Course Process/ViedoFile";
import Instructor from "./Instructor";

const AllRouters = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="signup" element={<Signup />} />
        <Route path="signin" element={<Signin />} />
        <Route path="course-detail" element={<CourseDetails />} />
        <Route path="course-process" element={<CourseProcess />}>
          <Route path="test" element={<TestFile />} />
          <Route path="block" element={<ViedoFile />} />
        </Route>
        <Route path="instructor" element={<Instructor />} />
      </Routes>
    </>
  );
};

export default AllRouters;
