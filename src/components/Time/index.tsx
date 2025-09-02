import { StyleSheet, Text } from "react-native";

type TimeProps = {
  currentTime: number;
  duration: number;
}

const styles = StyleSheet.create({
  text: {
    color: "#fff",
    fontSize: 16,
  },
  total: {
    color: "gray",
  },
});

const padZeros = (num: number): string => {
  return String(num).padStart(2, '0');
}

const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${padZeros(hours)}:${padZeros(minutes)}:${padZeros(secs)}`;
  }

  return `${padZeros(minutes)}:${padZeros(secs)}`;
}

const Time = ({ currentTime, duration }: TimeProps) => {
  return (
    <Text style={styles.text}>
      {formatTime(currentTime)}
      <Text style={styles.total}>
        {' / '}{formatTime(duration)}
      </Text>
    </Text>
  );
}

export default Time;
