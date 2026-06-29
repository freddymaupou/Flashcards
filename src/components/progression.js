import "../css/progression.css";

function Progression({percentage, questionNumber, totalQuestions}){
    return (
        <div className="progression-container">
            <p className="progression-number">
                {questionNumber} of {totalQuestions}
            </p>
            <div className="completion-container" style={{width: (percentage * 490) / 100 + "px"}}>
                <p className="progression-percentage">
                    {percentage}%
                </p>
            </div>
        </div>
    )
}

export { Progression };