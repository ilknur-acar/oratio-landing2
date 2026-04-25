"use client";

import { useRef, useState } from "react";
import Timer from "@/components/timer";

export default function Recorder({ onStop }) {
  const [recording, setRecording] = useState(false);
  const [micError, setMicError] = useState("");
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    setMicError("");
    chunksRef.current = [];

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      setMicError(
        err.name === "NotAllowedError" || err.name === "PermissionDeniedError"
          ? "Please allow microphone access to continue."
          : "Could not start recording. Please try again."
      );
      return;
    }

    const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
      ? "audio/webm;codecs=opus"
      : "audio/webm";

    const recorder = new MediaRecorder(stream, { mimeType });

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunksRef.current, { type: mimeType });
      onStop(blob, mimeType);
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  if (micError) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "var(--color-border)", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="var(--color-text-muted)">
            <path d="M12 1a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4zm-1 17.93V21h2v-2.07A8.001 8.001 0 0 0 20 11h-2a6 6 0 0 1-12 0H4a8.001 8.001 0 0 0 7 7.93z" />
          </svg>
        </div>
        <p style={{ fontSize: 14, color: "var(--color-text-muted)", textAlign: "center", maxWidth: 280 }}>
          {micError}
        </p>
        <button onClick={() => setMicError("")} style={outlineBtn}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      {/* Mic circle */}
      <div style={{ position: "relative" }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: recording ? "rgba(0,153,204,0.08)" : "var(--color-border)",
          border: recording ? "2px solid var(--color-brand-cyan)" : "2px solid transparent",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "border-color 0.2s, background 0.2s",
        }}
          className={recording ? "app-mic-pulse" : ""}
        >
          <svg width="32" height="32" viewBox="0 0 24 24"
            fill={recording ? "var(--color-brand-cyan)" : "var(--color-text-muted)"}>
            <path d="M12 1a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4zm-1 17.93V21h2v-2.07A8.001 8.001 0 0 0 20 11h-2a6 6 0 0 1-12 0H4a8.001 8.001 0 0 0 7 7.93z" />
          </svg>
        </div>
      </div>

      {recording && (
        <Timer totalSeconds={60} isRunning={recording} onFinish={stopRecording} />
      )}

      {!recording ? (
        <button onClick={startRecording} style={primaryBtn}>
          Start recording
        </button>
      ) : (
        <button onClick={stopRecording} style={stopBtn}>
          Stop recording
        </button>
      )}
    </div>
  );
}

const primaryBtn = {
  background: "var(--color-brand-cyan)", color: "#fff",
  borderRadius: 999, padding: "10px 24px", fontSize: 15, fontWeight: 600,
  border: "none", cursor: "pointer", fontFamily: "inherit",
};

const stopBtn = {
  background: "var(--color-brand-warm)", color: "#fff",
  borderRadius: 999, padding: "10px 24px", fontSize: 15, fontWeight: 600,
  border: "none", cursor: "pointer", fontFamily: "inherit",
};

const outlineBtn = {
  background: "transparent", color: "var(--color-text)",
  borderRadius: 999, padding: "9px 20px", fontSize: 14, fontWeight: 600,
  border: "0.5px solid var(--color-border)", cursor: "pointer", fontFamily: "inherit",
};
