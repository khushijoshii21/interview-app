import { useEffect, useRef } from 'react'

const VideoRecorder = ({ isRecording, recordedBlob, mediaStream, startRecording, stopRecording, onRetake }) => {
  const liveVideoRef = useRef(null)

  useEffect(() => {
    if (liveVideoRef.current && mediaStream) {
      liveVideoRef.current.srcObject = mediaStream
    }
  }, [mediaStream])

  return (
    <div className="flex flex-col items-center gap-5 p-6 bg-[var(--surface)] border border-[var(--border)] rounded-xl w-full max-w-md">
      <div className="flex items-center gap-2 self-start">
        <span className="w-2 h-2 rounded-full bg-[var(--rec)]" />
        <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">Video Feed</h2>
      </div>

      {mediaStream && (
        <video
          ref={liveVideoRef}
          autoPlay
          muted
          className="w-full rounded-lg border border-[var(--border)]"
        />
      )}

      {!isRecording ? (
        <button
          onClick={() => startRecording('video')}
          className="flex items-center gap-2 bg-[var(--rec)] text-white px-6 py-2.5 rounded-full font-medium hover:brightness-110 transition"
        >
          <span className="w-2 h-2 rounded-full bg-white rec-dot" />
          Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="flex items-center gap-2 bg-[var(--surface-raised)] border border-[var(--border)] text-[var(--text)] px-6 py-2.5 rounded-full font-medium hover:bg-[#2c2d35] transition"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--rec)] rec-dot" />
          Stop Recording
        </button>
      )}

      {recordedBlob && (
        <div className="w-full flex flex-col items-center gap-3 pt-3 border-t border-[var(--border)]">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] self-start">Playback</span>
          <video
            src={URL.createObjectURL(recordedBlob)}
            controls
            className="w-full rounded-lg border border-[var(--border)]"
          />
          <button
            onClick={onRetake}
            className="border border-[var(--tape)] text-[var(--tape)] px-6 py-2 rounded-full font-medium hover:bg-[var(--tape)] hover:text-[#14151A] transition"
          >
            Retake
          </button>
        </div>
      )}
    </div>
  )
}

export default VideoRecorder