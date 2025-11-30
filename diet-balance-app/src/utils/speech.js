// src/utils/speech.js

// speak text
export const speak = (text) => {
  if (!window.speechSynthesis) {
    alert("Speech Synthesis not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel(); // stop previous

  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 1;
  utter.pitch = 1;
  utter.volume = 1;
  window.speechSynthesis.speak(utter);
};

// OPTIONAL: stop speaking (used in dashboard / food guide)
export const stopSpeaking = () => {
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }
};
