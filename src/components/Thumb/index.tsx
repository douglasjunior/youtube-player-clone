import { useEffect, useMemo, useRef } from "react";
import { Animated, Image, StyleSheet, View } from "react-native";

type ThumbProps = {
  overlayVisible: boolean;
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  }
});

const Thumb = ({ overlayVisible }: ThumbProps) => {
  const overlayOpacity = useRef(new Animated.Value(overlayVisible ? 1 : 0));

  useEffect(() => {
    if (overlayVisible) {
      Animated.timing(overlayOpacity.current, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true
      }).start();
    } else {
      Animated.timing(overlayOpacity.current, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true
      }).start();
    }
  }, [overlayOpacity, overlayVisible]);

  const overlayStyles = useMemo(() => ([styles.overlay, {
    opacity: overlayOpacity.current
  }]), [overlayOpacity]);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/thumb.jpg")}
        style={styles.image}
        resizeMode="cover"
      />
      <Animated.View
        pointerEvents={overlayVisible ? "auto" : "none"}
        style={overlayStyles}
      />
    </View>
  );
}

export default Thumb;
