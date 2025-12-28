export default function StoryList({ stories, openStory }) {
  return (
    <div className="story-list">
      {stories.map((story, index) => (
        <div
          key={story.id}
          className="story-thumb"
          onClick={() => openStory(index)}
        >
          <img src={story.image} alt="story" />
        </div>
      ))}
    </div>
  );
}
