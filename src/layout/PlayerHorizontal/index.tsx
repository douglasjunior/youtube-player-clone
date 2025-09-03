import { StyleSheet, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import Frame from "../../components/Frame";
import Thumb from "../../components/Thumb";
import HeaderFooter from "../../components/HeaderFooter";
import Button from "../../components/Button";
import AutoPlay from "../../components/AutoPlay";
import LandscapeTitle from "../../components/LandscapeTitle";
import Controls from "../../components/Controls";
import ControlButton from "../../components/ControlButton";
import Time from "../../components/Time";
import ProgressBar from "../../components/ProgressBar";
import MoreVideos from "../../components/MoreVideos";

type PlayerHorizontalProps = {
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
  liked: boolean;
  onLikePress: () => void;
  disliked: boolean;
  onDislikePress: () => void;
  saved: boolean;
  onSavePress: () => void;
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  safeAreaContent: {
    flex: 1,
    justifyContent: 'space-between'
  },
  footer: {
    gap: 12,
  }
})

const PlayerHorizontal = ({
  overlayVisible,
  onOverlayPress,
  castConnected,
  onCastPress,
  closedCaptionEnabled,
  onClosedCaptionPress,
  playing,
  onPlayPress,
  autoPlay,
  onAutoPlayPress,
  liked,
  onLikePress,
  disliked,
  onDislikePress,
  saved,
  onSavePress
}: PlayerHorizontalProps) => {
  return (
    <Frame onOverlayPress={onOverlayPress} >
      <Thumb overlayVisible={overlayVisible} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.safeAreaContent}>
          <HeaderFooter
            visible={overlayVisible}
            left={(
              <>
                <Button
                  iconSource={require('../../assets/chevron-down.png')}
                  accessibilityLabel="Close"
                />
                <LandscapeTitle
                  title="Cloning YouTube Player - ASMR Programming"
                  channelName="Douglas Nassif"
                />
              </>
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

          <Controls gap={64} visible={overlayVisible}>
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

          <View style={styles.footer}>
            <HeaderFooter
              left={<Time currentTime={667} duration={1564} />}
              right={(
                <Button
                  iconSource={require('../../assets/fullscreen-exit.png')}
                  accessibilityLabel="Exit Full Screen"
                />
              )}
              visible={overlayVisible}
            />

            <ProgressBar progress={35} highlighted={overlayVisible} visible={overlayVisible} />

            <HeaderFooter
              left={(
                <>
                  <Button
                    iconSource={require('../../assets/thumb-up-outline.png')}
                    iconSourceActive={require('../../assets/thumb-up.png')}
                    accessibilityLabel="Like"
                    active={liked}
                    onPress={onLikePress}
                  />
                  <Button
                    iconSource={require('../../assets/thumb-down-outline.png')}
                    iconSourceActive={require('../../assets/thumb-down.png')}
                    accessibilityLabel="Dislike"
                    active={disliked}
                    onPress={onDislikePress}
                  />
                  <Button
                    iconSource={require('../../assets/message-reply-text-outline.png')}
                    accessibilityLabel="Comment"
                  />
                  <Button
                    iconSource={require('../../assets/bookmark-outline.png')}
                    iconSourceActive={require('../../assets/bookmark.png')}
                    accessibilityLabel="Save"
                    active={saved}
                    onPress={onSavePress}
                  />
                  <Button
                    iconSource={require('../../assets/share-outline.png')}
                    accessibilityLabel="Share"
                  />
                  <Button
                    iconSource={require('../../assets/dots-horizontal.png')}
                    accessibilityLabel="More Options"
                  />
                </>
              )}
              right={(
                <MoreVideos />
              )}
              visible={overlayVisible}
            />
          </View>
        </View>
      </SafeAreaView>
    </Frame>
  );
}

export default PlayerHorizontal;
