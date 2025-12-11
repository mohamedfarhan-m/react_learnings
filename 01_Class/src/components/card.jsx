import React from 'react'

const Card = (props) => {
  return (
    <div className="parent">
        <div className="card">
            <img src={props.img} alt="broken_image" />
            <h4>Roll No: {props.id}</h4>
            <h2>Name: {props.sname}</h2>
            <p>Dept: {props.dept}</p>
            <h5> Age: {props.age}</h5>
            <button>View Profile</button>
        </div>
      
    </div>
        

  )
}

export default Card
