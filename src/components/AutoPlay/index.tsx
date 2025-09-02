import { useEffect, useMemo, useRef } from "react";
import { Animated, Pressable, StyleSheet, View } from "react-native";

type AutoPlayProps = {
  autoPlay?: boolean;
  onPress?: () => void;
}

const TRACK_BACKGROUND_COLOR = '#808080ff';
const TRACK_TINT_COLOR = '#ffffff';

const styles = StyleSheet.create({
  container: {
    height: 24,
    justifyContent: 'center',
  },
  background: {
    height: 18,
    backgroundColor: '#656565ff',
    width: 42,
    overflow: 'visible',
    borderRadius: 9
  },
  trackContainer: {
    marginTop: -3,
    height: 24,
    width: 24,
    borderRadius: '50%'
  },
  trackIcon: {
    tintColor: TRACK_TINT_COLOR,
    width: 24,
    height: 24
  }
});

const AutoPlay = ({ autoPlay, onPress }: AutoPlayProps) => {
  const trackPosition = useRef(new Animated.Value(0));
  const backgroundColor = useRef(trackPosition.current.interpolate({
    inputRange: [0, 18],
    outputRange: [TRACK_BACKGROUND_COLOR, TRACK_TINT_COLOR]
  }));
  const tintColor = useRef(trackPosition.current.interpolate({
    inputRange: [0, 18],
    outputRange: [TRACK_TINT_COLOR, TRACK_BACKGROUND_COLOR]
  }));

  useEffect(() => {
    Animated.timing(trackPosition.current, {
      toValue: autoPlay ? 0 : 18,
      duration: 150,
      useNativeDriver: true
    }).start();
  }, [autoPlay]);

  const trackContainerStyles = useMemo(() => [
    styles.trackContainer,
    {
      backgroundColor: backgroundColor.current,
      transform: [{
        translateX: trackPosition.current
      }]
    }
  ], [backgroundColor]);

  const trackIconStyles = useMemo(() => [
    styles.trackIcon,
    {
      tintColor: tintColor.current
    }
  ], [tintColor]);

  return (
    <Pressable
      style={styles.container}
      onPress={onPress}
    >
      <View style={styles.background}>
        <Animated.View style={trackContainerStyles}>
          <Animated.Image
            source={autoPlay ? require('../../assets/pause.png') : require('../../assets/play.png')}
            style={trackIconStyles} />
        </Animated.View>
      </View>
    </Pressable>
  );
}

export default AutoPlay;
