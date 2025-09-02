import { useCallback, useMemo } from "react";
import { Image, ImageSourcePropType, Pressable, PressableStateCallbackType, StyleSheet } from "react-native";

type ButtonProps = {
  iconSource: ImageSourcePropType;
  iconSourceActive?: ImageSourcePropType;
  active?: boolean;
  onPress?: () => void;
  size?: number;
  accessibilityLabel: string;
}

const styles = StyleSheet.create({
  image: {
    tintColor: 'white'
  }
});

const Button = ({
  iconSource,
  iconSourceActive,
  active = false,
  onPress,
  size = 28,
  accessibilityLabel
}: ButtonProps) => {
  const imageStyles = useMemo(() => [styles.image, {
    width: size, height: size,
  }], [size]);

  const renderPressableStyle = useCallback((state: PressableStateCallbackType) => {
    return [{
      opacity: state.pressed ? 0.5 : 1,
    }];
  }, []);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={accessibilityLabel}
      style={renderPressableStyle}
      hitSlop={12}
    >
      <Image
        source={active && iconSourceActive ? iconSourceActive : iconSource}
        style={imageStyles}
      />
    </Pressable>
  );
}

export default Button;
