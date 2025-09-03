import { StatusBar, StyleSheet, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Thumb from "../../components/Thumb";
import ProgressBar from "../../components/ProgressBar";
import Button from "../../components/Button";
import Frame from "../../components/Frame";
import HeaderFooter from "../../components/HeaderFooter";
import Controls from "../../components/Controls";
import ControlButton from "../../components/ControlButton";
import Time from "../../components/Time";
import AutoPlay from "../../components/AutoPlay";

type PlayerVerticalProps = {
  overlayVisible: boolean;
  onOverlayPress: () => void;
  castConnected: boolean;
  onCastPress: () => void;
  closedCaptionEnabled: boolean;
  onClosedCaptionPress: () => void;
  playing: boolean;
  onPlayPress: () => void;
  autoPlay: boolean;
  onAutoPlayPress: () => void;
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
  safeAreaContent: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 8,
  }
});

const PlayerVertical = ({
  overlayVisible,
  onOverlayPress,
  castConnected,
  onCastPress,
  closedCaptionEnabled,
  onClosedCaptionPress,
  playing,
  onPlayPress,
  autoPlay,
  onAutoPlayPress
}: PlayerVerticalProps) => {
  const { width } = useWindowDimensions();
  const frameHeight = (width * 9) / 16;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#000" translucent barStyle={"light-content"} />
      <Frame height={frameHeight} onOverlayPress={onOverlayPress} >
        
        <Thumb overlayVisible={overlayVisible} />

        <View style={styles.safeAreaContent}>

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
                  onPress={onAutoPlayPress}
                />
                <Button
                  iconSource={require('../../assets/cast.png')}
                  iconSourceActive={require('../../assets/cast-connected.png')}
                  accessibilityLabel="Cast"
                  onPress={onCastPress}
                  active={castConnected}
                />
                <Button
                  iconSource={require('../../assets/closed-caption-outline.png')}
                  iconSourceActive={require('../../assets/closed-caption.png')}
                  accessibilityLabel="Closed Caption"
                  onPress={onClosedCaptionPress}
                  active={closedCaptionEnabled}
                />
                <Button
                  iconSource={require('../../assets/cog-outline.png')}
                  accessibilityLabel="Settings"
                />
              </>
            )}
          />

          <Controls gap={42} visible={overlayVisible}>
            <ControlButton
              accessibilityLabel="Previous"
              iconSource={require('../../assets/skip-previous.png')}
            />
            <ControlButton
              accessibilityLabel={playing ? "Pause" : "Play"}
              iconSource={playing ? require('../../assets/pause.png') : require('../../assets/play.png')}
              size={48}
              onPress={onPlayPress}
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
        </View>
        <ProgressBar visible progress={35} highlighted={overlayVisible} />
      </Frame>
    </SafeAreaView>
  );
}

export default PlayerVertical;
