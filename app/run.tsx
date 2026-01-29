import React from "react";
import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";

export default function RunScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 16 }}>
      <Text style={{ fontSize: 28, fontWeight: "700" }}>Run Screen</Text>
      <Text>Shell for now.</Text>
      <Pressable onPress={() => router.back()}>
        <Text style={{ fontSize: 18, textDecorationLine: "underline" }}>Go back</Text>
      </Pressable>
    </View>
  );
}