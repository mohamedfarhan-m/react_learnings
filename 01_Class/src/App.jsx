
import Card from "./components/card"
const App = () => {
  const students = [
  {
    id: 1,
    name: "Ayaan Khan",
    age: 20,
    course: "Computer Science",
    image: "https://randomuser.me/api/portraits/men/11.jpg"
  },
  {
    id: 2,
    name: "Riya Sharma",
    age: 19,
    course: "Information Technology",
    image: "https://randomuser.me/api/portraits/women/21.jpg"
  },
  {
    id: 3,
    name: "Kabir Malik",
    age: 21,
    course: "Electronics",
    image: "https://randomuser.me/api/portraits/men/31.jpg"
  },
  {
    id: 4,
    name: "Sana Fatima",
    age: 18,
    course: "Biotechnology",
    image: "https://randomuser.me/api/portraits/women/41.jpg"
  },
  {
    id: 5,
    name: "Mohit Verma",
    age: 22,
    course: "Mechanical Engineering",
    image: "https://randomuser.me/api/portraits/men/51.jpg"
  },
  {
    id: 6,
    name: "Zara Sheikh",
    age: 19,
    course: "Computer Science",
    image: "https://randomuser.me/api/portraits/women/61.jpg"
  },
  {
    id: 7,
    name: "Arjun Mehta",
    age: 21,
    course: "Civil Engineering",
    image: "https://randomuser.me/api/portraits/men/22.jpg"
  },
  {
    id: 8,
    name: "Neha Raj",
    age: 20,
    course: "Psychology",
    image: "https://randomuser.me/api/portraits/women/51.jpg"
  },
  {
    id: 9,
    name: "Kabir Singh",
    age: 22,
    course: "Business Administration",
    image: "https://randomuser.me/api/portraits/men/61.jpg"
  },
  {
    id: 10,
    name: "Aarohi Nair",
    age: 18,
    course: "Fashion Design",
    image: "https://randomuser.me/api/portraits/women/71.jpg"
  }
];
    console.log(students)
 
  return (
    <div className="divmain"> 
    {students.map(function(elem){
      return <Card id={elem.id} sname={elem.name} age={elem.age} dept={elem.course} img={elem.image}/>
    })}

</div> 
  )
}

export default App
