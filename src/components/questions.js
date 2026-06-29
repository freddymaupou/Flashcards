import { useEffect, useState } from 'react'
import '../css/questions.css'

function Questions({question, answer, changeQuestion}){
    const [isShowed, setIsShowed] = useState(false);
    const [text, setText] = useState(question);
    const [hideText, setHideText] = useState("Show");

    function handleClick(){
        setIsShowed(!isShowed);
    }

    useEffect(() => {
        if(isShowed){
            setText(answer);
            setHideText("Hide");
        } else{
            setText(question);
            setHideText("Show");
        }
    }, [answer, isShowed, question])

    return (
        <div className="border-container">
            <div className='question-container'>
                <p className="question">
                    {text}
                </p>
            </div>
            <div className="btns-container">
                <div className='swap-question'>
                    <img src="./left_arrow.png" alt="Previous Question"/>
                    <button className="previous-btn" onClick={() => changeQuestion("-")}>
                        Previous
                    </button>
                </div>

                <button className="answer-btn" onClick={handleClick}>{hideText} Answer</button>

                <div className='swap-question'>
                    <button className="next-btn" onClick={() => changeQuestion("+")}>
                        Next
                    </button>
                    <img src="./right_arrow.png" alt="Next Question"/>
                </div>
            </div>
        </div>
    )
}

export {Questions}