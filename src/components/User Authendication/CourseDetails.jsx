import "./coursedetails.css";
const CourseDetails = () => {
  const icons = [
    { icon: <i className="fa-regular fa-circle-play"></i> },
    { icon: <i className="fa-regular fa-clock"></i> },
    { icon: <i className="fa-solid fa-chart-simple"></i> },
    { icon: <i className="fa-solid fa-language"></i> },
    { icon: <img src="https://img.icons8.com/dotty/60/certificate.png" /> },
  ];
  const courseModules = [
    { name: "Introduction to Digital Marketing" },
    { name: "Search Engine Optimization (SEO)" },
    { name: "Social Media Strategy" },
    { name: "Content Marketing Techniques" },
    { name: "Email Marketing Campaigns" },
    { name: "Digital Analytics and Optimization" },
  ];

  const Assessment = [
    { name: "Quizzes at the end of each module" },
    { name: "Final Project: Create a digital marketing plan" },
    { name: "Certificate of Completion issued upon scoring 70% or higher" },
  ];

  return (
    <>
      <div className="course-detail">
        <div className="banner">
          <h1>title card for coourse</h1>
          <div className="info">
            <div className="box">
              <div className="title">teacher</div>
              <div className="text">sathish kumar</div>
            </div>
            <div className="rate">0/0</div>
          </div>
        </div>

        <div className="details">
          <div className="non-sticky">
            <div className="about">
              <h2>About course</h2>
              <p>
                <span>course name</span>Video Editing in Premiere is an in-depth
                course designed to help you master the art of video editing
                using Adobe Premiere Pro, one of the most powerful and widely
                used video editing software. Whether you’re a beginner or an
                intermediate editor, this course will equip you with the skills
                and knowledge to create professional-quality videos for various
                purposes, from YouTube content to cinematic projects. Through
                step-by-step lessons and practical projects, you’ll explore the
                entire video editing workflow—from importing and organizing
                footage to applying effects, transitions, and color grading.
                You’ll also learn advanced techniques like audio enhancement,
                motion graphics integration, and exporting videos in the best
                formats for different platforms.
              </p>
              <p>
                This masterclass is perfect for aspiring video editors, content
                creators, and professionals who want to take their video editing
                skills to the next level. By the end of the course, you’ll have
                the expertise to craft stunning videos that captivate audiences
                and tell compelling stories.
              </p>
            </div>
            <div className="format">
              <h2>Course Module</h2>
              {courseModules.map((li, id) => (
                <li key={id}>{li.name}</li>
              ))}
            </div>
            <div className="assessment">
              <h2>Assessment & Certificate</h2>
              {Assessment.map((li, id) => (
                <li key={id}>{li.name}</li>
              ))}
            </div>
          </div>
          <div className="sticky">
            <div className="entroll">
              <img
                src="https://greggvanourek.com/wp-content/uploads/2023/08/Nature-path-by-water-trees-and-mountains-AdobeStock_291242770-scaled.jpeg"
                className="mainImg"
              />
              <ul>
                {icons.map((li, id) => (
                  <li key={id}>
                    {/* <img src={li.icon} /> */}
                    <div className="icon">{li.icon}</div>
                    <span>name</span>
                    <div className="num">90</div>
                  </li>
                ))}
              </ul>
              <button>Start learning</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// certicate,skill level,duration,lecture,language
export default CourseDetails;
