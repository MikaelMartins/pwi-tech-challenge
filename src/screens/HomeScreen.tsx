import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { TaskItem } from "../components/TaskItem";

export function HomeScreen() {
  const [input, setInput] = useState("");
  const { tasks, addTask, updateTask, toggleTaskCompleted, removeTask } = useTasks();

  function handleAdd() {
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  }

  return (
    <View style={{ flex: 1, padding: 20, marginTop: 60, backgroundColor: "#f0f0f0" }}>
      <Text style={{ fontSize: 26, textAlign: "center", marginBottom: 20, fontWeight: "600" }}>
        Minha Lista de Tarefas
      </Text>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 20,
          backgroundColor: "#fff",
          borderRadius: 8,
          padding: 8,
          alignItems: "center",
        }}
      >
        <TextInput
          style={{ flex: 1, padding: 10 }}
          placeholder="Nova tarefa"
          value={input}
          onChangeText={setInput}
        />

        <TouchableOpacity
          onPress={handleAdd}
          style={{ padding: 10, marginLeft: 8 }}
        >
          <Text style={{ color: "#007AFF", fontWeight: "500" }}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={() => (
          <Text style={{ textAlign: "center", marginTop: 50, color: "#666" }}>
            Nenhuma tarefa ainda.
          </Text>
        )}
        ListHeaderComponent={() => (
          tasks.length ? (
            <Text style={{ marginBottom: 10, fontWeight: "500" }}>
              {tasks.length} {tasks.length === 1 ? "tarefa" : "tarefas"}
            </Text>
          ) : null
        )}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onDelete={() => removeTask(item.id)}
            onUpdate={(title) => updateTask(item.id, title)}
            onToggle={() => toggleTaskCompleted(item.id)}
          />
        )}
      />
    </View>
  );
}