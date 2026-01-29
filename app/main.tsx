import { useRouter } from "expo-router";
import PngScreen from "../components/PngScreen";

export default function Main() {
  const router = useRouter();
  return (
    <PngScreen
      source={require("../assets/screens/Main.png")}
      onPress={() => router.push("/leaderboard" as any)}
    />
  );
}