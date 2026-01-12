import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { View, Text } from "react-native";
import { AuthContext } from "../context/AuthContext";

import AuthStack from "./AuthStack";
import TabNavigator from "./TabNavigator";

export default function AppNavigator() {
  const { token, isReady } = useContext(AuthContext);

  if (!isReady) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {token ? <TabNavigator /> : <AuthStack />}
    </NavigationContainer>
  );
}
