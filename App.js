import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "./Screens/HomeScreen.js";
import DetailScreen from "./Screens/DetailScreen.js";
import AboutScreen from "./Screens/AboutScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: "#0d0d1a" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "500", fontSize: 15 },
          // Esto elimina el ícono/logo blanco que aparece
          headerBackTitleVisible: false,
          headerLeftContainerStyle: { paddingLeft: 8 },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={({ route }) => ({
            title: route.params?.movie?.Title || "Detalle",
          })}
        />

        <Stack.Screen
          name="About"
          component={AboutScreen}
          options={{ title: "Documentación" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
