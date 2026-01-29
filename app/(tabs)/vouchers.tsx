import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  Image,
  ImageSourcePropType,
} from "react-native";
import { Feather } from "@expo/vector-icons";

const GREEN = "#22C55E";
const BG = "#E9E9E9";
const BORDER = "#2B2B2B";

function comingSoon(label = "Coming soon") {
  Alert.alert(label, "Shell button for now.");
}

type ProgressRowProps = {
  label: string; // "45%"
  progress: number; // 0..1
  brandText?: string; // "NIKE"
  brandSource?: ImageSourcePropType; // optional image
  onPress?: () => void;
};

function ProgressRow({
  label,
  progress,
  brandText,
  brandSource,
  onPress,
}: ProgressRowProps) {
  return (
    <Pressable onPress={onPress} style={styles.progressRow}>
      <View style={styles.progressLeft}>
        <Text style={styles.percentText}>{label}</Text>
        <View style={styles.barOuter}>
          <View style={[styles.barFill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
      </View>

      <View style={styles.brandRight}>
        {brandSource ? (
          <Image source={brandSource} style={styles.brandImg} resizeMode="contain" />
        ) : (
          <Text style={styles.brandText}>{brandText ?? ""}</Text>
        )}
      </View>
    </Pressable>
  );
}

type VoucherMilestone = { id: string; leftPct: number };

function VoucherCard({
  progress,
  milestones,
}: {
  progress: number;
  milestones: VoucherMilestone[];
}) {
  return (
    <View style={styles.card}>
      {/* top track */}
      <View style={styles.trackWrap}>
        <View style={styles.trackOuter} />

        {milestones.map((m) => (
          <View key={m.id} style={[styles.milestoneWrap, { left: `${m.leftPct}%` }]}>
            {/* badge */}
            <Pressable
              onPress={() => comingSoon("Voucher")}
              style={styles.badgeWrap}
              hitSlop={10}
            >
              <View style={styles.badge}>
                <Text style={styles.badgeText}>[VOUCHER]</Text>
              </View>
              <View style={styles.badgeTail} />
            </Pressable>

            {/* circle */}
            <Pressable
              onPress={() => comingSoon("Milestone")}
              style={styles.circle}
              hitSlop={12}
            />
          </View>
        ))}
      </View>

      {/* bottom progress + gift */}
      <View style={styles.bottomRow}>
        <View style={styles.bottomLeft}>
          <Text style={styles.toGoText}>{Math.round(progress * 100)}% to go!</Text>
          <View style={[styles.barOuter, { width: 170, height: 12 }]}>
            <View style={[styles.barFill, { width: `${Math.round(progress * 100)}%` }]} />
          </View>
        </View>

        <Pressable onPress={() => comingSoon("Rewards")} style={styles.giftBtn} hitSlop={12}>
          <Feather name="gift" size={44} color={BORDER} />
        </Pressable>
      </View>
    </View>
  );
}

export default function Vouchers() {
  const p = 0.45;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* UNiDAYS logo block */}
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>U</Text>
        </View>

        {/* Brand progress rows */}
        <ProgressRow
          label="45%"
          progress={p}
          brandText="NIKE"
          onPress={() => comingSoon("Nike progress")}
          // If you have an image, swap to:
          // brandSource={require("../../assets/brands/nike.png")}
        />
        <ProgressRow
          label="45%"
          progress={p}
          brandText="ZARA"
          onPress={() => comingSoon("Zara progress")}
          // brandSource={require("../../assets/brands/zara.png")}
        />
        <ProgressRow
          label="45%"
          progress={p}
          brandText="BOSE"
          onPress={() => comingSoon("Bose progress")}
          // brandSource={require("../../assets/brands/bose.png")}
        />

        {/* Voucher tracker card */}
        <VoucherCard
          progress={p}
          milestones={[
            { id: "a", leftPct: 18 },
            { id: "b", leftPct: 44 },
            { id: "c", leftPct: 82 },
          ]}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: {
    flex: 1,
    paddingTop: 18,
    paddingHorizontal: 18,
    paddingBottom: 90, // keep clear of the Tabs bar
    backgroundColor: BG,
  },

  logoBox: {
    alignSelf: "center",
    width: 94,
    height: 94,
    borderRadius: 14,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  logoText: { color: "white", fontSize: 56, fontWeight: "800", marginTop: -2 },

  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  progressLeft: { flex: 1, paddingRight: 14 },
  percentText: { fontSize: 28, fontWeight: "800", color: BORDER, marginBottom: 6 },
  barOuter: {
    height: 14,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: BORDER,
    backgroundColor: "#F1F1F1",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    backgroundColor: GREEN,
    borderRadius: 999,
  },
  brandRight: { width: 88, alignItems: "flex-end" },
  brandText: { fontSize: 22, fontWeight: "900", color: BORDER, letterSpacing: 1 },
  brandImg: { width: 88, height: 34 },

  card: {
    marginTop: 10,
    borderWidth: 2,
    borderColor: BORDER,
    padding: 14,
    backgroundColor: BG,
  },

  trackWrap: { height: 120, justifyContent: "center" },
  trackOuter: {
    height: 16,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: BORDER,
    backgroundColor: "#F1F1F1",
  },

  milestoneWrap: {
    position: "absolute",
    top: 18,
    transform: [{ translateX: -18 }],
    alignItems: "center",
  },

  badgeWrap: { marginBottom: 8, alignItems: "center" },
  badge: {
    width: 78,
    height: 44,
    borderRadius: 12,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: BORDER, fontWeight: "900", fontSize: 10 },
  badgeTail: {
    width: 16,
    height: 16,
    backgroundColor: GREEN,
    transform: [{ rotate: "45deg" }],
    marginTop: -8,
    borderRadius: 3,
  },

  circle: {
    width: 22,
    height: 22,
    borderRadius: 999,
    borderWidth: 3,
    borderColor: GREEN,
    backgroundColor: BG,
    marginTop: -6,
  },

  bottomRow: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  bottomLeft: { gap: 8 },
  toGoText: { fontSize: 20, fontWeight: "800", color: BORDER },
  giftBtn: { paddingRight: 2, paddingBottom: 2 },
});
