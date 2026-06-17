import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function CountryChip({
  label,
  selected,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        selected && styles.activeChip,
      ]}
    >
      <Text
        style={[
          styles.text,
          selected && styles.activeText,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 30,
    marginRight: 10,
    elevation: 3,
  },

  activeChip: {
    backgroundColor: "#4F46E5",
  },

  text: {
    fontWeight: "600",
    color: "#111827",
  },

  activeText: {
    color: "#fff",
  },
});