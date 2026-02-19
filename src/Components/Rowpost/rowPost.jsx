import React, { useEffect, useState } from "react";
import "./rowPost.css";
import Axios from "../../Axios";
import { PIXEL_API_KEY } from "../../constant/Constant";
// import ReactPlayer from "react-player";

function RowPost(props) {
  const [vides, setVideos] = useState([]);
  // const [ids, setId] = useState([]);
  // const [videoId, setVideoId] = useState(null);

  // const videoUrl = videoId?.video_files?.[0]?.link;

  useEffect(() => {
    Axios.get(props.URL, {
      headers: {
        Authorization: PIXEL_API_KEY,
      },
    }).then((response) => {
      console.log(response.data.photos);
      console.log('pixelsssssssssssssssssssssssssss');
      
      setVideos(response.data.photos);
    });
  }, [props.URL]);
  console.log(vides);
  

  // const ImgCLick = () => {
  //   Axios.get(`https://api.pexels.com/videos/search?query=car&per_page=200`, {
  //     headers: {
  //       Authorization: PIXEL_API_KEY,
  //     },
  //   }).then((res) => {
  //     const IDS = res.data.videos !== 0 ? res.data.videos : [];
  //     setId(IDS);
  //   });
  // };

  // const videoTesting = (arrays) => {
  //   console.log("testing");
  //   setVideoId(arrays);
  // };

  // useEffect(() => {
  //   const names = Math.floor(Math.random() * ids.length);
  //   let constant = ids[names];

  //   console.log("workking");
  //   console.log(ids[names]);
  //   console.log(videoId);

  //   console.log("gooooooood");
  //   console.log(ids);
  //   console.log("gooooooood");
  //   return videoTesting(constant);
  // }, [ids, videoId]);

  return (
    <div className="row">
      <h2
        className={
          props.size === "first"
            ? "title"
            : props.size === "last"
            ? "title1"
            : "title2"
        }
      >
        {props.title}
      </h2>
      <div className="posters">
        {vides.map((obj) => {
          console.log(obj);

          return (
            <img
              onClick={() => {
                // ImgCLick();
              }}
              className={
                props.size === "first"
                  ? "poster"
                  : props.size === "last"
                  ? "secondPoster"
                  : "lastPoster"
              }
              src={obj.src.medium}
              alt=""
            />
          );
        })}
      </div>

      {/* {
        
      videoUrl && (
        <ReactPlayer src={videoUrl} controls width="100%" height="300px" />
      )} */}
    </div>
  );
}

export default RowPost;
