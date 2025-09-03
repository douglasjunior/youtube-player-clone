import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";

type FrameProps = {
  children: React.ReactNode;
  onOverlayPress: () => void;
  height?: number;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1c1c1e",
    width: "100%",
  },
  pressable: {
    flex: 1,
  },
});

const Frame = ({ children, onOverlayPress, height }: FrameProps) => {
  const containerStyles = useMemo(() => [styles.container, {
    flex: typeof height === "number" ? 0 : 1,
    height,
  }], [height]);

  return (
    <View style={containerStyles}>
      <Pressable style={styles.pressable} onPress={onOverlayPress}>
        {children}
      </Pressable>
    </View>
  );
}

export default Frame;
