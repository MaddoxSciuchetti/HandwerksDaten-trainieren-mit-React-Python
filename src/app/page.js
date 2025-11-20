'use client'

import React, { useState, useEffect} from "react";
import "./globals.css";
import Greeting from "./components/Greeting";

function App() {

  const [data, setdata] = useState({
    image_url:"",
  });
  //Fetching data and displaying the image
  const Fetchdata = () => {
    fetch("http://127.0.0.1:5000/data")
    .then((res) =>res.json())
    .then((data) => {
        setdata({image_url: data.image_url});
      });
  };
  //?
  useEffect(() => {
    Fetchdata();
  }, []);
  // calling again - for when the button is being clicked
  const handleClick= () => {
    Fetchdata();
  };

  // POST request to api endpoint
async function sendFormData(formData) {
  await fetch('http://127.0.0.1:5000/get_user_info', {
    method: 'POST',
    body: formData,
  })
  .then((response) => response.json())
  .then((response) => console.log(response))
}

async function handleSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const objekt = form.objekt.value;
  const funktion = form.funktion.value;
  const confidence = form.confidence.value;
  const beschreibung = form.beschreibung.value;
  const beschreibung_1 = form.beschreibung_1.value;
  const umgebung = form.umgebung.value;
  const gewerk = form.gewerk.value;

  let formData = new FormData()
  formData.append('objekt', objekt)
  formData.append('funktion', funktion)
  formData.append('confidence', confidence)
  formData.append("beschreibung", beschreibung)
  formData.append("beschreibung_1", beschreibung_1)
  formData.append("umgebung", umgebung)
  formData.append("gewerk", gewerk)
  formData.append("image", data.image_url)


  document.getElementById("1").value = "";
  document.getElementById("2").value="";
  document.getElementById("3").value="";
  document.getElementById("4").value="";
  document.getElementById("5").value="";
  
  const thankYou = document.getElementById("thankYou")
  thankYou.classList.toggle("thankyou")


  await sendFormData(formData);
}

//component function
function Register() {
  console.log('Register Page')
}


  //This is the jsx returning html elemnts
  return (
    
    
    <div className="App">
      <header className="App-header">
        <h1>Train your Data</h1>
        
        {/*Calling a data */}
        
      </header>

      <div className="grid-container-element" id='main_container'>

        <div className="grid-child-element purple">
          
          {data.image_url && <img src={data.image_url} alt="Fetched" />}
          <button onClick={Fetchdata}>Nächstes Bild</button>
        </div>


        <div className="grid-chilld-element green">
          <form id="contact "name="contact-form" onSubmit={handleSubmit}>
          {/* Eventuell noch Objekt oder Situation */}
            <div className="inputs">
              <input id="1"name='objekt' className='register_input' placeholder="Was ist das Objekt?"></input>
              <input id="2"name='funktion' className='register_input' placeholder="Wofür wird es benutzt?"></input>
              <input id="3"name='confidence' className='register_input' placeholder="Sicherheit 1-10"></input>
              <input id="4"name="beschreibung" className="register_input" placeholder="Kurze Beschreibung"/>
              <input id="5"name="beschreibung_1" className="register_input" placeholder="Lange Beschreibung"/>
            </div>
          
            <div className="selects">
              <select name="umgebung">
                <option value="Rohbau">Rohbau</option>
                <option value="Kunde">Kunde</option>
                <option value="Warenhändler">Warenhändler</option>
              </select>

              <select name="gewerk">
                <option value="Heizung">Heizung</option>
                <option value="Sanitär">Sanitär</option>
                <option value="Lüftung">Lüftung</option>
              </select>
            </div>
            <div>
              <button className='input_button' >Daten senden</button>
              <div className="thankyou" id="thankYou">Data Submitted</div>

              <h1 id="confirmation"></h1>
              {/*<input className='input_button' type='submit'></input> */}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;



