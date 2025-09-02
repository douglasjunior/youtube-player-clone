import { useMemo } from "react";
import { Pressable, StyleSheet, View, useWindowDimensions } from "react-native";

type FrameProps = {
  children: React.ReactNode;
  onOverlayPress: () => void;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1c1c1e",
    width: "100%",
  },
  pressable: {
    flex: 1,
    justifyContent: 'space-between'
  },
});

const Frame = ({ children, onOverlayPress }: FrameProps) => {
  const { width } = useWindowDimensions();
  const height = (width * 9) / 16;

  const containerStyles = useMemo(() => [styles.container, {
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
