'use client'


import React, { useState, useEffect} from "react";


function Fun() {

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

  let secret = data.image_url
  return <img src={secret}/>
}

export default Fun;