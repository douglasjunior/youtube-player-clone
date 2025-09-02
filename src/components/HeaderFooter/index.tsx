import { useEffect, useMemo, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

type HeaderProps = {
  left: React.ReactNode;
  right: React.ReactNode;
  visible?: boolean;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 26,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 26,
  }
});

const HeaderFooter = ({ left, right, visible }: HeaderProps) => {
  const headerOpacity = useRef(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(headerOpacity.current, {
      toValue: visible ? 1 : 0,
      duration: 150,
      useNativeDriver: true
    }).start();
  }, [visible]);

  const headerStyles = useMemo(() => ([styles.container, {
    opacity: headerOpacity.current,
  }]), [headerOpacity]);

  return (
    <Animated.View pointerEvents={visible ? "auto" : "none"} style={headerStyles}>
      <View style={styles.left}>
        {left}
      </View>
      <View style={styles.right}>
        {right}
      </View>
    </Animated.View>
  );
}

export default HeaderFooter;
