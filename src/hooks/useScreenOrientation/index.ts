import { useWindowDimensions } from "react-native";

type ScreenOrientation = 'portrait' | 'landscape';

const useScreenOrientation = (): ScreenOrientation => {
  const { height, width } = useWindowDimensions();

  return (
    height > width ? 'portrait' : 'landscape'
  );
}

export default useScreenOrientation;
