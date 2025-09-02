import "./css/home.css";

const Home = () => {
  return (
    <>
      <div className="home">
        <div className="innerBox">
          <div className="leftSide">
            <div className="highlight">🚀 enhance your career</div>
            <div className="heading">
              One Platform. Endless Possibilities. Start Your Learning
              Revolution with <span>UpGrade</span>
            </div>
            <p>
              <span>UpGrade</span> is your all-in-one solution for transforming
              the way you learn, teach, and grow. Designed for educators,
              learners, and professionals alike, it offers a seamless experience
              with powerful tools to create engaging courses, personalize
              learning paths, and track progress effortlessly. Whether you’re
              upskilling a team or empowering students, UpGrade makes learning
              flexible, accessible, and impactful—anytime, anywhere.
              {/*  Discover a platform where
              innovation meets education, helping you unlock your full potential
              and embrace continuous growth. With UUpgrade, the possibilities
              are limitless—start your learning revolution today and take the
              next step toward mastering new skills and achieving your goals. */}
            </p>
            <button>
              <i className="fa-solid fa-play"></i>Start journey
            </button>
          </div>
          <div className="rightSide">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXm9rilc7HprdJionh0nqs9vkFdeeob41d2Q&s"
              alt=""
            />
          </div>
        </div>
        <div className="outerBox">animation</div>
      </div>
    </>
  );
};

export default Home;
