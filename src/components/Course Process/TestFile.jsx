import React, { useState } from "react";

const TestFile = () => {
  const [select, setSelect] = useState("");
  const [datas, setData] = useState([
    {
      type: "multiple",
      difficulty: "medium",
      category: "Animals",
      question:
        "Which animal was part of an Russian domestication experiment in 1959?",
      correct_answer: "Foxes",
      incorrect_answers: ["Wolves", "Bears", "Dogs"],
    },
    {
      type: "multiple",
      difficulty: "medium",
      category: "Animals",
      question: "What are the scales on all snakes and most lizards made of?",
      correct_answer: "Keratin",
      incorrect_answers: ["Chitin", "Calcium", "Silicon"],
    },
    {
      type: "multiple",
      difficulty: "easy",
      category: "Animals",
      question:
        "Snakes and lizards are known to flick their tongue, this behavior is to?",
      correct_answer: "Capture scent particles",
      incorrect_answers: [
        "Show aggression",
        "Regulate temperature",
        "Catch prey",
      ],
    },
    {
      type: "multiple",
      difficulty: "easy",
      category: "Animals",
      question: "Hippocampus is the Latin name for which marine creature?",
      correct_answer: "Seahorse",
      incorrect_answers: ["Dolphin", "Whale", "Octopus"],
    },
    {
      type: "multiple",
      difficulty: "medium",
      category: "Animals",
      question:
        '"Decapods" are an order of ten-footed crustaceans. Which of these are NOT decapods?',
      correct_answer: "Krill",
      incorrect_answers: ["Lobsters", "Crabs", "Shrimp"],
    },
    {
      type: "multiple",
      difficulty: "medium",
      category: "Animals",
      question:
        "What is the name of the family that the domestic cat is a member of?",
      correct_answer: "Felidae",
      incorrect_answers: ["Canidae", "Furidae", "Panthera"],
    },
    {
      type: "multiple",
      difficulty: "hard",
      category: "Animals",
      question:
        "What is the name of the copper-rich protein that creates the blue blood in the Antarctic octopus?",
      correct_answer: "Hemocyanin",
      incorrect_answers: ["Hemoglobin", "Myoglobin", "Oxytocin"],
    },
    {
      type: "multiple",
      difficulty: "medium",
      category: "Animals",
      question:
        "Which of the following is true when alligators are behaving territorially?",
      correct_answer: "They bellow while showing their tail and neck",
      incorrect_answers: [
        "They hide underwater and wait",
        "They circle the intruder silently",
        "They flash their teeth",
      ],
    },
    {
      type: "multiple",
      difficulty: "hard",
      category: "Animals",
      question: "What bird is born with claws on its wing digits?",
      correct_answer: "Hoatzin",
      incorrect_answers: ["Cassowary", "Ostrich", "Rhea"],
    },
    {
      type: "multiple",
      difficulty: "medium",
      category: "Animals",
      question: "What are rhino's horns made of?",
      correct_answer: "Keratin",
      incorrect_answers: ["Bone", "Cartilage", "Calcium"],
    },
  ]);
  const [count, setCount] = useState(1);

  const check = () => {
    select == datas[count].correct_answer
      ? console.log("correct")
      : console.log("wrong");
  };
  console.log(select);

  const subcount = () => {
    count <= 0 ? setCount(0) : setCount(count - 1);
    console.log(count);
  };
  const addcount = () => {
    count >= 9 ? setCount(0) : setCount(count + 1);
    console.log(count);
  };
  //   useEffect(() => {
  //     const api = `https://opentdb.com/api.php?amount=10&category=27&type=multiple`;
  //     axios.get(api).then((res) => console.log(res.data.results));
  //     // console.log(datas);
  //   }, []);
  return (
    <div className="testfile">
      <h1>{datas[count].question}</h1>
      <ul onChange={(e) => setSelect(e.target.value)}>
        {datas[count].incorrect_answers.map((opt, id) => (
          <li key={id}>
            <input type="radio" id={id} name="option" value={opt} />
            <label htmlFor={id}>{opt}</label>
          </li>
        ))}
      </ul>
      <button onClick={check}>submit</button>
      <button onClick={subcount}>prev</button>
      <button onClick={addcount}>next</button>
    </div>
  );
};

export default TestFile;
