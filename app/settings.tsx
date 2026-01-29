import { useRouter } from "expo-router";
import PngScreen from "../components/PngScreen";

export default function Settings() {
  const router = useRouter();
  return (
    <PngScreen
      source={require("../assets/screens/settings.png")}
      onPress={() => router.push("/main" as any)}
    />
  );
}