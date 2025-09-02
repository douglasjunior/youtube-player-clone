import { StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Thumb from "../../components/Thumb";
import ProgressBar from "../../components/ProgressBar";
import Button from "../../components/Button";
import Frame from "../../components/Frame";
import { useCallback, useState } from "react";
import HeaderFooter from "../../components/HeaderFooter";
import Controls from "../../components/Controls";
import ControlButton from "../../components/ControlButton";
import Time from "../../components/Time";
import AutoPlay from "../../components/AutoPlay";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
});

const PlayerVertical = () => {
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [castConnected, setCastConnected] = useState(false);
  const [closedCaptionEnabled, setClosedCaptionEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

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

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#000" translucent barStyle={"light-content"} />
      <Frame onOverlayPress={handleOverlayPress} >
        <Thumb overlayVisible={overlayVisible} />
        <HeaderFooter visible={overlayVisible}
          left={(
            <Button
              iconSource={require('../../assets/chevron-down.png')}
              accessibilityLabel="Close"
            />
          )}
          right={(
            <>
              <AutoPlay
                autoPlay={autoPlay}
                onPress={handleAutoPlayPress}
              />
              <Button
                iconSource={require('../../assets/cast.png')}
                iconSourceActive={require('../../assets/cast-connected.png')}
                accessibilityLabel="Cast"
                onPress={handleCastPress}
                active={castConnected}
              />
              <Button
                iconSource={require('../../assets/closed-caption-outline.png')}
                iconSourceActive={require('../../assets/closed-caption.png')}
                accessibilityLabel="Closed Caption"
                onPress={handleClosedCaptionPress}
                active={closedCaptionEnabled}
              />
              <Button
                iconSource={require('../../assets/cog-outline.png')}
                accessibilityLabel="Settings"
              />
            </>
          )}
        />

        <Controls visible={overlayVisible}>
          <ControlButton
            accessibilityLabel="Previous"
            iconSource={require('../../assets/skip-previous.png')}
          />
          <ControlButton
            accessibilityLabel={playing ? "Pause" : "Play"}
            iconSource={playing ? require('../../assets/pause.png') : require('../../assets/play.png')}
            size={48}
            onPress={handlePlayPress}
          />
          <ControlButton
            accessibilityLabel="Next"
            iconSource={require('../../assets/skip-next.png')}
          />
        </Controls>

        <HeaderFooter
          left={<Time currentTime={667} duration={1564} />}
          right={(
            <Button
              iconSource={require('../../assets/fullscreen.png')}
              accessibilityLabel="Full Screen"
            />
          )}
          visible={overlayVisible}
        />
        <ProgressBar progress={35} highlighted={overlayVisible} />
      </Frame>
    </SafeAreaView>
  );
}

export default PlayerVertical;
