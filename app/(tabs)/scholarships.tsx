import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";

const scholarships = [
  {
    id: "1",
    title: "Harvard Financial Aid",
    country: "USA",
    amount: "$25,000",
  },
  {
    id: "2",
    title: "Oxford Reach Scholarship",
    country: "UK",
    amount: "$20,000",
  },
  {
    id: "3",
    title: "University of Toronto Award",
    country: "Canada",
    amount: "$15,000",
  },
  {
    id: "4",
    title: "Melbourne International Grant",
    country: "Australia",
    amount: "$18,000",
  },
  {
    id: "5",
    title: "NUS Scholarship",
    country: "Singapore",
    amount: "$22,000",
  },
];

export default function ScholarshipsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        🎓 Scholarships
      </Text>

      <FlatList
        data={scholarships}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>
              {item.title}
            </Text>

            <Text style={styles.country}>
              🌍 {item.country}
            </Text>

            <Text style={styles.amount}>
              {item.amount}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 15,
  },

  heading: {
    fontSize: 30,
    fontWeight: "700",
    marginTop: 50,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 5,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
  },

  country: {
    marginTop: 8,
    color: "#6B7280",
  },

  amount: {
    marginTop: 12,
    color: "#10B981",
    fontWeight: "700",
    fontSize: 20,
  },
});