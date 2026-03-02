import { Text, View } from "react-native";

function Foo() {
  return (
    <View className="flex-row items-center justify-center gap-3">
      <View className="block h-8 w-8 rounded-full bg-rose-950" />
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    </View>
  );
}

export default function App() {
  const data = [1, 2, 3, 4];

  return (
    <View className="flex-1 items-center justify-center gap-5 bg-white">
      {data.map((val) => (
        <Foo key={val} />
      ))}
    </View>
  );
}
