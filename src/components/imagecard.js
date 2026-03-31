import React from "react";

function ImageCard({ url, title, description }) {
  return (
    <div className="card">
      <div className="img-box">
        <img src={url} alt={title} loading="lazy" />
      </div>
      <div className="info">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default ImageCard;