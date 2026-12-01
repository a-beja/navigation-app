import { useFonts } from "expo-font";
import { Link, Slot, SplashScreen } from 'expo-router';
import { cssInterop } from "nativewind";
import { useEffect } from "react";
import { StatusBar } from "react-native";
import "./global.css";

cssInterop(Link, { className: "style" });

SplashScreen.preventAutoHideAsync();


const RootLayout = () => {

  const [loaded, error] = useFonts({
    "WorkSans-Black": require("../../assets/fonts/WorkSans-Black.ttf"),
    "WorkSans-Light": require("../../assets/fonts/WorkSans-Light.ttf"),
    "WorkSans-Medium": require("../../assets/fonts/WorkSans-Medium.ttf"),
  });

  useEffect(() => {
    if( loaded || error ) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if( !loaded && !error ) return null;

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Slot />
      {/* To fix iOS stack bar due to the liquid glass style */}
      {/* <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#ffffff' },
          headerTransparent: false,
        }}
      /> */}
    </>
  );
};

export default RootLayout;