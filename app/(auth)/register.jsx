import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text } from "react-native";
import ThemeView from "../../components/ThemeView";

const Register = () => {
  return (
    <ThemeView style={styles.container}>
      <Text style={styles.text}>Register Your Account</Text>
      <Link href="/register"> Register</Link>
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    fontSize: 20,
    marginBottom: 20,
  },
  text: {
    fontSize: 20,
    padding: 10,
    marginTop: 20,
  },
});

export default Register;
