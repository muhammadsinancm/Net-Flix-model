import React, { useEffect } from "react";
import "./Banner.css";
import { AxiosBanner } from "../../Axios";
import { api_key } from "../../constant/Constant";
import { useState } from "react";

function Banner() {
  const [video, setVideo] = useState("");
  const [car, setCars] = useState("");

  useEffect(() => {
      AxiosBanner.get(`planetary/apod?count=10&api_key=${api_key}`)
      .then((response) => {
        console.log(response.data);
        
        setVideo(response.data);
        const names = Math.floor(Math.random() * video.length);
        const name1 = video[names];
        setCars(name1);
      });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [video.length]);

  return (
    <div
       
      style={{ backgroundImage: `url(${car ? car.url : ""})`, cursor:"pointer" }}
      className="banner"
    >
      <div className="content">
        <h1 className="title">{car ? car.title : ""}</h1>
        <div className="banner_Buttons">
          <button className="button">play</button>
          <button className="button">My List</button>
        </div>
        <h1 className="discription">{car ? car.explanation : ""}</h1>
      </div>
      <div className="fade"></div>
    </div>
  );
}

export default Banner;
