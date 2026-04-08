import { useEffect, useState } from "react";
import QuestionCard from "./components/QuestionCard";
import { Button, Container, Typography } from "@mui/material";

function App() {
  const [questions, setQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const fetchQuestions = () => {
    fetch("https://the-trivia-api.com/v2/questions?limit=5")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setScore(0);
        setAnsweredCount(0);
      });
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const allAnswered =
    answeredCount === questions.length && questions.length > 0;

  return (
    <Container>
      <Typography variant="h3">Trivia Game</Typography>

      <Typography variant="h6" style={{ marginTop: "10px" }}>
        Score: {score} / {questions.length}
      </Typography>
      <Typography>
        {answeredCount === questions.length && "Quiz Complete!"}
      </Typography>

      <Button
        variant="outlined"
        onClick={fetchQuestions}
        disabled={questions.length === 0}
        style={{ margin: "20px 0" }}
      >
        Generate New Questions
      </Button>

      {questions.map((q, index) => (
        <QuestionCard
          key={q.id || index + q.question.text}
          question={q}
          onAnswer={(isCorrect) => {
            setAnsweredCount((prev) => prev + 1);
            if (isCorrect) setScore((prev) => prev + 1);
          }}
        />
      ))}
    </Container>
  );
}

export default App;
