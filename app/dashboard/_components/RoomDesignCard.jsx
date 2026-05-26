"use client";

import React from "react";
import ReactBeforeSliderComponent from "react-before-after-slider-component";
import "react-before-after-slider-component/dist/build.css";

function RoomDesignCard({ room }) {
  return (
    <div className="shadow-md rounded-lg overflow-hidden">
      <ReactBeforeSliderComponent
        firstImage={{
          imageUrl: room.aiImage,
        }}
        secondImage={{
          imageUrl: room.orgImage,
        }}
      />

      <div className="p-3">
        <p>🏠 Room Type: {room.roomType}</p>
        <p>🎨 Design Type: {room.designType}</p>
      </div>
    </div>
  );
}

export default RoomDesignCard;