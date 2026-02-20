import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import Navbar from "../components/navbar";
import "./dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="sidebar-container">
        <Sidebar />

        <div className="main-container">
          <div className="section-header">
            <div className="section-title-group">
              <h2 className="section-title">Latest Released</h2>
              <p className="section-subtitle">
                All your tasks released recently
              </p>
            </div>
            <div className="section-arrows">
              <button className="arrow-btn">{"<"}</button>
              <button className="arrow-btn">{">"}</button>
            </div>
          </div>

          <div className="task-cards">
            <TaskCard
              course="DSA - C"
              type="Quiz"
              title="Mean, Expected value, Linearity of Expectation, Variance, Standerd..."
              deadline="Feb 21st 2026, 12:35 pm"
              dueText="due in 10 hours"
              multiplier="2x"
              points="0/18"
            />
            <TaskCard
              course="DSA - C"
              type="Post Class"
              title="Object Oriented Programming, Python OOPs, Python Attributes..."
              deadline="Feb 21st 2026, 5:35 pm"
              dueText="due in 13 hours"
              multiplier="2x"
              points="0/100"
            />
            <TaskCard
              course="DSA - C"
              type="AI Mock Interview"
              title="DSA Mock AI Interview"
              deadline="Feb 26th 2026, 6:00 pm"
              duration="45 minutes"
              buttonText="Attempt"
            />
            <TaskCard
              course="WAP - C"
              type="Post Class"
              title="Data Fetching using JavaScript, Introduction to API & methods,..."
              deadline="Feb 24th 2026, 5:35 pm"
              multiplier="2x"
              points="0/40"
              solved="0 / 1 Solved"
              buttonText="Solve"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
