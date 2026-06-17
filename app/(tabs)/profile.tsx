import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            VP
          </Text>
        </View>

        <Text style={styles.name}>
          Vijay Patil
        </Text>

        <Text style={styles.subtitle}>
          Future Global Student
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Preferred Country
        </Text>

        <Text style={styles.cardValue}>
          Canada 🇨🇦
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Dream Course
        </Text>

        <Text style={styles.cardValue}>
          Computer Science
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Application Status
        </Text>

        <Text style={styles.cardValue}>
          In Progress
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Saved Universities
        </Text>

        <Text style={styles.cardValue}>
          0
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  header: {
    backgroundColor: "#4F46E5",
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#4F46E5",
  },

  name: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 15,
  },

  subtitle: {
    color: "#E5E7EB",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginTop: 15,
    padding: 20,
    borderRadius: 20,
    elevation: 4,
  },

  cardTitle: {
    color: "#6B7280",
    marginBottom: 10,
  },

  cardValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
});