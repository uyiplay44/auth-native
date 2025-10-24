import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import Photo from "../assets/yourdream.jpg"; // Adjust the path as necessary
import ThemeView from "../components/ThemeView";

const Home = () => {
  return (
    <ThemeView style={styles.container}>
      <View>
        <Image source={Photo} alt="yourdrea" style={styles.img} />
      </View>
      <Text style={styles.text}>Home</Text>
      <Text style={styles.text}>Welcome Home</Text>
      <Link href="/login" style={styles.link}>
        Login
      </Link>
      <Link href="/register" style={styles.link}>
        Register
      </Link>
    </ThemeView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    display: "flex",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    color: "#fff",
  },
  text: {
    color: "#000000",
    fontSize: 15,
  },
  img: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 40,
  },
  link: {
    padding: 10,
    marginTop: 20,
    textDecorationLine: "underline",
    fontSize: 16,
  },
});
