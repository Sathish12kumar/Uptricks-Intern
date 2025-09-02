import "./css/course.css";
const Course = () => {
  const starFun = (num) => {};
  starFun(2);
  return (
    <div className="course">
      <div className="topHead">
        <div className="title">course</div>
        <div className="headline">Top Picks for Your Learning Journey</div>
      </div>
      <div className="groupCourse">
        <div className="courseBox">
          <b>web development</b>
          <span>development</span>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Itaque,
            quibusdam.
          </p>
          <div className="inline">
            <div className="info">
              <img src="" alt="" />
              <span>techer name</span>
            </div>
            <div className="count">12</div>
          </div>
          <div className="inline">
            <div className="amount">Price: &#8377;30</div>
            <div className="review">*****</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;
