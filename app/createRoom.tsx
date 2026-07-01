import { useState } from "react";
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import { useCreateRoom } from "../hooks/useCreateRoom";

export default function CreateRoom() {
  const mutation = useCreateRoom();

  const [title, setTitle] = useState("");
  const [driverName, setDriverName] = useState("");
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [seatCount, setSeatCount] = useState("4");

  const onSubmit = () => {
    mutation.mutate(
      {
        title,

        driverName,

        departure,

        destination,

        seatCount: Number(seatCount),

        activeCount: 1,
      },
      {
        onSuccess() {
          Alert.alert("성공", "방 생성 완료");

          router.back();
        },

        onError(error: any) {
          console.log(error.response?.data);

          Alert.alert("실패", "생성 실패");
        },
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>카풀 방 만들기</Text>

      <TextInput
        style={styles.input}
        placeholder="방 제목"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="운전자"
        value={driverName}
        onChangeText={setDriverName}
      />

      <TextInput
        style={styles.input}
        placeholder="출발지"
        value={departure}
        onChangeText={setDeparture}
      />

      <TextInput
        style={styles.input}
        placeholder="목적지"
        value={destination}
        onChangeText={setDestination}
      />

      <TextInput
        style={styles.input}
        placeholder="좌석 수"
        keyboardType="numeric"
        value={seatCount}
        onChangeText={setSeatCount}
      />

      <Pressable style={styles.button} onPress={onSubmit}>
        <Text style={styles.buttonText}>방 생성</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    padding: 20,

    backgroundColor: "#F6F8FB",
  },

  title: {
    fontSize: 30,

    fontWeight: "700",

    marginBottom: 30,
  },

  input: {
    backgroundColor: "white",

    padding: 16,

    borderRadius: 12,

    marginBottom: 15,

    borderWidth: 1,

    borderColor: "#DDD",
  },

  button: {
    marginTop: 10,

    backgroundColor: "#2563EB",

    padding: 18,

    borderRadius: 12,

    alignItems: "center",
  },

  buttonText: {
    color: "white",

    fontSize: 18,

    fontWeight: "700",
  },
});
