import { useMemo } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

const styles = StyleSheet.create({
  container: {
    height: 3,
    overflow: "visible",
    backgroundColor: "gray",
  },
  filler: {
    height: '100%',
  },
  track: {
    position: 'absolute',
    borderRadius: '50%',
  }
});

type ProgressBarProps = {
  progress: number;
  highlighted?: boolean;
  visible: boolean;
};

const ProgressBar = ({ progress, highlighted, visible }: ProgressBarProps) => {
  const fillerStyles: StyleProp<ViewStyle> = useMemo(() => [styles.filler, {
    backgroundColor: highlighted ? "red" : "white",
    width: `${progress}%`,
  }], [highlighted, progress]);

  const trackStyles: StyleProp<ViewStyle> = useMemo(() => [styles.track, {
    left: `${progress}%`,
    backgroundColor: highlighted ? "red" : "white",
    width: highlighted ? 12 : 4,
    height: highlighted ? 12 : 4,
    top: highlighted ? -5 : -0.5,
  }], [progress, highlighted]);

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={fillerStyles} />
      <View style={trackStyles} />
    </View>
  );
}

export default ProgressBar;
