import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Platform,
  StyleSheet,
  BackHandler,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import LoadingScreen from '@/components/LoadingScreen';

export default function HomeScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [canGoBack, setCanGoBack] = useState(false);
  const webViewRef = useRef<WebView>(null);
  const insets = useSafeAreaInsets();

  // Simulate loading delay
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timeout);
  }, []);

  // Android back button handling
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (canGoBack && webViewRef.current) {
          webViewRef.current.goBack(); // Go back in webview history
          return true;
        } else {
          // Show confirmation before exiting
          Alert.alert(
            'Exit App',
            'Are you sure you want to exit?',
            [
              { text: 'Cancel', style: 'cancel', onPress: () => {} },
              { text: 'Exit', style: 'destructive', onPress: () => BackHandler.exitApp() },
            ],
            { cancelable: true }
          );
          return true;
        }
      }
    );

    return () => backHandler.remove();
  }, [canGoBack]);

  return (
    <>
      <Stack.Screen options={{ headerShown: false, title: 'HRS Cabs' }} />

      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      {isLoading ? (
        <LoadingScreen />
      ) : (
        <SafeAreaView style={styles.safeContainer}>
          <View
            style={[
              styles.container,
              {
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
              },
            ]}
          >
            {Platform.OS === 'web' ? (
              <iframe
                src="https://hrscabs.vercel.app"
                style={styles.webIframe}
                title="HRS Cabs Website"
              />
            ) : (
              <WebView
                ref={webViewRef}
                source={{ uri: 'https://hrscabs.vercel.app' }}
                style={styles.webview}
                onNavigationStateChange={(navState) => {
                  setCanGoBack(navState.canGoBack);
                }}
              />
            )}
          </View>
        </SafeAreaView>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#facc15', // yellow-400
  },
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  webIframe: {
    flex: 1,
    borderWidth: 0,
    width: '100%',
    height: '100%',
  },
});
