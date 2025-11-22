import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Log In Now</Text>
      <Text style={styles.subtitle}>
        Please login to continue using our app
      </Text>

     <TextInput
  style={styles.input}
  placeholder="Email"
  placeholderTextColor="#6B7280"
  color="#111827"
     />

    <TextInput
  style={styles.input}
  placeholder="Password"
  placeholderTextColor="#6B7280"
  color="#111827"
  secureTextEntry
/>


      <Text style={styles.forgot}>Forgot Password?</Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("Welcome")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Don’t have an account?{" "}
        <Text
          style={styles.linkText}
          onPress={() => navigation.navigate("Signup")}
        >
          Sign Up
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 25,
  },
  title: {
    fontSize: 26,
    color: "#1E3A8A",
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitle: {
    color: "#6B7280",
    marginBottom: 25,
    textAlign: "center",
    fontSize: 14,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 15,
    backgroundColor: "#F9FAFB",
    opacity: 100
  },
  forgot: {
    alignSelf: "flex-end",
    color: "#1E40AF",
    fontSize: 13,
    marginBottom: 25,
  },
  button: {
    backgroundColor: "#1E3A8A",
    width: "100%",
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  footer: {
    color: "#6B7280",
    fontSize: 14,
  },
  linkText: {
    color: "#1E40AF",
    fontWeight: "bold",
  },
});
