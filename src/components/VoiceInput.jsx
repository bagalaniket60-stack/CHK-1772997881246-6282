import React, { useRef } from "react";
import { toast } from "react-toastify";

function VoiceInput({ value, setValue }) {
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error("Voice input is not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      toast.info("🎤 Recording started...");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setValue((prev) => prev + " " + transcript);
      toast.success("Voice converted to text");
    };

    recognition.onerror = () => {
      toast.error("Error recognizing speech");
    };

    recognition.onend = () => {
      toast.info("Recording stopped");
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <button
      type="button"
      onClick={startListening}
      style={{
        marginLeft: "8px",
        padding: "6px 10px",
        cursor: "pointer",
        borderRadius: "6px",
      }}
    >
      🎤
    </button>
  );
}

export default VoiceInput;