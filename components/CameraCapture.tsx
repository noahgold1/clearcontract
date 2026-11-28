"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * In-page camera for computers, where <input capture> is ignored and only a
 * file picker opens. Shows a live preview, takes a full-resolution still,
 * and hands it back as a File so the rest of the analyzer treats it exactly
 * like an uploaded photo.
 */
export function CameraCapture({
  onCapture,
  onClose,
}: {
  onCapture: (file: File) => void;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shootRef = useRef<HTMLButtonElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [camIndex, setCamIndex] = useState(0);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function start() {
      setReady(false);
      setError(null);
      if (!navigator.mediaDevices?.getUserMedia) {
        setError("This browser can't open a camera here. Choose a photo from your files instead.");
        return;
      }
      stop();
      const deviceId = cameras[camIndex]?.deviceId;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: deviceId
            ? { deviceId: { exact: deviceId }, width: { ideal: 1920 }, height: { ideal: 1080 } }
            : { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        });
        if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = stream;
        const v = videoRef.current;
        if (v) { v.srcObject = stream; await v.play().catch(() => {}); }
        setReady(true);
        // Device labels are only readable after permission is granted.
        if (cameras.length === 0) {
          const all = await navigator.mediaDevices.enumerateDevices();
          const vids = all.filter((d) => d.kind === "videoinput");
          if (!cancelled && vids.length > 1) setCameras(vids);
        }
      } catch (err) {
        // Not always a DOMException (OverconstrainedError isn't), so read the name directly.
        const name = (err as { name?: string } | null)?.name ?? "";
        setError(
          name === "NotAllowedError" || name === "SecurityError"
            ? "Camera access is blocked. Allow it from the camera icon in your browser's address bar, then try again."
            : name === "NotFoundError" || name === "OverconstrainedError"
            ? "No camera was found on this device. Choose a photo from your files instead."
            : name === "NotReadableError"
            ? "Another app is using the camera. Close it, then try again."
            : "The camera couldn't start. Choose a photo from your files instead."
        );
      }
    }
    start();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camIndex]);

  // Focus the shutter once it's enabled, so Enter or Space takes the photo.
  useEffect(() => { if (ready) shootRef.current?.focus(); }, [ready]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); stop(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function close() {
    stop();
    onClose();
  }

  function shoot() {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d")?.drawImage(v, 0, 0, c.width, c.height);
    c.toBlob(
      (blob) => {
        if (!blob) { setError("The photo couldn't be saved. Try again."); return; }
        stop();
        onCapture(new File([blob], `contract-photo-${Date.now()}.jpg`, { type: "image/jpeg" }));
      },
      "image/jpeg",
      0.92
    );
  }

  return (
    <div className="cc-cam" role="dialog" aria-modal="true" aria-label="Take a photo of the contract">
      <div className="cc-cam-frame">
        <video ref={videoRef} className="cc-cam-video" playsInline muted />
        {!ready && !error && <p className="cc-cam-msg">Starting the camera…</p>}
        {error && <p className="cc-cam-msg cc-cam-err">{error}</p>}
        {ready && <div className="cc-cam-guide" aria-hidden="true" />}
      </div>
      <p className="cc-cam-tip">Fill the frame with the page and hold still.</p>
      <div className="cc-cam-actions">
        <button type="button" className="cc-cam-ghost" onClick={close}>Cancel</button>
        <button
          ref={shootRef}
          type="button"
          className="cc-cam-shoot"
          onClick={shoot}
          disabled={!ready}
          aria-label="Take photo"
        />
        {cameras.length > 1 ? (
          <button type="button" className="cc-cam-ghost" onClick={() => setCamIndex((i) => (i + 1) % cameras.length)}>
            Switch camera
          </button>
        ) : (
          <span className="cc-cam-spacer" />
        )}
      </div>
    </div>
  );
}
