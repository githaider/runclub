import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";

type Item = { key: string; label: string; body: string; isLogout?: boolean };

const ITEMS: Item[] = [
  { key: "personal", label: "Personal", body: "Personal settings — coming soon." },
  { key: "appearance", label: "Appearance", body: "Appearance settings — coming soon." },
  { key: "privacy", label: "Privacy Policy", body: "Privacy Policy — coming soon." },
  { key: "terms", label: "Terms & Conditions", body: "Terms & Conditions — coming soon." },
  { key: "cookies", label: "Cookies", body: "Cookie preferences — coming soon." },
  { key: "contact", label: "Contact", body: "Contact options — coming soon." },
  { key: "feedback", label: "Feedback", body: "Feedback form — coming soon." },
  { key: "about", label: "About", body: "About this app — coming soon." },
  { key: "logout", label: "Logout", body: "Logout not wired yet.", isLogout: true },
];

function Row({
  label,
  expanded,
  onPress,
  body,
}: {
  label: string;
  expanded: boolean;
  onPress: () => void;
  body: string;
}) {
  return (
    <View>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      >
        <Text style={styles.rowText}>{label}</Text>
        <Feather
          name={expanded ? "chevron-down" : "chevron-right"}
          size={28}
          color="#111"
        />
      </Pressable>

      {expanded ? (
        <View style={styles.dropdown}>
          <Text style={styles.dropdownText}>{body}</Text>
        </View>
      ) : null}
    </View>
  );
}

export default function Settings() {
  const [q, setQ] = useState("");
  const [openKey, setOpenKey] = useState<string | null>(null);

  const visible = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return ITEMS;
    return ITEMS.filter((i) => i.label.toLowerCase().includes(query));
  }, [q]);

  const onItemPress = (item: Item) => {
    if (item.isLogout) {
      Alert.alert("Logout", "Not wired yet.");
      return;
    }
    setOpenKey((cur) => (cur === item.key ? null : item.key));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View style={styles.logoWrap}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>U</Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Feather name="search" size={24} color="#555" />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search..."
            placeholderTextColor="#6f6f6f"
            style={styles.searchInput}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* Rows */}
        <View style={styles.list}>
          {visible.map((item) => (
            <Row
              key={item.key}
              label={item.label}
              expanded={openKey === item.key}
              onPress={() => onItemPress(item)}
              body={item.body}
            />
          ))}
        </View>

        {/* spacer for tab bar */}
        <View style={{ height: 110 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#E6E6E6" },
  container: { paddingTop: 8, paddingHorizontal: 16 },

  logoWrap: { alignItems: "center", marginTop: 8, marginBottom: 14 },
  logo: {
    width: 110,
    height: 110,
    borderRadius: 18,
    backgroundColor: "#20D971",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: { color: "#fff", fontSize: 70, fontWeight: "800" },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#BDBDBD",
    paddingHorizontal: 14,
    height: 54,
    borderRadius: 6,
    gap: 10,
    marginBottom: 18,
  },
  searchInput: { flex: 1, fontSize: 22, color: "#222", paddingVertical: 0 },

  list: { gap: 8 },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  rowPressed: { opacity: 0.6 },
  rowText: { fontSize: 34, fontWeight: "800", color: "#111" },

  dropdown: {
    backgroundColor: "#E6E6E6",
    paddingTop: 6,
    paddingBottom: 14,
  },
  dropdownText: { fontSize: 18, color: "#222", lineHeight: 24 },
});
