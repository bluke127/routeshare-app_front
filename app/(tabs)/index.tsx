import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router } from "expo-router";

import { useRoomList } from "../../hooks/useRoomList";

export default function Home() {
  const { data = [] } = useRoomList();

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        style={styles.create}
        onPress={() => router.push("/createRoom")}
      >
        <Text style={styles.createText}>+ 방 만들기</Text>
      </Pressable>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.room}>{item.title}</Text>

            <Text>🚘 {item.driverName}</Text>

            <Text>{item.departure}</Text>

            <Text>↓</Text>

            <Text>{item.destination}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#F5F5F5",

    padding: 20,
  },

  create: {
    backgroundColor: "#2563EB",

    padding: 18,

    borderRadius: 15,

    marginBottom: 20,
  },

  createText: {
    color: "white",

    fontSize: 18,

    fontWeight: "700",

    textAlign: "center",
  },

  card: {
    backgroundColor: "white",

    borderRadius: 15,

    padding: 18,

    marginBottom: 15,
  },

  room: {
    fontWeight: "700",

    fontSize: 20,

    marginBottom: 10,
  },
});
