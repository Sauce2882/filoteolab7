import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FOODS = [
  { id: "1", name: "Adobo" },
  { id: "2", name: "Sinigang" },
  { id: "3", name: "Lechon" },
  { id: "4", name: "Halo-halo" },
  { id: "5", name: "Pancit" },
];

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const bg = darkMode ? "#111111" : "#ffffff";
  const fg = darkMode ? "#eeeeee" : "#222222";
  const cardBg = darkMode ? "#222222" : "#f2f2f2";

  const header = (
    <View>
      <Text style={[styles.title, { color: fg }]}>Input Lab</Text>

      {/* Step 1: TextInput + useState */}
      <Text style={[styles.label, { color: fg }]}>Your name</Text>
      <TextInput
        style={[styles.input, { color: fg, borderColor: fg }]}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Juan"
        placeholderTextColor="#888"
      />
      <Text style={[styles.greeting, { color: fg }]}>Hello, {name}!</Text>

      {/* Step 2: placeholder + keyboardType */}
      <Text style={[styles.label, { color: fg }]}>Age (numeric keyboard)</Text>
      <TextInput
        style={[styles.input, { color: fg, borderColor: fg }]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor="#888"
        keyboardType="numeric"
      />

      {/* Step 3: Counter with Button */}
      <Text style={[styles.label, { color: fg }]}>Counter</Text>
      <View style={styles.row}>
        <Button title="-" onPress={() => setCount(count - 1)} color="#555" />
        <Text style={[styles.count, { color: fg }]}>{count}</Text>
        <Button title="+" onPress={() => setCount(count + 1)} color="#555" />
      </View>

      {/* Step 4: Pressable with pressed style */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? "#999999" : "#333333" },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* Step 5: Switch */}
      <View style={[styles.row, styles.switchRow]}>
        <Text style={{ color: fg }}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* Step 6: Alert */}
      <Button
        title="SHOW ALERT"
        color="#555"
        onPress={() =>
          Alert.alert("Hello!", "You pressed the alert button.", [
            { text: "OK" },
          ])
        }
      />

      <Text style={[styles.label, styles.foodsTitle, { color: fg }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      {/* Step 7: FlatList (header holds everything else) */}
      <FlatList
        data={FOODS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <View style={[styles.foodItem, { backgroundColor: cardBg }]}>
            <Text style={{ color: fg }}>
              {item.id}. {item.name}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { padding: 16 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 12 },
  label: { fontSize: 12, marginTop: 12, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  greeting: { fontSize: 18, fontWeight: "bold", marginTop: 10 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  count: { fontSize: 28, fontWeight: "bold" },
  pressable: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 12,
  },
  pressableText: { color: "#fff", fontWeight: "bold" },
  switchRow: { marginBottom: 12 },
  foodsTitle: { fontSize: 16, fontWeight: "bold", marginTop: 20 },
  foodItem: { padding: 10, borderRadius: 6, marginBottom: 6 },
});
