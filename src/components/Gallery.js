import React from "react";
import ImageCard from "./imagecard";

function Gallery({ images }) {
  return (
    <section className="gallery">
      {images.map((image) => (
        <ImageCard
          key={image.id}
          url={image.url}
          title={image.title}
          description={image.description}
        ></ImageCard>
      ))}
    </section>
  );
}

export default Gallery;