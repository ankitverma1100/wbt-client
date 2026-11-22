import { useState } from "react";

const Freegames = () => {
  const [showGame, setShowGame] = useState(false);

  return (
    <div className="center-container">
      <div className="game-header">
        <span>Free Games</span>
      </div>
      <div className="casino-list">
        <div
          className="casino-list-item free-game-card"
          onClick={() => setShowGame((prev) => !prev)}>
          <div
            className="casino-list-item-banner"
            style={{ backgroundImage: 'url("/img/demopic.jpg")' }}
          />
          <div className="casino-list-name">Doodle Cricket</div>
        </div>
      </div>
      {showGame ? (
        <iframe
          id="gameIframe"
          title="Doodle Cricket"
          src="https://doodlecricket.github.io/#/"
          className="free-game-frame"
        />
      ) : null}
    </div>
  );
};

export default Freegames;
