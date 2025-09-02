import { useEffect, useState } from "react";
import "./coursedetails.css";
import useGetmap from "../Custom Hooks/useGetmap";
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
  const { getwithPath } = useGetmap();
  const [detail, setDetails] = useState(false);
  const [review, setReview] = useState([]);

  useEffect(() => {
    getwithPath("data/review?size=3");
  }, []);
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
            <div className="about-cd">
              <h2>About course</h2>
              <main className={`para ${detail ? "active" : ""}`}>
                <p>
                  <span>Course Name:</span>
                  <strong>Video Editing in Premiere</strong> is a comprehensive,
                  hands-on training program meticulously crafted to teach you
                  the complete video editing process using Adobe Premiere Pro—an
                  industry-standard software trusted by filmmakers, YouTubers,
                  video marketers, and creative professionals worldwide. Whether
                  you’re an absolute beginner or someone with basic editing
                  experience, this course will take you through every essential
                  aspect of video production, equipping you with the creative
                  and technical skills needed to produce high-quality,
                  professional-grade videos.
                </p>
                <p>
                  In this all-in-one video editing course, you’ll learn how to
                  import, organize, and manage raw footage efficiently; how to
                  trim and assemble video clips on the timeline; and how to
                  apply smooth transitions, text overlays, and eye-catching
                  visual effects. You’ll also master essential tools for color
                  correction and color grading to enhance the visual mood of
                  your videos, ensuring they look polished and cinematic.
                </p>
                <p>
                  As part of the training, you'll dive into audio editing,
                  learning how to clean up noisy sound, balance audio levels,
                  and add background music, voiceovers, and sound effects for an
                  immersive viewer experience. You’ll also get introduced to
                  motion graphics and animation tools within Adobe Premiere Pro
                  and Adobe After Effects to elevate your video projects with
                  professional titles, lower thirds, intros, and outros.
                </p>
                <p>
                  This masterclass is ideal for aspiring video editors, digital
                  content creators, vloggers, social media influencers, small
                  business owners, filmmakers, freelancers, and marketing
                  professionals who want to produce high-impact videos for
                  platforms like YouTube, Instagram, TikTok, Facebook, and
                  corporate use. Whether you're creating travel vlogs,
                  tutorials, promo videos, wedding films, documentaries, or
                  short films, this course provides a solid foundation and
                  advanced techniques to bring your creative vision to life.
                </p>
                <p>
                  By the end of this course, you'll not only have a deep
                  understanding of Adobe Premiere Pro’s features and workflow
                  but also a portfolio of edited projects that showcase your
                  ability to tell compelling stories through video. You'll gain
                  the confidence to work on real-world editing projects and
                  explore career opportunities in video production, content
                  creation, and multimedia storytelling.
                </p>
              </main>
              <button
                onClick={() => (detail ? setDetails(false) : setDetails(true))}
              >
                show {!detail ? "more" : "less"}
              </button>
            </div>
            <div className="format">
              <h2>Course Module</h2>
              <ul>
                {courseModules.map((li, id) => (
                  <li key={id}>{li.name}</li>
                ))}
              </ul>
            </div>
            <div className="assessment">
              <h2>Assessment & Certificate</h2>
              <ul>
                {Assessment.map((li, id) => (
                  <li key={id}>{li.name}</li>
                ))}
              </ul>
            </div>
            <div className="review">
              <h2>Reviews</h2>
            </div>
          </div>
          <div className="sticky">
            <div className="entroll">
              <img
                src="https://greggvanourek.com/wp-content/uploads/2023/08/Nature-path-by-water-trees-and-mountains-AdobeStock_291242770-scaled.jpeg"
                className="mainImg"
              />
              <button>Start learning</button>
              <ul>
                {icons.map((li, id) => (
                  <li key={id}>
                    <div className="icon">{li.icon}</div>
                    <span>name</span>
                    <div className="num">90</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// certicate,skill level,duration,lecture,language
export default CourseDetails;
