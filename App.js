import React from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";

import { RecipeProvider, useRecipes } from "./src/context/RecipeContext";
import HomeScreen from "./src/screens/HomeScreen";
import DetailsScreen from "./src/screens/DetailsScreen";
import FavoritesScreen from "./src/screens/FavoritesScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  const { colors } = useRecipes();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Recette" }} />
    </Stack.Navigator>
  );
}

function FavoritesStack() {
  const { colors } = useRecipes();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
      }}
    >
      <Stack.Screen name="FavoritesList" component={FavoritesScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Recette" }} />
    </Stack.Navigator>
  );
}

function Root() {
  const { colors, dark, favorites } = useRecipes();

  const navTheme = {
    ...(dark ? DarkTheme : DefaultTheme),
    colors: {
      ...(dark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.muted,
        }}
      >
        <Tab.Screen
          name="Accueil"
          component={HomeStack}
          options={{ tabBarIcon: () => <Text style={{ fontSize: 18 }}>🍳</Text> }}
        />
        <Tab.Screen
          name="Favoris"
          component={FavoritesStack}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 18 }}>❤️</Text>,
            tabBarBadge: favorites.length > 0 ? favorites.length : undefined,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <RecipeProvider>
        <Root />
      </RecipeProvider>
    </SafeAreaProvider>
  );
}
