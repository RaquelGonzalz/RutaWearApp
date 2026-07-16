import { PropsWithChildren } from "react";
import { Dimensions, StyleSheet, View } from "react-native";

const { width, height } = Dimensions.get("window");

const WATCH_SIZE = Math.min(
  width * 0.94,
  height * 0.58,
  440
);

export function WatchFrame({ children }: PropsWithChildren) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.topStrap} />

      <View
        style={[
          styles.case,
          {
            width: WATCH_SIZE,
            height: WATCH_SIZE,
          },
        ]}
      >
        <View style={styles.crown} />
        <View style={styles.screen}>{children}</View>
      </View>

      <View style={styles.bottomStrap} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
  },

  topStrap: {
    width: 104,
    height: 76,
    marginBottom: -18,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: "#202020",
    borderWidth: 4,
    borderColor: "#303030",
  },

  bottomStrap: {
    width: 104,
    height: 76,
    marginTop: -18,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    backgroundColor: "#202020",
    borderWidth: 4,
    borderColor: "#303030",
  },

  case: {
    zIndex: 2,
    borderRadius: 999,
    backgroundColor: "#1B1B1B",
    borderWidth: 9,
    borderColor: "#2D2D2D",
    padding: 8,
    alignItems: "center",
    justifyContent: "center",
    elevation: 18,
  },

  crown: {
    position: "absolute",
    right: -17,
    top: "42%",
    width: 18,
    height: 62,
    borderRadius: 7,
    backgroundColor: "#343434",
    borderWidth: 3,
    borderColor: "#4A4A4A",
  },

  screen: {
    width: "100%",
    height: "100%",
    borderRadius: 999,
    overflow: "hidden",
    backgroundColor: "#030303",
  },
});
