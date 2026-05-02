import React, { useState } from "react";

function StudentCard(props) {
  let studentsDetail = props.details;

  // let filterEntrolled=studentsDetail.filter((element)=>{
  //   return element.isActive==true;
  // })

  // console.log(filterEntrolled)

  const [selected, setSelected] = useState(true);
  console.log(selected);

  return (
    <>
      <ul className="card-list">
        {studentsDetail.map((element, index) => {
          return (
            <li key={index}>
              <div className="card">
                {element.isActive ? (
                  <p className="enroll">✅Enrolled</p>
                ) : (
                  <p className="alumini">🎓Alumini</p>
                )}

                <p className="student-name">{element.name}</p>
                <p className="age">Age : {element.age}</p>
                <p className="course">Course : {element.course}</p>
                <p className="id">Student ID : #{element.id}</p>
                <button
                  className="btn"
                  onClick={() => {
                    setSelected(!selected);
                  }}
                >
                  Select
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default StudentCard;
