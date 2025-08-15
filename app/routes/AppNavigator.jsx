import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screens/Home";
import Player from "../screens/Player";

const AppNavigator = () => {
  const App = createNativeStackNavigator();

  return (
    <App.Navigator initialRouteName="Home">
      <App.Screen name="Home" component={Home} />
      <App.Screen
        name="Player"
        component={Player}
        options={{ headerShown: false, unmountOnBlur: true }}
      />
    </App.Navigator>
  );
};

export default AppNavigator;
