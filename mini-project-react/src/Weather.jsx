import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import "./Weather.css";
function Weather({updateInfo}){
    let API_URL="https://api.openweathermap.org/data/2.5/weather";
    let API_KEY ="b9ed82ab1e054d5dbb792eed5ba237bb";
    let getResponse=async()=>{
     let response=   await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metrics`);
let jsonresponse=await response.json();
console.log(jsonresponse);
 let result={
    city:city,
        temp: jsonresponse.main.temp,
        Pressure: jsonresponse.main.pressure,
     Humidity: jsonresponse.main.humidity,
     tempMax: jsonresponse.main.temp_Max,
     tempMin: jsonresponse.main.temp_min

    }
 console.log(result);
 return result;
    };
   
    let[city,setCity]=useState("");
   let onchangeHandler=(event)=>{
setCity(event.target.value);
    }
    let onchangeSubmit=async(event)=>{
        event.preventDefault();
console.log(city);
setCity("");
let info=await getResponse();
updateInfo(info);
    }


  return(
  <div className='SearchBox'>
   
    <form onSubmit={onchangeSubmit}>
              <TextField id="City" label="City-Name" variant="outlined" required value={city} onChange={onchangeHandler}/>
      <br></br><br></br>
 <Button variant="contained" type="Submit">Search</Button>
    </form>


    </div>
    ) ; 
}
export default Weather
