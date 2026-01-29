import React, { useMemo, useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Period = "Today" | "Week" | "Month" | "All time";

export default function StatisticsScreen() {
  const periods: Period[] = ["Today", "Week", "Month", "All time"];
  const [periodIndex, setPeriodIndex] = useState(0);
  const period = periods[periodIndex];

  // Dummy values for now (swap with real data later)
  const stats = useMemo(
    () => [
      { label: "Total runs:", value: "3" },
      { label: "Distance:", value: "10mi" },
      { label: "Time:", value: "02:30:00" },
      { label: "Avg Pace:", value: "4mph" },
      { label: "Awards:", value: "0" },
    ],
    []
  );

  return (
    <View style={styles.screen}>
      {/* Logo */}
      <View style={styles.logoWrap}>
        <View style={styles.logoSquare}>
          <Text style={styles.logoText}>U</Text>
        </View>
      </View>

      {/* Fake dropdown (press to cycle period) */}
      <Pressable
        onPress={() => setPeriodIndex((i) => (i + 1) % periods.length)}
        style={({ pressed }) => [styles.dropdown, pressed && styles.dropdownPressed]}
        hitSlop={10}
      >
        <Text style={styles.dropdownText}>{period}...</Text>

        <View style={styles.dropdownArrowBox}>
          <Ionicons name="caret-down" size={18} color="#111" />
        </View>
      </Pressable>

      {/* Stats rows */}
      <View style={styles.statsBlock}>
        {stats.map((s) => (
          <View key={s.label} style={styles.row}>
            <Text style={styles.label}>{s.label}</Text>
            <Text style={styles.value}>{s.value}</Text>
          </View>
        ))}
      </View>

      {/* later: graph goes here */}
      {/* <View style={styles.graphPlaceholder} /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ECECEC",
    paddingTop: 18,
    paddingBottom: 90, // keeps content clear of the tab bar
  },

  logoWrap: {
    alignItems: "center",
    marginTop: 8,
  },
  logoSquare: {
    width: 110,
    height: 110,
    borderRadius: 18,
    backgroundColor: "#1ED760",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 72,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: -6,
  },

  dropdown: {
    marginTop: 18,
    marginLeft: 24,
    width: 270,
    height: 46,
    borderWidth: 2,
    borderColor: "#111",
    backgroundColor: "#E6E6E6",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 12,
  },
  dropdownPressed: {
    opacity: 0.85,
  },
  dropdownText: {
    fontSize: 26,
    fontWeight: "500",
    color: "#777",
  },
  dropdownArrowBox: {
    width: 52,
    height: "100%",
    borderLeftWidth: 2,
    borderLeftColor: "#111",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E6E6E6",
  },

  statsBlock: {
    marginTop: 70,
    marginLeft: 40,
    width: 320,
    maxWidth: "82%",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 26,
  },
  label: {
    fontSize: 24,
    fontWeight: "500",
    color: "#111",
  },
  value: {
    fontSize: 24,
    fontWeight: "500",
    color: "#111",
    textAlign: "right",
    minWidth: 120,
  },

  // graphPlaceholder: {
  //   marginTop: 40,
  //   marginHorizontal: 24,
  //   height: 160,
  //   borderWidth: 2,
  //   borderStyle: "dashed",
  //   borderColor: "#999",
  //   borderRadius: 12,
  // },
});