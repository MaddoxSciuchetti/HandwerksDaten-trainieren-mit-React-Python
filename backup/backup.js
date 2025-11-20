'use client'


import React, { useState, useEffect} from "react";
import "./globals.css";



function App() {



  const [data, setdata] = useState({
    image_url:"",
  });

  useEffect (() => {
    fetch("http://127.0.0.1:5000/data").then((res) =>
      res.json().then((data) => {
        setdata({
          image_url: data.image_url
        });
      })
    );
  }, []);
  
  return (
    
    <div className="App">
      <header className="App-header">
        <h1>React and flask</h1>
        {/*Calling a data */}
        <p>{data.image_url}</p>
      </header>
      </div>
  

  );


}
export default App;