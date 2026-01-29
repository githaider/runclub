import { useRouter } from "expo-router";
import PngScreen from "../components/PngScreen";

export default function Statistics() {
  const router = useRouter();
  return (
    <PngScreen
      source={require("../assets/screens/statistics.png")}
      onPress={() => router.push("/vouchers" as any)}
    />
  );
}
