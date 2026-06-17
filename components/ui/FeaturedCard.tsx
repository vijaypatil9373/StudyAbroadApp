import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

export default function FeaturedCard({
  item,
}: any) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.overlay}>
        <View style={styles.rankBadge}>
          <Text style={styles.rankText}>
            {item.qsRanking}
          </Text>
        </View>

        <Text style={styles.title}>
          {item.university}
        </Text>

        <Text style={styles.country}>
          📍 {item.country}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 320,
    height: 220,
    borderRadius: 24,
    overflow: "hidden",
    marginRight: 15,
    elevation: 8,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 18,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  rankBadge: {
    backgroundColor: "#F59E0B",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 10,
  },

  rankText: {
    color: "#fff",
    fontWeight: "700",
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },

  country: {
    color: "#E5E7EB",
    marginTop: 6,
  },
});