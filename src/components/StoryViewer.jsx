import { useEffect, useState } from "react";

export default function StoryViewer({ stories, index, setIndex, close }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);

    const timer = setTimeout(() => {
      handleNext();
    }, 5000);

    return () => clearTimeout(timer);
  }, [index]);

  const handleNext = () => {
    if (index < stories.length - 1) {
      setIndex(index + 1);
    } else {
      close();
    }
  };

  const handlePrev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div className="viewer">
      {/* PROGRESS BAR */}
      <div className="progress-bar">
        <div className="progress"></div>
      </div>

      {!loaded && <div className="loader">Loading...</div>}

      <img
        src={stories[index].image}
        alt="story"
        className="story-image"
        onLoad={() => setLoaded(true)}
      />

      {/* TAP ZONES */}
      <div className="tap-zone left" onClick={handlePrev}></div>
      <div className="tap-zone right" onClick={handleNext}></div>

      {/* CLOSE BUTTON */}
      <button className="close-btn" onClick={close}>
        ×
      </button>
    </div>
  );
}
