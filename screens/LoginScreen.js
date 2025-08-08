import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import axios from "axios";
import { useToast } from "react-native-toast-notifications";
import { UserContext } from "../context/userContext";
import { CommonActions } from "@react-navigation/native";

export default function LoginScreen({ navigation }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const APIURL = "http:// 192.168.205.52:8869/api/auth";
  const toast = useToast();
  const { setUser } = useContext(UserContext);

  const successToastOptions = {
    type: "success",
    placement: "top",
    duration: 4000,
    offset: 30,
    animationType: "slide-in",
  };

  const errorToastOptions = {
    type: "error",
    placement: "top",
    duration: 4000,
    offset: 30,
    animationType: "slide-out",
  };

  const login = async () => {
    try {
      // Add login logic here
      const response = await axios.post(`${APIURL}/login`, {
        email: email.trim(),
        password,
      });
      if (response.data.success) {
        toast.show("User logged in successfully", successToastOptions);
        setUser(response.data.user);
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: "Currency Converter" }],
          })
        );
      } else {
        toast.show(response.data.message, errorToastOptions);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const register = async () => {
    try {
      // Add register logic here

      const response = await axios.post(`${APIURL}/register`, {
        name,
        email: email.trim(),
        password,
      });
      if (response.data.success) {
        setIsRegister(false);
        toast.show("User registered successfully", successToastOptions);
        setName("");
        setEmail("");
        setPassword("");
      } else {
        toast.show(response.data.message, errorToastOptions);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isRegister ? "Register" : "Login"}</Text>

      {isRegister && (
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#bbb"
          value={name}
          onChangeText={setName}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#bbb"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#bbb"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={isRegister ? register : login}
      >
        <Text style={styles.buttonText}>
          {isRegister ? "Sign Up" : "Login"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsRegister(!isRegister)}>
        <Text style={styles.toggleText}>
          {isRegister
            ? "Already have an account? Login"
            : "Don't have an account? Register"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export const screenOptions = ({ navigation }) => {
  return {
    headerTitle: "Login",
    headerStyle: {
      backgroundColor: "#6200ea",
    },
    headerTintColor: "#fff",
    headerTitleStyle: {
      fontWeight: "bold", // Add this line
    },
  };
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    backgroundColor: "#1e1e1e",
    color: "white",
    padding: 12,
    fontSize: 18,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#03DAC5",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
  toggleText: {
    color: "#bbb",
    marginTop: 15,
    fontSize: 16,
  },
});
