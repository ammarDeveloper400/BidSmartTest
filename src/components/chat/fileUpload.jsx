/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { MdOutlineFileUpload } from "react-icons/md";

const FileUpload = ({ files }) => {
  const MAX_FILE_SIZE = 45 * 1024 * 1024; // 24 MB
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  useEffect(() => {
    if (file) {
      files(file); 
    }
  }, [file]);

  const validateFile = (uploadedFile) => {
    if (uploadedFile.type !== "application/pdf") {
      alert("Only PDF files are allowed.");
      return false;
    }

    if (uploadedFile.size > MAX_FILE_SIZE) {
      alert("File size exceeds 24MB limit.");
      return false;
    }

    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleFileChange = (e) => {
    const uploaded = e.target.files?.[0];
    if (uploaded && validateFile(uploaded)) {
      setFile(uploaded);
    } else {
      e.target.value = "";
    }
  };

  return (
    <div className="w-full">
      <div>
        <p className="text-[14px] dark:text-white mb-4 leading-5">
          Upload your blueprint for Estimate (PDF only, max 24MB):
        </p>
      </div>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`transition-all duration-200 h-40 border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer 
        ${isDragging ? "border-[#555]" : "border-[#8F8F8F]"}`}
      >
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="flex gap-4 items-center justify-center text-center cursor-pointer"
        >
          <MdOutlineFileUpload size={24} color="#8F8F8F" />
          <p className="text-black opacity-50 dark:text-white leading-1.5 text-[12px]">
            Drag and drop your PDF or click to upload
          </p>
        </label>
      </div>
    </div>
  );
};

export default FileUpload;
