"use client";

import React, { useState } from "react";
import Image from "next/image";

function DesignType({ selectedDesignType }) {
  const designs = [
    {
      name: "Americana",
      image: "/americana.jpg",
    },
    {
      name: "Farmhouse",
      image: "/farmhouse.jpg",
    },
    {
      name: "Bohemian",
      image: "/bohemian.jpg",
    },
    {
      name: "Maximalist",
      image: "/maximalist.jpg",
    },
    {
      name: "Neo-industrial",
      image: "/neo-industrial.jpg",
    },
    {
      name: "Scandinavian",
      image: "/scandinavian.jpg",
    },
    {
      name: "Minimalist",
      image: "/minimalist.jpg",
    },
    {
      name: "Traditional",
      image: "/traditional.jpg",
    },
  ];

  const [selectedOption, setSelectedOption] = useState();

  return (
    <div className="mt-5">
      <label>Select Interior Design Type</label>

      <div className="grid grid-cols-4 gap-4 mt-3">
        {designs.map((design, index) => (
          <div
            key={index}
            onClick={() => {
              setSelectedOption(design.name);
              selectedDesignType(design.name);
            }}
            className="cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div
              className={`aspect-square w-full relative overflow-hidden rounded-lg ${
                selectedOption === design.name ? "ring-4 ring-blue-500" : ""
              }`}
            >
              <Image
                src={design.image}
                alt={design.name}
                fill
                className="object-cover"
              />
            </div>

            <h2 className="text-center mt-2 font-medium">{design.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DesignType;