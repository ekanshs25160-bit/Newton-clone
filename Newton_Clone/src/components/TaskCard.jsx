import React from "react";
import "./taskcard.css";
import {DocumentTextIcon,SparklesIcon,ClockIcon,QuestionMarkCircleIcon,} from "@heroicons/react/24/outline";
import { BoltIcon } from "@heroicons/react/24/solid";

function TaskCard({course,type,title,deadline,dueText,multiplier,points,duration,solved,buttonText,}) {
  const getTypeIcon = () => {
    switch (type) {
      case "AI Mock Interview":
        return <SparklesIcon width={16} />;
      case "Quiz":
        return <QuestionMarkCircleIcon width={16} />;
      case "Post Class":
        return <DocumentTextIcon width={16} />;
      default:
        return <DocumentTextIcon width={16} />;
    }
  };

  return (
    <div className={`taskcard ${dueText ? "due-soon" : "normal-border"}`}>
      {course && (
        <div className="taskcard-header">
          <span className="taskcard-course">{course}</span>
        </div>
      )}

      <div className="taskcard-body">
        <div className="taskcard-meta">
          <div className="taskcard-type">
            <span className="taskcard-icon">{getTypeIcon()}</span>
            <span className="taskcard-type-text">{type}</span>
          </div>
          {dueText && <div className="taskcard-due">{dueText}</div>}
        </div>

        <h3 className="taskcard-title">{title}</h3>

        <p className="taskcard-deadline">Deadline is {deadline}</p>

        <div className="taskcard-footer">
          <div className="taskcard-stats">
            {multiplier && (
              <span className="taskcard-multiplier">{multiplier}</span>
            )}
            {points && (
              <span className="taskcard-points">
                <BoltIcon width={16} />
                {points}
              </span>
            )}
            {duration && (
              <span className="taskcard-duration">
                <ClockIcon width={16} />
                {duration}
              </span>
            )}
            {solved && <span className="taskcard-solved">{solved}</span>}
          </div>
          {buttonText && (
            <button className="taskcard-button">{buttonText}</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
