import { useCallback, useState } from "react";
import useScreenOrientation from "../../hooks/useScreenOrientation";
import PlayerHorizontal from "../../layout/PlayerHorizontal";
import PlayerVertical from "../../layout/PlayerVertical";

const PlayerScreen = () => {
  const orientation = useScreenOrientation();

  const [overlayVisible, setOverlayVisible] = useState(false);
  const [castConnected, setCastConnected] = useState(false);
  const [closedCaptionEnabled, setClosedCaptionEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [reaction, setReaction] = useState<'liked' | 'disliked' | null>(null);
  const [saved, setSaved] = useState(false);

  const handleOverlayPress = useCallback(() => {
    setOverlayVisible((prev) => !prev);
  }, []);

  const handleCastPress = useCallback(() => {
    setCastConnected((prev) => !prev);
  }, []);

  const handleClosedCaptionPress = useCallback(() => {
    setClosedCaptionEnabled((prev) => !prev);
  }, []);

  const handlePlayPress = useCallback(() => {
    setPlaying((prev) => !prev);
  }, []);

  const handleAutoPlayPress = useCallback(() => {
    setAutoPlay((prev) => !prev);
  }, []);

  const handleLikePress = useCallback(() => {
    setReaction((prev) => (prev === 'liked' ? null : 'liked'));
  }, []);

  const handleDislikePress = useCallback(() => {
    setReaction((prev) => (prev === 'disliked' ? null : 'disliked'));
  }, []);

  const handleSavePress = useCallback(() => {
    setSaved((prev) => !prev);
  }, []);

  return orientation === 'portrait'
    ? <PlayerVertical
      overlayVisible={overlayVisible}
      onOverlayPress={handleOverlayPress}
      castConnected={castConnected}
      onCastPress={handleCastPress}
      closedCaptionEnabled={closedCaptionEnabled}
      onClosedCaptionPress={handleClosedCaptionPress}
      playing={playing}
      onPlayPress={handlePlayPress}
      autoPlay={autoPlay}
      onAutoPlayPress={handleAutoPlayPress}
    />
    : <PlayerHorizontal
      overlayVisible={overlayVisible}
      onOverlayPress={handleOverlayPress}
      castConnected={castConnected}
      onCastPress={handleCastPress}
      closedCaptionEnabled={closedCaptionEnabled}
      onClosedCaptionPress={handleClosedCaptionPress}
      playing={playing}
      onPlayPress={handlePlayPress}
      autoPlay={autoPlay}
      onAutoPlayPress={handleAutoPlayPress}
      liked={reaction === 'liked'}
      onLikePress={handleLikePress}
      disliked={reaction === 'disliked'}
      onDislikePress={handleDislikePress}
      saved={saved}
      onSavePress={handleSavePress}
    />;
}

export default PlayerScreen;
