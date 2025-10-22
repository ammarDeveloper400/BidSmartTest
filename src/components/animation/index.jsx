/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";

export default function TypingWelcome({
  customText = "Weelcome to the ConstructIQ.",
  startChatting,
}) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayedText("");

    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + customText.charAt(index));
      index++;
      if (index >= customText.length) {
        clearInterval(interval);
        startChatting();
      }
    }, 150);

    return () => clearInterval(interval);
  }, [customText]);

  return (
    <>
      <p className="dark:text-white font-bold text-4xl text-center" style={{ lineHeight: "41px" }}>
        {displayedText}
      </p>
      <p className="dark:text-white/50 font-semibold mt-2 text-md  text-center">
        How may I assist you today with your construction needs?
      </p>
    </>
  );
}
