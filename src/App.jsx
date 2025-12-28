import { useState } from "react";
import stories from "./data/stories";
import StoryList from "./components/Storylist";
import StoryViewer from "./components/Storyviewer";

export default function App() {
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);

  return (
    <div>
      <StoryList stories={stories} openStory={setActiveStoryIndex} />

      {activeStoryIndex !== null && (
        <StoryViewer
          stories={stories}
          index={activeStoryIndex}
          setIndex={setActiveStoryIndex}
          close={() => setActiveStoryIndex(null)}
        />
      )}
    </div>
  );
}
