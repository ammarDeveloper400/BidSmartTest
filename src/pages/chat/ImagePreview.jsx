import React from "react";

export default function ImagePreview({ src, alt = "preview" }) {
  return (
    <div className=" rounded-lg overflow-hidden shadow-sm">
      <img src={src} alt={alt} className="w-full h-auto object-contain" />
    </div>
  );
}
