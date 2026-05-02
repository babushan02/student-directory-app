import { useEffect } from "react";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import StudentList from "./components/StudentList";
import Home from "./pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./pages/About";
function App() {
  const students = [
    {
      id: 1,
      name: "Vaamatheevan Nilakshan",
      age: 22,
      course: "Information Technology",
      isActive: true,
    },
    {
      id: 2,
      name: "Mahendran Babushan",
      age: 20,
      course: "Information Technology",
      isActive: true,
    },
    {
      id: 3,
      name: "Pathmakaanthan Milojan",
      age: 25,
      course: "Engineering",
      isActive: false,
    },
    {
      id: 4,
      name: "Robinshan Vithushan",
      age: 22,
      course: "Information Technology",
      isActive: true,
    },
    {
      id: 5,
      name: "Pathmanaathan Akshayan",
      age: 24,
      course: "Business Management",
      isActive: false,
    },
    {
      id: 6,
      name: "Jeyaananthan Dinojan",
      age: 20,
      course: "Engineering",
      isActive: true,
    },
  ];
useEffect(()=>{
  console.log("Student Directory Loaded")
  document.title = `${students.length} Students | Directory`;

},[])
  return (
    <>
<BrowserRouter>
<Header/>
<Routes>
  <Route path="/" element={<Home  details={students}/>}/>
  <Route path="/about" element={<About />}/>
</Routes>

<Footer/>
</BrowserRouter>
     
    </>
  );
}

export default App;
//  <Header />
//       <div className="center">

//         <Home/>
//         {/* <h1>itz babuz</h1> */}
//       />
//         {/* <StudentList  details={students}/> */}


        
//       </div>
//       <Footer />