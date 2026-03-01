import { useState } from "react";
import "./app.css";

const questions = [
  {
    id: 1,
    question: "What is the purpose of useState in React?",
    answer:
      "useState is a Hook that allows you to add state management to functional components. It returns an array with the current state value and a setter function.",
  },
  {
    id: 2,
    question: "How does the virtual DOM improve performance?",
    answer:
      "The virtual DOM minimizes direct manipulation of the real DOM by comparing the new virtual DOM with the previous one (diffing), then updating only the necessary parts.",
  },
  {
    id: 3,
    question: "What are props in React?",
    answer:
      "Props (short for 'properties') are inputs to a React component that allow data to be passed from parent to child components.",
  },
  {
    id: 4,
    question: "How is a key prop used in lists?",
    answer:
      "The key prop helps React identify which items have changed, are added, or are removed, making list rendering more efficient.",
  },
  {
    id: 5,
    question: "What is JSX and why is it used?",
    answer:
      "JSX is a syntax extension that allows writing HTML-like code in JavaScript. It makes component structure more readable and expressive.",
  },
  {
    id: 6,
    question: "How do you lift state up in React?",
    answer:
      "To lift state up, you move the state to the closest common ancestor of the components that need to share it, then pass it down via props.",
  },
];

function App() {
  const [selectedId, setselectedId] = useState(null);

  return (
    <div className="flash-card-container">
      {questions.map((question) => (
        <div className={selectedId === question.id ? "activated" : ""}>
          {question.question}
        </div>
      ))}
    </div>
  );
}

export default App;
