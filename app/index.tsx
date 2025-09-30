import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function FuturisticLogin() {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const router = useRouter();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  const handleLoginPress = () => {
    // Remplace la stack par /menu pour empêcher le retour au login
    router.replace("/Assistance");
  };

  const handleRegisterPress = () => {
    // Navigation normale vers l'écran d'inscription (crée app/register.tsx si nécessaire)
    router.push("/inscription");
  };

  return (
    <View style={styles.container}>
      {/* === TITRE === */}
      <Text style={styles.title}>Khalil Tech</Text>

      {/* === FORMULAIRE === */}
      <LinearGradient colors={["#004746", "#111111"]} style={styles.form}>
        <TextInput
          placeholder="Nom d'utilisateur"
          placeholderTextColor="#888"
          style={styles.input}
        />
        <TextInput
          placeholder="Mot de passe"
          placeholderTextColor="#888"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={handleLoginPress}>
          <Text style={styles.buttonText}>Se connecter</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { backgroundColor: "#222", marginTop: 8 }]} onPress={handleRegisterPress}>
          <Text style={[styles.buttonText, { color: "#fff" }]}>S'inscrire</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* === Animated K Shape === */}
      <Animated.View
        style={[styles.kContainer, { transform: [{ scale: pulseAnim }] }]}
      >
        <View style={styles.kStem} />
        <View style={styles.kUpperArm} />
        <View style={styles.kLowerArm} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#00fff7",
    marginBottom: 30,
    textShadowColor: "#00fff7",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  form: {
    width: "85%",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 40,
    shadowColor: "#00fff7",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 20,
  },
  input: {
    width: "100%",
    backgroundColor: "#1c1c1c",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    color: "#fff",
    borderWidth: 1,
    borderColor: "#00fff7",
  },
  button: {
    width: "100%",
    backgroundColor: "#00fff7",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },
  kContainer: {
    width: 120,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#00fff7",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 20,
  },
  kStem: {
    width: 20,
    height: 100,
    backgroundColor: "#00fff7",
    position: "absolute",
    left: 30,
  },
  kUpperArm: {
    width: 60,
    height: 20,
    backgroundColor: "#00fff7",
    position: "absolute",
    left: 50,
    top: 20,
    transform: [{ rotate: "-45deg" }],
  },
  kLowerArm: {
    width: 60,
    height: 20,
    backgroundColor: "#00fff7",
    position: "absolute",
    left: 50,
    bottom: 20,
    transform: [{ rotate: "45deg" }],
  },
});