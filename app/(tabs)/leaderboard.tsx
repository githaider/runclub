import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
} from "react-native";

type Scope = "School" | "Global" | "Friends";
type Entry = { name: string };

const DATA: Record<Scope, Entry[]> = {
  School: [
    { name: "Mohammed" },
    { name: "Hiren" },
    { name: "Sam" },
    { name: "Hissan" },
    { name: "Aryan" },
    { name: "Elliot" },
    { name: "Charles" },
    { name: "Luke" },
  ],
  Global: [
    { name: "Mohammed" },
    { name: "Sam" },
    { name: "Hiren" },
    { name: "Aryan" },
    { name: "Elliot" },
    { name: "Charles" },
    { name: "Luke" },
    { name: "Hissan" },
  ],
  Friends: [
    { name: "Hiren" },
    { name: "Mohammed" },
    { name: "Sam" },
    { name: "Luke" },
    { name: "Aryan" },
    { name: "Elliot" },
    { name: "Charles" },
    { name: "Hissan" },
  ],
};

export default function Leaderboard() {
  const [scope, setScope] = useState<Scope>("School");
  const list = useMemo(() => DATA[scope], [scope]);
  const top3 = useMemo(() => list.slice(0, 3), [list]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
        {/* Logo */}
        <View style={styles.logoWrap}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>U</Text>
          </View>
        </View>

        {/* Top 3 */}
        <View style={styles.podiumRow}>
          <Podium place={2} name={top3[1]?.name ?? "—"} />
          <Podium place={1} name={top3[0]?.name ?? "—"} big />
          <Podium place={3} name={top3[2]?.name ?? "—"} />
        </View>

        {/* List + fake scrollbar */}
        <View style={styles.listWrap}>
          <FlatList
            data={list}
            keyExtractor={(item, idx) => `${item.name}-${idx}`}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
            renderItem={({ item, index }) => (
              <Text style={styles.rankLine}>
                <Text style={styles.rankNum}>{index + 1}.</Text> {item.name}
              </Text>
            )}
          />
          <View style={styles.scrollThumb} />
        </View>

        {/* Segmented buttons */}
        <View style={styles.segmentOuter}>
          {(["School", "Global", "Friends"] as Scope[]).map((k, i) => (
            <Pressable
              key={k}
              onPress={() => setScope(k)}
              style={[
                styles.segmentBtn,
                i !== 2 && styles.segmentDivider,
                scope === k && styles.segmentBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  scope === k && styles.segmentTextActive,
                ]}
              >
                {k}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* IMPORTANT: no custom bottom nav here.
            Expo Router Tabs will render the single nav bar. */}
      </View>
    </SafeAreaView>
  );
}

function Podium({
  place,
  name,
  big,
}: {
  place: 1 | 2 | 3;
  name: string;
  big?: boolean;
}) {
  return (
    <View style={[styles.podiumSpot, big && styles.podiumSpotBig]}>
      <View style={[styles.avatar, big && styles.avatarBig]} />
      <Text style={styles.nameTag}>[NAME]</Text>
      <Text style={styles.medalText}>
        {place === 1 ? "🥇" : place === 2 ? "🥈" : "🥉"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    // leave room so content doesn’t sit under the Tabs bar
    paddingBottom: 90,
  },

  logoWrap: { alignItems: "center", paddingTop: 18, paddingBottom: 10 },
  logoBox: {
    width: 110,
    height: 110,
    borderRadius: 18,
    backgroundColor: "#18D06E",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: { fontSize: 72, fontWeight: "800", color: "#fff" },

  podiumRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  podiumSpot: { alignItems: "center", width: 110 },
  podiumSpotBig: { width: 120 },
  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: "#D9D9D9",
    marginBottom: 6,
  },
  avatarBig: { width: 84, height: 84, borderRadius: 42 },
  nameTag: { fontSize: 14, color: "#111", marginBottom: 4 },
  medalText: { fontSize: 22 },

  listWrap: {
    flex: 1,
    marginTop: 8,
    marginHorizontal: 26,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  rankLine: { fontSize: 42, fontWeight: "700", color: "#111", lineHeight: 50 },
  rankNum: { fontWeight: "800" },

  scrollThumb: {
    position: "absolute",
    right: 6,
    top: 40,
    width: 12,
    height: 140,
    borderRadius: 6,
    backgroundColor: "#111",
    opacity: 0.95,
  },

  segmentOuter: {
    flexDirection: "row",
    marginHorizontal: 40,
    marginTop: 6,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: "#333",
    borderRadius: 8,
    overflow: "hidden",
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  segmentDivider: { borderRightWidth: 2, borderRightColor: "#333" },
  segmentBtnActive: { backgroundColor: "#F2F2F2" },
  segmentText: { fontSize: 18, fontWeight: "600", color: "#111" },
  segmentTextActive: { fontWeight: "800" },
});