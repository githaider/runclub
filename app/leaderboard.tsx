import { useRouter } from "expo-router";
import PngScreen from "../components/PngScreen";

export default function Leaderboard() {
  const router = useRouter();
  return (
    <PngScreen
      source={require("../assets/screens/Leaderboard1.png")}
      onPress={() => router.push("/statistics" as any)}
    />
  );
}
