import React from "react";

const Instructor = () => {
  return (
    <div className="instructor">
      <div className="banner">
        <img src="" alt="" />
        <div className="info">
          <div className="name">teacher name</div>
          <div className="native">
            <div className="inline">
              <i className="fa-solid fa-comments"></i>
              <span>Speaks:</span>
            </div>
            <div className="inline">
              <i className="fa-solid fa-location-dot"></i>
              <span>Native:</span>
            </div>
          </div>
        </div>
        <div className="certificate">
          <i className="fa-solid fa-award"></i>
          <div className="small">certificate</div>
          <div className="dark">developer</div>
        </div>
      </div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi,
        culpa animi itaque porro accusamus possimus fugiat maiores dolores nemo
        assumenda.
      </p>
      <div className="totalCourse">list of course</div>
    </div>
  );
};

export default Instructor;
