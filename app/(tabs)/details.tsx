import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import { universities } from "./data";

import {
  getFavorites,
  saveFavorites,
} from "./utils/storage";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();

  const university = universities.find(
    (item) => item.id === id
  );

  const [isFavorite, setIsFavorite] =
    useState(false);

  useEffect(() => {
    checkFavorite();
  }, []);

  const checkFavorite = async () => {
    const favorites =
      await getFavorites();

    setIsFavorite(
      favorites.includes(id)
    );
  };

  const toggleFavorite = async () => {
    let favorites =
      await getFavorites();

    if (favorites.includes(id)) {
      favorites = favorites.filter(
        (favId: string) =>
          favId !== id
      );

      setIsFavorite(false);
    } else {
      favorites.push(id);

      setIsFavorite(true);
    }

    await saveFavorites(favorites);
  };

  const openWebsite = () => {
    if (university?.website) {
      Linking.openURL(
        university.website
      );
    }
  };

  const applyNow = () => {
    Alert.alert(
      "Apply Now",
      `Visit ${university?.university} website to apply.`
    );
  };

  if (!university) {
    return (
      <View style={styles.center}>
        <Text>
          University Not Found
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
    >
      <Image
        source={{
          uri: university.image,
        }}
        style={styles.heroImage}
      />

      <TouchableOpacity
        style={styles.favoriteBtn}
        onPress={toggleFavorite}
      >
        <Text
          style={
            styles.favoriteText
          }
        >
          {isFavorite
            ? "❤️"
            : "🤍"}
        </Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>
          {university.university}
        </Text>

        <Text style={styles.location}>
          📍 {university.city},{" "}
          {university.country}
        </Text>

        <View
          style={styles.statsContainer}
        >
          <View
            style={styles.statCard}
          >
            <Text
              style={
                styles.statLabel
              }
            >
              Ranking
            </Text>

            <Text
              style={
                styles.statValue
              }
            >
              {
                university.ranking
              }
            </Text>
          </View>

          <View
            style={styles.statCard}
          >
            <Text
              style={
                styles.statLabel
              }
            >
              QS Rank
            </Text>

            <Text
              style={
                styles.statValue
              }
            >
              {
                university.qsRanking
              }
            </Text>
          </View>

          <View
            style={styles.statCard}
          >
            <Text
              style={
                styles.statLabel
              }
            >
              Students
            </Text>

            <Text
              style={
                styles.statValue
              }
            >
              {
                university.students
              }
            </Text>
          </View>

          <View
            style={styles.statCard}
          >
            <Text
              style={
                styles.statLabel
              }
            >
              Acceptance
            </Text>

            <Text
              style={
                styles.statValue
              }
            >
              {
                university.acceptanceRate
              }
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text
            style={styles.cardTitle}
          >
            Tuition Fees
          </Text>

          <Text
            style={styles.cardText}
          >
            💰{" "}
            {
              university.tuitionFees
            }
          </Text>
        </View>

        <View style={styles.card}>
          <Text
            style={styles.cardTitle}
          >
            Scholarship
          </Text>

          <Text
            style={styles.cardText}
          >
            🎓{" "}
            {
              university.scholarships
            }
          </Text>
        </View>

        <View style={styles.card}>
          <Text
            style={styles.cardTitle}
          >
            About University
          </Text>

          <Text
            style={styles.description}
          >
            {
              university.details
            }
          </Text>
        </View>

        <View style={styles.card}>
          <Text
            style={styles.cardTitle}
          >
            Courses
          </Text>

          <View
            style={
              styles.courseContainer
            }
          >
            {university.courses.map(
              (
                course,
                index
              ) => (
                <View
                  key={index}
                  style={
                    styles.courseChip
                  }
                >
                  <Text>
                    {course}
                  </Text>
                </View>
              )
            )}
          </View>
        </View>

        <TouchableOpacity
          style={
            styles.websiteButton
          }
          onPress={openWebsite}
        >
          <Text
            style={
              styles.buttonText
            }
          >
            Visit Website
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={
            styles.applyButton
          }
          onPress={applyNow}
        >
          <Text
            style={
              styles.buttonText
            }
          >
            Apply Now
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F3F4F6",
    },

    center: {
      flex: 1,
      justifyContent:
        "center",
      alignItems: "center",
    },

    heroImage: {
      width: "100%",
      height: 280,
    },

    favoriteBtn: {
      position: "absolute",
      top: 50,
      right: 20,
      backgroundColor:
        "#fff",
      width: 50,
      height: 50,
      borderRadius: 25,
      justifyContent:
        "center",
      alignItems: "center",
      elevation: 5,
    },

    favoriteText: {
      fontSize: 24,
    },

    content: {
      padding: 20,
    },

    title: {
      fontSize: 28,
      fontWeight: "700",
      color: "#111827",
    },

    location: {
      color: "#6B7280",
      marginTop: 5,
      marginBottom: 20,
    },

    statsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent:
        "space-between",
    },

    statCard: {
      width: "48%",
      backgroundColor:
        "#fff",
      borderRadius: 18,
      padding: 15,
      marginBottom: 12,
      elevation: 4,
    },

    statLabel: {
      color: "#6B7280",
    },

    statValue: {
      fontWeight: "700",
      fontSize: 18,
      marginTop: 8,
    },

    card: {
      backgroundColor:
        "#fff",
      padding: 18,
      borderRadius: 18,
      marginTop: 12,
      elevation: 4,
    },

    cardTitle: {
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 10,
    },

    cardText: {
      fontSize: 16,
      fontWeight: "600",
    },

    description: {
      lineHeight: 24,
      color: "#4B5563",
    },

    courseContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
    },

    courseChip: {
      backgroundColor:
        "#EEF2FF",
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
      marginRight: 8,
      marginBottom: 8,
    },

    websiteButton: {
      backgroundColor:
        "#4F46E5",
      padding: 18,
      borderRadius: 18,
      marginTop: 20,
      alignItems: "center",
    },

    applyButton: {
      backgroundColor:
        "#10B981",
      padding: 18,
      borderRadius: 18,
      marginTop: 12,
      marginBottom: 40,
      alignItems: "center",
    },

    buttonText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 16,
    },
  });