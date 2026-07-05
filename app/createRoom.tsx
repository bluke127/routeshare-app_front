import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import { useCreateRoom } from "../hooks/useCreateRoom";
import { ROOM } from "@/enums/room";

export default function CreateRoom() {
  const mutation = useCreateRoom();

  const [title, setTitle] = useState("");
  const [driverName, setDriverName] = useState("");
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [seatCount, setSeatCount] = useState(ROOM.DEFAULT_SEAT_COUNT.toString());

  const validate = () => {
    if (title.trim().length < 2) {
      Alert.alert("알림", "방 제목은 2글자 이상 입력해주세요.");
      return false;
    }

    if (!driverName.trim()) {
      Alert.alert("알림", "운전자 이름을 입력해주세요.");
      return false;
    }

    if (!departure.trim()) {
      Alert.alert("알림", "출발지를 입력해주세요.");
      return false;
    }

    if (!destination.trim()) {
      Alert.alert("알림", "목적지를 입력해주세요.");
      return false;
    }

    const seat = Number(seatCount);

    if (isNaN(seat) || seat < 1) {
      Alert.alert("알림", "좌석 수는 1 이상이어야 합니다.");
      return false;
    }

    return true;
  };

  const onSubmit = () => {
    if (!validate()) return;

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
        onSuccess: () => {
          Alert.alert("성공", "방이 생성되었습니다.");
          router.back();
        },

        onError: (error: any) => {
          console.log(error.response?.data);

          Alert.alert("실패", error.response?.data?.message ?? "방 생성 실패");
        },
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🚗 카풀 방 만들기</Text>

      <TextInput
        style={styles.input}
        placeholder="방 제목"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="운전자 이름"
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

      <Pressable
        style={[styles.button, mutation.isPending && styles.disabledButton]}
        disabled={mutation.isPending}
        onPress={onSubmit}
      >
        {mutation.isPending ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>방 생성</Text>
        )}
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

  header: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2563EB",
    borderRadius: 12,
    padding: 18,
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
