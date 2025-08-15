import React from "react";
import { StatusBar } from "expo-status-bar";
import "../global.css";
import Routes from "./routes/Routes";
import { PaperProvider } from "react-native-paper";
import { AppTheme } from "./theme/AppTheme";
import { Provider } from "react-redux";
import { store } from "./redux/store";

export default function App() {
  return (
    <Provider store={store}>
      <PaperProvider theme={AppTheme}>
        <Routes />
        <StatusBar style="auto" />
      </PaperProvider>
    </Provider>
  );
}
