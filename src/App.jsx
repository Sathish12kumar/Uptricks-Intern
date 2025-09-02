import "./App.css";
import About from "./components/Main Page/About";
import Category from "./components/Main Page/Category";
import Choosen from "./components/Main Page/Choosen";
import Course from "./components/Main Page/Course";
import Footer from "./components/Main Page/Footer";
import Header from "./components/Main Page/Header";
import Home from "./components/Main Page/Home";
import Question from "./components/Main Page/Question";

const App = () => {
  return (
    <div>
      <Header />
      <Home />
      {/* <About /> */}
      {/* <Category /> */}
      {/* <Choosen /> */}
      <Course />
      {/* <Question /> */}
      {/* techer */}
      {/* review */}
      {/* <Footer /> */}
    </div>
  );
};

export default App;
