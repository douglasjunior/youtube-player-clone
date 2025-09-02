import { useCallback, useMemo } from "react";
import { Image, ImageSourcePropType, Pressable, PressableStateCallbackType, StyleSheet } from "react-native";

type ButtonProps = {
  iconSource: ImageSourcePropType;
  onPress?: () => void;
  size?: number;
  accessibilityLabel: string;
}

const styles = StyleSheet.create({
  container: {
    borderRadius: '50%',
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    tintColor: 'white'
  }
});

const ControlButton = ({
  iconSource,
  onPress,
  size = 28,
  accessibilityLabel
}: ButtonProps) => {
  const imageStyles = useMemo(() => [styles.image, {
    width: size, height: size,
  }], [size]);

  const renderPressableStyle = useCallback((state: PressableStateCallbackType) => {
    return [styles.container, {
      opacity: state.pressed ? 0.5 : 1,
      padding: size * 0.2,
    }];
  }, [size]);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={renderPressableStyle}
      hitSlop={12}
    >
      <Image
        source={iconSource}
        style={imageStyles}
      />
    </Pressable>
  );
}

export default ControlButton;
