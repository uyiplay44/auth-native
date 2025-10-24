import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";

const Layout = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <>
      <StatusBar value="auto" />
      <Stack
        Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.navBackground },
          headerTitleStyle: { fontSize: 15 },
          headerTitleAlign: "center",
          headerTintColor: theme.iconColor,
        }}
      >
        <Stack.Screen name="index" options={{ title: "Home" }} />
        {/* <Stack.Screen name="dashboard" options={{ headerShown: false }} /> */}
      </Stack>
    </>
  );
};

export default Layout;

// const styles = StyleSheet.create({});
