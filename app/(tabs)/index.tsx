import { ScrollView, Text, View } from "react-native";

import axios from "axios";
import { useQuery } from "@tanstack/react-query";

function PokemonCard(props: { name: string }) {
  return (
    <View className="flex-row items-center gap-3 py-2 px-5 border border-b-neutral-600 rounded-md">
      <View className="block h-8 w-8 rounded-full bg-rose-950" />
      <Text className="text-xl font-bold">{props.name}</Text>
    </View>
  );
}

export default function App() {
  interface ApiV2PokemonsResult {
    data: {
      results: {
        name: string;
      }[];
    };
  }

  const { data } = useQuery({
    queryKey: ["pokemons"],
    queryFn: () =>
      axios.get(
        "https://pokeapi.co/api/v2/pokemon",
      ) as unknown as ApiV2PokemonsResult,
  });

  return (
    <ScrollView
      className="bg-white flex items-center"
      contentContainerClassName="w-[600px] py-5 gap-3 bg-white "
    >
      {data?.data?.results.map(({ name }) => (
        <PokemonCard key={name} name={name} />
      ))}
    </ScrollView>
  );
}
