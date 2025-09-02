import { useEffect, useMemo, useRef } from "react";
import { Animated, StyleSheet } from "react-native";

type HeaderProps = {
  children: React.ReactNode;
  visible?: boolean;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly'
  },
});

const Controls = ({ children, visible }: HeaderProps) => {
  const headerOpacity = useRef(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(headerOpacity.current, {
      toValue: visible ? 1 : 0,
      duration: 150,
      useNativeDriver: true
    }).start();
  }, [visible]);

  const controlsStyles = useMemo(() => ([styles.container, {
    opacity: headerOpacity.current,
  }]), [headerOpacity]);

  return (
    <Animated.View
      pointerEvents={visible ? "auto" : "none"}
      style={controlsStyles}
    >
      {children}
    </Animated.View>
  );
}

export default Controls;
