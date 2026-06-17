import React, {
  useCallback,
  useState,
} from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";

import { useFocusEffect } from "@react-navigation/native";

import { universities } from "./data";

import UniversityCard from "../../components/ui/UniversityCard";

import { getFavorites } from "./utils/storage";

import { router } from "expo-router";

export default function FavoritesScreen() {
  const [favoriteData, setFavoriteData] =
    useState<any[]>([]);

  const loadFavorites =
    async () => {
      const ids =
        await getFavorites();

      const filtered =
        universities.filter(
          (item) =>
            ids.includes(item.id)
        );

      setFavoriteData(filtered);
    };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const EmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>
        ❤️
      </Text>

      <Text style={styles.emptyTitle}>
        No Favorites Yet
      </Text>

      <Text style={styles.emptyText}>
        Save universities to access
        them quickly later.
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        My Favorites
      </Text>

      <FlatList
        data={favoriteData}
        keyExtractor={(item) =>
          item.id
        }
        ListEmptyComponent={
          <EmptyComponent />
        }
        renderItem={({ item }) => (
          <UniversityCard
            item={item}
            onPress={() =>
              router.push({
                pathname:
                  "/details",
                params: item,
              })
            }
          />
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
    color: "#111827",
    marginTop: 50,
    marginBottom: 20,
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 120,
  },

  emptyEmoji: {
    fontSize: 70,
  },

  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 15,
  },

  emptyText: {
    color: "#6B7280",
    textAlign: "center",
    marginTop: 10,
    paddingHorizontal: 30,
  },
});