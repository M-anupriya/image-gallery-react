import React from "react";
import Gallery from "./components/Gallery";
import images from "./data/images";
import "./App.css";

function App() {
  return (
    <>
      <header className="header">
        <h1>  Image Gallery the version of images</h1>
      </header>
      <main className="container">
        <Gallery images={images} />
      </main>
    </>
  );
}

export default App;