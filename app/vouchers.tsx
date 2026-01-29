import { useRouter } from "expo-router";
import PngScreen from "../components/PngScreen";

export default function Vouchers() {
  const router = useRouter();
  return (
    <PngScreen
      source={require("../assets/screens/Vouchers.png")}
      onPress={() => router.push("/settings" as any)}
    />
  );
}