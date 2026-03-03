import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { useState } from "react";
import { Task } from "../types/Task";

interface Props {
  task: Task;
  onDelete: () => void;
  onUpdate: (title: string) => void;
  onToggle: () => void;
}

export function TaskItem({ task, onDelete, onUpdate, onToggle }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.title);

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        padding: 12,
        backgroundColor: "#fff",
        borderRadius: 8,
        elevation: 2,
      }}
    >
      <TouchableOpacity onPress={onToggle} style={{ marginRight: 12 }}>
        <Text style={{ fontSize: 18 }}>
          {task.completed ? "☑" : "☐"}
        </Text>
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          value={text}
          onChangeText={setText}
          style={{
            flex: 1,
            borderWidth: 1,
            padding: 8,
            borderRadius: 4,
          }}
        />
      ) : (
        <Text
          style={{
            flex: 1,
            textDecorationLine: task.completed ? "line-through" : "none",
            color: task.completed ? "#999" : "#000",
          }}
        >
          {task.title}
        </Text>
      )}

      <TouchableOpacity
        onPress={() => {
          if (isEditing) onUpdate(text);
          setIsEditing(!isEditing);
        }}
      >
        <Text style={{ marginHorizontal: 8, color: "#007AFF" }}>
          {isEditing ? "Salvar" : "Editar"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onDelete}>
        <Text style={{ color: "#FF3B30" }}>Remover</Text>
      </TouchableOpacity>
    </View>
  );
}