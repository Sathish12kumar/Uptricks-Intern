import React from "react";
import YouTube from "react-youtube";

const ViedoFile = () => {
  function called() {
    console.log("viedo end");
  }
  return (
    <div className="viedoFile">
      <YouTube
        id="vB7Y2wcBAZw"
        videoId="vB7Y2wcBAZw"
        onEnd={called}
        opts={{
          height: 700,
          width: 1100,
          playerVars: {
            modestbranding: 0,
          },
        }}
      />
    </div>
  );
};

export default ViedoFile;
