import { Tabs } from "expo-router";
import React from "react";

const Dashboard = () => {
  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
      <Tabs.Screen name="create" options={{ title: "Create" }} />
      <Tabs.Screen name="post" options={{ title: "Post" }} />
    </Tabs>
  );
};

export default Dashboard;
