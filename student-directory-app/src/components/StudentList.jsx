import React from 'react'
import StudentCard from './StudentCard'

function StudentList(props) {

    // let {details}=props;
    // console.log(details)

    console.log(props.details)
  return (
    <div>
      <StudentCard details={props.details}/>
    </div>
  )
}

export default StudentList
