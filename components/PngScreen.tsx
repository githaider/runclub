import { Image, Pressable, View } from "react-native";

export default function PngScreen({
  source,
  onPress,
}: {
  source: any;
  onPress?: () => void;
}) {
  return (
    <Pressable style={{ flex: 1 }} onPress={onPress}>
      <View style={{ flex: 1, backgroundColor: "black" }}>
        <Image
          source={source}
          style={{ flex: 1, width: "100%", height: "100%" }}
          resizeMode="contain"
        />
      </View>
    </Pressable>
  );
}