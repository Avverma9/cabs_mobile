// components/LoadingScreen.tsx

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';

export default function LoadingScreen() {
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const driveLine1 = useRef(new Animated.Value(0)).current;
  const driveLine2 = useRef(new Animated.Value(0)).current;
  const driveLine3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -10,
          duration: 300,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 300,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ])
    ).start();

    const animateDrive = (anim: Animated.Value, delay: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 1500,
            delay,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    animateDrive(driveLine1, 100);
    animateDrive(driveLine2, 200);
    animateDrive(driveLine3, 300);
  }, []);

  const getDriveStyle = (anim: Animated.Value, distance: number) => ({
    opacity: anim,
    transform: [
      {
        translateX: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [-50, distance],
        }),
      },
    ],
  });

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Animated.Text
          style={[styles.carIcon, { transform: [{ translateY: bounceAnim }] }]}
        >
          🚕
        </Animated.Text>

        {/* Drive lines */}
        <Animated.View
          style={[styles.driveLine, styles.line1, getDriveStyle(driveLine1, 40)]}
        />
        <Animated.View
          style={[styles.driveLine, styles.line2, getDriveStyle(driveLine2, 80)]}
        />
        <Animated.View
          style={[styles.driveLine, styles.line3, getDriveStyle(driveLine3, 120)]}
        />

        <Text style={styles.title}>HRS Cabs</Text>
        <Text style={styles.loadingText}>Setting up your app, please wait...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#facc15', // yellow-400
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    alignItems: 'center',
  },
  carIcon: {
    fontSize: 64,
    marginBottom: 24,
    color: '#1f2937', // gray-800
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#1f2937', // gray-800
    marginBottom: 8,
    letterSpacing: 2,
  },
  loadingText: {
    fontSize: 18,
    color: '#374151', // gray-700
  },
  driveLine: {
    position: 'absolute',
    top: '50%',
    height: 4,
    backgroundColor: '#1f2937',
    opacity: 0,
  },
  line1: {
    width: 30,
    left: '60%',
  },
  line2: {
    width: 50,
    left: '70%',
  },
  line3: {
    width: 20,
    left: '85%',
  },
});
