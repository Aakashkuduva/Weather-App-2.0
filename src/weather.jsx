import { useState } from "react";
import bgimg from "./asset/w.jpg";
import axios from "axios";

function Weather() {
  
  const [city,setcity] = useState("")
  const [citylist,setcitylist] = useState()
  const [temp,setTemp] = useState()
  const [description,setdescription] = useState()
  const  [weather,setweather] = useState()

  
  function handlecity(event)
  {
    setcity(event.target.value)
  }
  
  
  function getreport ()
  {
    if(city === "")
    {
        alert("Enter the city name")
    }
    var report = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=78f357cf78b7219fecc3cacb52286920`)
    report.then(function(success)
{
    console.log(success)
    setcitylist(success.data.name)
    setweather(success.data.weather[0].main)
    setTemp(success.data.main.temp)
    setdescription(success.data.weather[0].description)
    setcity("")
})

  }
  
    return (
    <div
      className="h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgimg})` }}
    >
      {/* Overlay for dark effect (optional) */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center space-y-5">
        <div>
          <h1 className="text-4xl font-bold">Weather Report</h1>
          <p className="text-lg">I can give you a weather report about your city!</p>
        </div>

        <div className="space-y-3">
          <input value={city} onChange={handlecity}
            type="text"
            placeholder="Enter City"
            className="px-4 py-2 rounded-md text-black bg-transparent border text-white"/>
          <br />
          <button onClick={getreport} className="px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-800 transition">
            Get Report
          </button>
        </div>

        <div className="space-y-1">
          <p className="text-2xl font-medium">City: {citylist}</p>
          <p  className="text-2xl font-medium">Weather:{weather}</p>
          <p  className="text-2xl font-medium">Temperature:{temp}</p>
          <p  className="text-2xl font-medium">Description: {description}</p>
        </div>
      </div>
    </div>
  );
}

export default Weather;
