import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";

type Props = {
  source: any; // require("...png")
  children?: React.ReactNode;
};

export default function PngScreen({ source, children }: Props) {
  return (
    <View style={styles.container}>
      <ImageBackground source={source} style={styles.bg} resizeMode="contain">
        {children}
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EDEDED" },
  bg: { flex: 1, width: "100%", height: "100%" },
});
