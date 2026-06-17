import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function UniversityCard({
  item,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.card}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>
              🏆 {item.ranking}
            </Text>
          </View>

          <View style={styles.countryBadge}>
            <Text style={styles.countryText}>
              {item.country}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>
          {item.university}
        </Text>

        <Text style={styles.description}>
          {item.description}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.fees}>
            💰 {item.tuitionFees}
          </Text>

          <Text style={styles.students}>
            👨‍🎓 {item.students}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.duration}>
            ⏳ {item.duration}
          </Text>

          <Text style={styles.details}>
            View Details →
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 20,
    elevation: 8,
  },

  image: {
    width: "100%",
    height: 220,
  },

  content: {
    padding: 18,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  rankBadge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  rankText: {
    color: "#4338CA",
    fontWeight: "700",
  },

  countryBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  countryText: {
    color: "#166534",
    fontWeight: "700",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },

  description: {
    color: "#6B7280",
    lineHeight: 22,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },

  fees: {
    fontWeight: "700",
    color: "#111827",
  },

  students: {
    color: "#4B5563",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    alignItems: "center",
  },

  duration: {
    color: "#4B5563",
    fontWeight: "600",
  },

  details: {
    color: "#4F46E5",
    fontWeight: "700",
  },
});