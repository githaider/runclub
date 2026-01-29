// app/(tabs)/index.tsx
import React from "react";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const onRun = () => {
    // Make sure you have app/run.tsx (or change this route to whatever you created)
    router.push("/run");
  };

  const onSync = () => {
    // Shell button for now
    Alert.alert("Sync Data", "Shell button for now.");
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        {/* Logo block (placeholder). Replace with your real logo later */}
        <View style={styles.logoBox}>
          <Text style={styles.logoLetter}>U</Text>
        </View>

        <Text style={styles.title}>RunClub</Text>
      </View>

      {/* Main content */}
      <View style={styles.center}>
        {/* Big Run button */}
        <Pressable onPress={onRun} style={({ pressed }) => [styles.runOuter, pressed && styles.pressed]}>
          <View style={styles.runInner}>
            <Text style={styles.runText}>Run!</Text>
          </View>
        </Pressable>

        {/* Sync Data shell button */}
        <Pressable onPress={onSync} style={({ pressed }) => [styles.syncBtn, pressed && styles.pressed]}>
          <Ionicons name="sync-outline" size={22} />
          <Text style={styles.syncText}>Sync Data</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#EDEDED",
    paddingTop: 60,
    paddingHorizontal: 24,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: "#22C55E",
    alignItems: "center",
    justifyContent: "center",
  },

  logoLetter: {
    fontSize: 42,
    fontWeight: "900",
    color: "#FFFFFF",
    lineHeight: 44,
  },

  title: {
    fontSize: 44,
    fontWeight: "900",
    color: "#111111",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 26,
    paddingBottom: 40, // helps spacing above tab bar
  },

  runOuter: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 6,
    borderColor: "#111111",
    alignItems: "center",
    justifyContent: "center",
  },

  runInner: {
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: "#22C55E",
    borderWidth: 4,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  runText: {
    fontSize: 52,
    fontWeight: "900",
    color: "#111111",
  },

  syncBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 3,
    borderColor: "#111111",
    paddingVertical: 14,
    paddingHorizontal: 22,
    backgroundColor: "#EDEDED",
  },

  syncText: {
    fontSize: 26,
    fontWeight: "500",
    color: "#111111",
  },

  pressed: {
    opacity: 0.7,
  },
});
