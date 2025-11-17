import React from "react";
import Details from "./detail";
import contacts from "../contacts";

function Card(props) {
  return (
    <div className="card">
      <div className="top">
        <p classNames="info">{props.id}</p>
        {/* <Details detailInfo={props.id} /> */}
        <h2 className="name">{props.name}</h2>
        <img className="circle-img" src={props.img} alt="avatar_img" />
      </div>
      <div className="bottom">
        {/* <p className="info">{props.tel}</p>
        <p className="info">{props.email}</p> */}
        <Details detailInfo={props.tel} />
        <Details detailInfo={props.email} />
        {/* <Details detailInfo={props.id} /> */}
      </div>
    </div>
  );
}

export default Card;
