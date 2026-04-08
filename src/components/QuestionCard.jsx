import { useState } from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

function QuestionCard({ question, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [answers] = useState(() =>
    [...question.incorrectAnswers, question.correctAnswer].sort(
      () => Math.random() - 0.5
    )
  );

  const handleClick = (ans) => {
    if (selected !== null) return;

    setSelected(ans);

    const isCorrect = ans === question.correctAnswer;
    onAnswer(isCorrect);
  };

  return (
    <Card style={{ marginBottom: "30px", padding: "10px" }}>
      <CardContent>
        <Typography variant="h5" style={{ marginBottom: "15px" }}>
          {question.question.text}
        </Typography>

        <ul style={{ paddingLeft: "20px" }}>
          {answers.map((ans, idx) => {
            let background = "#e0e0e0";

            if (selected) {
              if (ans === question.correctAnswer) background = "#a5d6a7";
              else if (ans === selected) background = "#ef9a9a";
            }

            return (
              <li key={idx} style={{ marginBottom: "10px" }}>
                <Button
                  onClick={() => handleClick(ans)}
                  disabled={selected !== null}
                  style={{
                    backgroundColor: background,
                    color: "black",
                    borderRadius: "10px",
                    padding: "10px 20px",
                    textTransform: "none",
                  }}
                >
                  {ans}
                </Button>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

export default QuestionCard;
