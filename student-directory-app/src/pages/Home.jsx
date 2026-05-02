import React from "react";
import StudentList from "../components/StudentList";

function Home(props) {


  return (
    <div className="container">
      <div className="s-d">
        <h2>Student Directory</h2>
        <h4>Showing {props.details.length} students</h4>
      </div>

      <div className="bar">
        <div className="search-bar">
          <input
            type="text"
            name="search"
            id="search"
            placeholder="search by name...."
          />
        </div>
        <div className="button">
          <button className="btn-all">All</button>
          <button className="btn-en">Enrolled</button>
          <button className="btn-alu">Alumini</button>
        </div>
       
      </div>
         <StudentList details={props.details} />
    </div>
  );
}

export default Home;
