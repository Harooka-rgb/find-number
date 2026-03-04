import React, { useState } from "react";
import { Card, Input, Button, Typography, Alert, Progress, Space } from "antd";
import { Target, RotateCcw, CheckCircle, XCircle } from "lucide-react";
import "antd/dist/reset.css";

const { Title, Text } = Typography;

const getRandomNumber = (): number => {
  return Math.floor(Math.random() * 100) + 1;
};

const MAX_ATTEMPTS = 7;

const App: React.FC = () => {
  const [secretNumber, setSecretNumber] = useState<number>(getRandomNumber());
  const [guess, setGuess] = useState<string>("");
  const [message, setMessage] = useState<string>("Введите число от 1 до 100");
  const [attempts, setAttempts] = useState<number>(MAX_ATTEMPTS);
  const [status, setStatus] = useState<"info" | "success" | "error">("info");
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  const handleGuess = () => {
    const numericGuess = Number(guess);

    if (!numericGuess || numericGuess < 1 || numericGuess > 100) {
      setMessage("Введите корректное число!");
      setStatus("error");
      return;
    }

    if (numericGuess === secretNumber) {
      setMessage("Вы угадали число!");
      setStatus("success");
      setIsGameOver(true);
      return;
    }

    if (attempts - 1 === 0) {
      setMessage(`Попытки закончились. Число было ${secretNumber}`);
      setStatus("error");
      setAttempts(0);
      setIsGameOver(true);
      return;
    }

    if (numericGuess > secretNumber) {
      setMessage("Загаданное число меньше");
    } else {
      setMessage("Загаданное число больше");
    }

    setStatus("info");
    setAttempts((prev) => prev - 1);
    setGuess("");
  };

  const restartGame = () => {
    setSecretNumber(getRandomNumber());
    setGuess("");
    setMessage("Введите число от 1 до 100");
    setAttempts(MAX_ATTEMPTS);
    setStatus("info");
    setIsGameOver(false);
  };

  const progressPercent = (attempts / MAX_ATTEMPTS) * 100;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
      }}
    >
      <Card
        style={{ width: 420 }}
        bordered
        hoverable
      >
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <Space align="center">
            <Target size={28} />
            <Title level={3} style={{ margin: 0 }}>
              Угадай число
            </Title>
          </Space>

          <Alert
            message={message}
            type={status}
            showIcon
            icon={
              status === "success" ? (
                <CheckCircle size={18} />
              ) : status === "error" ? (
                <XCircle size={18} />
              ) : (
                <Target size={18} />
              )
            }
          />

          <div>
            <Text>Осталось попыток: {attempts}</Text>
            <Progress percent={progressPercent} showInfo={false} />
          </div>

          {!isGameOver && (
            <Space direction="vertical" style={{ width: "100%" }}>
              <Input
                type="number"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Введите число"
              />
              <Button type="primary" block onClick={handleGuess}>
                Проверить
              </Button>
            </Space>
          )}

          {isGameOver && (
            <Button
              icon={<RotateCcw size={16} />}
              onClick={restartGame}
              block
            >
              Играть снова
            </Button>
          )}
        </Space>
      </Card>
    </div>
  );
};

export default App;