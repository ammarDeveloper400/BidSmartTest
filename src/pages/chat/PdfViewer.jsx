import React, { useEffect, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

// ✅ Fix for Vite: set the worker path manually
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

/** helper: convert base64 -> Uint8Array */
function base64ToUint8Array(b64) {
  const prefixIndex = b64.indexOf("base64,");
  const clean = prefixIndex !== -1 ? b64.slice(prefixIndex + 7) : b64;
  const binary = atob(clean);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export default function PdfViewerThumbnail({ responseData }) {
  const [thumbnailUrl, setThumbnailUrl] = useState(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState(null);
  console.log('responseData',responseData)

  useEffect(() => {
    if (!responseData?.downloadURL && !responseData?.download_url) return;


    const pdfBytes = base64ToUint8Array(responseData.downloadURL || responseData?.download_url );
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(blob);
    setPdfBlobUrl(blobUrl);

    const loadPdf = async () => {
      try {
        const pdf = await pdfjsLib.getDocument({ data: pdfBytes }).promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        await page.render({ canvasContext: ctx, viewport }).promise;
        const imgUrl = canvas.toDataURL("image/png");
        setThumbnailUrl(imgUrl);
      } catch (error) {
        console.error("Error rendering PDF first page:", error);
      }
    };

    loadPdf();

    return () => {
      URL.revokeObjectURL(blobUrl);
    };
  }, [responseData]);

  if (!responseData?.downloadURL && !responseData?.download_url) {
    return <p className="text-gray-500">No PDF content available</p>;
  }

  return (
    <div className="space-y-4">
      {/* Buttons */}
      <div className="flex flex-wrap gap-3">
        <p
          type="button"
          onClick={() => window.open(pdfBlobUrl, "_blank")}
          className="cursor-pointer text-[#5CA9FF] hover:text-white/50 text-[14px] transition"
        >
            Preview
        </p>

        <a
          href={pdfBlobUrl}
          download={responseData.filename || "report.pdf"}
          className="cursor-pointer text-[#5CA9FF] hover:text-white/50 text-[14px] transition"
        >
          Download
        </a>
      </div>

      {/* First page thumbnail */}
      {thumbnailUrl ? (
        <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm md:w-[250px]">
          <img
            src={thumbnailUrl}
            alt="PDF First Page Preview"
            className="w-full max-w-lg object-contain"
          />
        </div>
      ) : (
        <p className="text-gray-400 text-sm">Generating preview...</p>
      )}
    </div>
  );
}
