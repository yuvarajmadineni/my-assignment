import React from "react";
import { StyleSheet, View } from "react-native";
import HeartWithStar from "../components/HeartWithStar";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.heartsContainer}>
        {Array.from({ length: 8 }).map((_, index) => (
          <HeartWithStar key={index} index={index} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  heartsContainer: {
    alignItems: "center",
  },
});
