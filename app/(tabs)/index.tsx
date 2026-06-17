import React, {
  useMemo,
  useState,
} from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ScrollView,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { router } from "expo-router";

import { universities } from "./data";

import UniversityCard from "../../components/ui/UniversityCard";
import SearchBar from "../../components/ui/SearchBar";
import CountryChip from "../../components/ui/CountryChip";
import FeaturedCard from "../../components/ui/FeaturedCard";

const countries = [
  "All",
  "USA",
  "Canada",
  "UK",
  "Australia",
  "Germany",
  "Singapore",
];

export default function HomeScreen() {
  const [search, setSearch] =
    useState("");

  const [country, setCountry] =
    useState("All");

  const filtered =
    useMemo(() => {
      return universities.filter(
        (item) => {
          const searchMatch =
            item.university
              .toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            item.country
              .toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const countryMatch =
            country === "All"
              ? true
              : item.country ===
                country;

          return (
            searchMatch &&
            countryMatch
          );
        }
      );
    }, [search, country]);

  const featured =
    universities.filter(
      (item) => item.featured
    );

  return (
    <FlatList
      data={filtered}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={
        false
      }
      contentContainerStyle={{
        paddingBottom: 50,
      }}
      ListHeaderComponent={
        <>
          <LinearGradient
            colors={[
              "#4338CA",
              "#7C3AED",
            ]}
            style={styles.header}
          >
            <Text
              style={styles.heading}
            >
              🎓 Study Bridge
            </Text>

            <Text
              style={styles.subHeading}
            >
              Find Your Dream
              University
            </Text>
          </LinearGradient>

          <SearchBar
            value={search}
            onChangeText={
              setSearch
            }
          />

          <View
            style={
              styles.sectionContainer
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Featured
              Universities
            </Text>

            <FlatList
              horizontal
              data={featured}
              keyExtractor={(
                item
              ) => item.id}
              showsHorizontalScrollIndicator={
                false
              }
              renderItem={({
                item,
              }) => (
                <FeaturedCard
                  item={item}
                />
              )}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={
              false
            }
            contentContainerStyle={{
              paddingHorizontal: 15,
            }}
          >
            {countries.map(
              (item) => (
                <CountryChip
                  key={item}
                  label={item}
                  selected={
                    country ===
                    item
                  }
                  onPress={() =>
                    setCountry(
                      item
                    )
                  }
                />
              )
            )}
          </ScrollView>

          <Text
            style={
              styles.listTitle
            }
          >
            Top Universities
          </Text>
        </>
      }
      renderItem={({ item }) => (
        <UniversityCard
          item={item}
          onPress={() =>
            router.push({
              pathname:
                "/details",
              params: {id: item.id},
            })
          }
        />
      )}
    />
  );
}

const styles =
  StyleSheet.create({
    header: {
      paddingTop: 70,
      paddingBottom: 40,
      paddingHorizontal: 20,
      borderBottomLeftRadius: 30,
      borderBottomRightRadius: 30,
    },

    heading: {
      color: "#fff",
      fontSize: 34,
      fontWeight: "700",
    },

    subHeading: {
      color: "#E5E7EB",
      marginTop: 10,
      fontSize: 16,
    },

    sectionContainer: {
      marginTop: 25,
      marginBottom: 20,
      paddingLeft: 15,
    },

    sectionTitle: {
      fontSize: 22,
      fontWeight: "700",
      marginBottom: 15,
    },

    listTitle: {
      fontSize: 22,
      fontWeight: "700",
      marginHorizontal: 15,
      marginVertical: 20,
    },
  });