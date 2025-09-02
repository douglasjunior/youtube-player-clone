import { useMemo } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    borderRadius: 2,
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
};

const ProgressBar = ({ progress, highlighted }: ProgressBarProps) => {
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

  return (
    <View style={styles.container}>
      <View style={fillerStyles} />
      <View style={trackStyles} />
    </View>
  );
}

export default ProgressBar;
