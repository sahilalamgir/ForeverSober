import React from "react";
import { View, StyleSheet, Animated } from "react-native";
import TaskItem from "./TaskItem";

interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  icon: string;
}

interface TasksListProps {
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  fadeAnim?: Animated.Value;
}

const TasksList: React.FC<TasksListProps> = ({
  tasks,
  onToggleTask,
  fadeAnim,
}) => {
  return (
    <Animated.View
      style={[
        styles.container,
        fadeAnim && {
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [30, 0],
              }),
            },
          ],
        },
      ]}
    >
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggleTask} />
      ))}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});

export default TasksList;
