import { useCallback } from "react";
import { Image, Pressable, PressableStateCallbackType, StyleSheet, Text, View } from "react-native";

type LandscapeTitleProps = {
  title: string;
  channelName: string;
}

const styles = StyleSheet.create({
  container: {
  },
  icon: {
    width: 28,
    height: 28,
    tintColor: '#f3f3f3ff',
  },
  title: {
    color: '#f3f3f3ff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  channelName: {
    color: "#aaa",
    fontSize: 12,
    fontWeight: 'bold'
  }
})

const LandscapeTitle = ({ title, channelName }: LandscapeTitleProps) => {
  const renderPressableStyle = useCallback((state: PressableStateCallbackType) => ({
    opacity: state.pressed ? 0.5 : 1,
  }), []);

  return (
    <Pressable style={renderPressableStyle}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
        <Image source={require('../../assets/chevron-right.png')} style={styles.icon} />
      </View>
      <Text style={styles.channelName}>{channelName}</Text>
    </Pressable>
  );
}

export default LandscapeTitle;
