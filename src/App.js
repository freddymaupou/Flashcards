import { useState } from 'react';
import './App.css';
import { Progression } from './components/progression'
import { Questions } from './components/questions';
import QA from './qa.json'

function App() {
  const [questionNber, setQuestionNber] = useState(1);

  const maxQuestion = QA.questions.length;
  let questionPercentage = Math.round((questionNber/maxQuestion) * 100);

  const handleClick = (e) => {
    if(e === "-"){
      if(questionNber === 1){
        return;
      }
      setQuestionNber(questionNber - 1);
    } else {
      if(questionNber === maxQuestion){
        return;
      }
      setQuestionNber(questionNber + 1);
    }
  }

  return (
    <div className="container">
      <h1>Flash Cards</h1>
      <Progression percentage={questionPercentage} questionNumber={questionNber} totalQuestions={maxQuestion} />
      <div>
        <Questions question={QA.questions[questionNber - 1]} answer={QA.answers[questionNber - 1]} changeQuestion={handleClick}/>
      </div>
    </div>
  );
}

export default App;