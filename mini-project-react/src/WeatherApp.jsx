import { useState } from "react";
import InfoBox from "./InfoBox";
import Weather from "./Weather";

export default function WeatherApp(){
    const[weatherInfo,setWeatherInfo]=useState(
         {
            city:"Delhi",
        feelslike:24.84,
     Weather:"haze",
        temp: 301.2,
        tempMin: 301.2,
        tempMax:25.05,
    });
    let updateInfo=(result)=>{
setWeatherInfo(result);
    }


    return(
        <>
        <h2>Weather App </h2>
        <Weather updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
        </>
    );
}