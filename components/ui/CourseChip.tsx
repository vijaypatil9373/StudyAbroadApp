import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  course: string;
};

export default function CourseChip({
  course,
}: Props) {
  return (
    <View style={styles.chip}>
      <Text style={styles.text}>
        {course}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 25,
    marginRight: 8,
    marginBottom: 8,
  },

  text: {
    color: "#4338CA",
    fontWeight: "600",
  },
});