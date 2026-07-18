import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loadJSON, formatDuration } from "../utils/storage";
import { getClearTopicExplanation } from "../utils/explanations";
import { useProgress } from "../context/ProgressContext";
import { ACTIVE_QUIZ_KEY } from "./QuizSetup";
import "./Quiz.css";

export default function Quiz() {
  const navigate = useNavigate();
  const { recordQuizResult } = useProgress();
  const [quiz, setQuiz] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [remaining, setRemaining] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const submittedRef = useRef(false);

  useEffect(() => {
    const data = loadJSON(ACTIVE_QUIZ_KEY, null);
    if (!data?.questions?.length) {
      navigate("/quiz-setup", { replace: true });
      return;
    }
    setQuiz(data);
    setRemaining(data.timeLimitSec);
  }, [navigate]);

  const finishQuiz = useCallback(() => {
    if (!quiz || submittedRef.current) return;
    submittedRef.current = true;
    const analysis = quiz.questions.map((q) => {
      const selected = answers[q.id];
      const unanswered = selected === undefined || selected === null;
      const isCorrect = !unanswered && selected === q.correctIndex;
      return {
        question: q,
        selectedIndex: unanswered ? null : selected,
        isCorrect,
        unanswered,
      };
    });

    const correct = analysis.filter((a) => a.isCorrect).length;
    const unanswered = analysis.filter((a) => a.unanswered).length;
    const wrong = analysis.length - correct - unanswered;
    const timeTaken = Math.max(0, quiz.timeLimitSec - remaining);

    const resultPayload = {
      name: quiz.name,
      subjectId: quiz.subjectId,
      total: quiz.questions.length,
      correct,
      wrong,
      unanswered,
      timeTaken,
      analysis,
      isDaily: !!quiz.isDaily,
    };

    const { quizId, newlyEarned, pointsGained } = recordQuizResult(resultPayload);
    localStorage.removeItem(ACTIVE_QUIZ_KEY);

    navigate(`/result/${quizId}`, {
      state: {
        result: {
          ...resultPayload,
          id: quizId,
          accuracy: (correct / quiz.questions.length) * 100,
        },
        newlyEarned,
        pointsGained,
      },
      replace: true,
    });
  }, [quiz, answers, remaining, recordQuizResult, navigate]);

  useEffect(() => {
    if (!quiz) return;
    const tick = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(tick);
          return 0;
        }
        return r - 1;
      });
      setElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(tick);
  }, [quiz]);

  useEffect(() => {
    if (quiz && remaining === 0 && elapsed > 0) {
      finishQuiz();
    }
  }, [remaining, quiz, elapsed, finishQuiz]);

  if (!quiz) {
    return (
      <div className="page">
        <div className="container">Loading quiz…</div>
      </div>
    );
  }

  const question = quiz.questions[index];
  const total = quiz.questions.length;
  const selected = answers[question.id];
  const hasAnswered = selected !== undefined;
  const isCorrect = hasAnswered && selected === question.correctIndex;
  const progressPct = ((index + 1) / total) * 100;
  const topicHelp = hasAnswered && !isCorrect ? getClearTopicExplanation(question) : null;

  const selectOption = (optIndex) => {
    setAnswers((a) => ({ ...a, [question.id]: optIndex }));
  };

  const clearAnswer = () => {
    setAnswers((a) => {
      const next = { ...a };
      delete next[question.id];
      return next;
    });
  };

  const toggleMark = () => {
    setMarked((m) => ({ ...m, [question.id]: !m[question.id] }));
  };

  return (
    <div className="page quiz-page">
      <div className="container quiz-layout">
        <header className="quiz-top">
          <div>
            <p className="quiz-name">{quiz.name}</p>
            <p className="quiz-meta">
              Question {index + 1} of {total}
              {marked[question.id] && <span className="mark-tag"> Marked</span>}
            </p>
          </div>
          <div className={`quiz-timer ${remaining < 60 ? "urgent" : ""}`}>
            {formatDuration(remaining)}
          </div>
        </header>

        <div className="quiz-progress-track">
          <div className="quiz-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <article className="quiz-card">
          <div className="quiz-q-meta">
            <span className={`tag tag-${question.difficulty.toLowerCase()}`}>
              {question.difficulty}
            </span>
          </div>
          <h2 className="quiz-question">{question.text}</h2>
          <div className="options">
            {question.options.map((opt, i) => {
              let extra = "";
              if (hasAnswered) {
                if (i === question.correctIndex) extra = "reveal-correct";
                else if (i === selected && !isCorrect) extra = "reveal-wrong";
              }
              return (
                <button
                  key={opt}
                  type="button"
                  className={`option-btn ${selected === i ? "selected" : ""} ${extra}`}
                  onClick={() => selectOption(i)}
                >
                  <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {hasAnswered && isCorrect && (
            <div className="answer-feedback ok animate-fade-up">
              <p className="feedback-title">Correct</p>
              <p>{question.explanation}</p>
            </div>
          )}

          {topicHelp && (
            <div className="answer-feedback wrong animate-fade-up">
              <p className="feedback-title">Incorrect — let&apos;s clear this topic</p>
              <p className="feedback-correct">
                Correct answer: <strong>{topicHelp.correct}</strong>
              </p>
              <p className="feedback-meta">{topicHelp.subtitle}</p>
              <h3 className="topic-title">{topicHelp.title}</h3>
              <p className="topic-body">{topicHelp.body}</p>
            </div>
          )}
        </article>

        <div className="quiz-nav">
          <button
            type="button"
            className="btn btn-ghost"
            disabled={index === 0}
            onClick={() => setIndex((i) => i - 1)}
          >
            Previous
          </button>
          <button type="button" className="btn btn-ghost" onClick={toggleMark}>
            {marked[question.id] ? "Unmark" : "Mark for review"}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={clearAnswer}
            disabled={selected === undefined}
          >
            Clear
          </button>
          {index < total - 1 && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIndex((i) => i + 1)}
            >
              Next
            </button>
          )}
          <button
            type="button"
            className="btn btn-accent"
            onClick={() => setShowConfirm(true)}
          >
            Submit Quiz
          </button>
        </div>

        <div className="palette">
          {quiz.questions.map((q, i) => (
            <button
              key={q.id}
              type="button"
              className={`palette-dot ${i === index ? "current" : ""} ${
                answers[q.id] !== undefined ? "answered" : ""
              } ${marked[q.id] ? "marked" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Question ${i + 1}`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <p style={{ marginTop: "1rem", textAlign: "center" }}>
          <Link to="/dashboard">Exit to dashboard</Link>
        </p>
      </div>

      {showConfirm && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Submit quiz?</h3>
            <p>
              You have answered {Object.keys(answers).length} of {total} questions.
              You cannot change answers after submitting.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button type="button" className="btn btn-accent" onClick={finishQuiz}>
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
