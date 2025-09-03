import { useCallback } from "react";
import { Image, Pressable, PressableStateCallbackType, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: '#f3f3f3ff',
  },
  helpText: {
    fontSize: 12,
    color: "#aaa",
  },
  labelContainer: {
    alignItems: 'flex-end'
  },
  image: {
    width: 72,
    height: 72 * 9 / 16,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#f3f3f3ff',
  }
});

const MoreVideos = () => {
  const renderPressableStyle = useCallback((state: PressableStateCallbackType) => ([styles.container, {
    opacity: state.pressed ? 0.5 : 1,
  }]), []);
  return (
    <Pressable style={renderPressableStyle}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>More Videos</Text>
        <Text style={styles.helpText}>Tap or swipe up to see all</Text>
      </View>
      <Image
        resizeMode="cover"
        style={styles.image}
        source={require('../../assets/thumb-next.jpg')}
      />
    </Pressable>
  );
}

export default MoreVideos;
