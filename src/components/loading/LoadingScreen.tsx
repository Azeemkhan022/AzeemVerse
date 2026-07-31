import { useEffect, useState } from "react";
import "./LoadingScreen.css";

interface Props {
  onFinish: () => void;
}

export default function LoadingScreen({ onFinish }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            onFinish();
          }, 500);

          return 100;
        }

        return prev + 2;
      });
    }, 35);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="logo-circle">
          AK
        </div>

        <h1>AzeemVerse</h1>

        <p>Loading Portfolio...</p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <span>{progress}%</span>
      </div>
    </div>
  );
}