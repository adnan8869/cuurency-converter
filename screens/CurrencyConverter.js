import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
} from "react-native";
import axios from "axios";
import DropDownPicker from "react-native-dropdown-picker";
import { Ionicons } from "@expo/vector-icons";
import { UserContext } from "../context/userContext";

export default function CurrencyConverter({ navigation }) {
  const [info, setInfo] = useState({});
  const [input, setInput] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PKR");
  const [options, setOptions] = useState([]);
  const [output, setOutput] = useState("");
  const [openFrom, setOpenFrom] = useState(false);
  const [openTo, setOpenTo] = useState(false);

  useEffect(() => {
    axios
      .get(
        `https://v6.exchangerate-api.com/v6/bd9cea59effa95a99f37fea7/latest/${from}`
      )
      .then((res) => {
        setInfo(res.data.conversion_rates);
        setOptions(Object.keys(res.data.conversion_rates));
      })
      .catch((error) => {
        console.error("API Error:", error);
        Alert.alert("Error", "Failed to fetch currency data.");
      });
  }, [from]);

  function convert() {
    if (!input || isNaN(input)) {
      Alert.alert("Error", "Please enter a valid amount.");
      return;
    }
    if (!info || !info[to]) {
      Alert.alert("Error", "Currency data not loaded. Try again.");
      return;
    }
    const rate = info[to];
    const result = parseFloat(input) * rate;
    setOutput(result.toFixed(2));
  }

  function flip() {
    setFrom(to);
    setTo(from);
  }

  return (
    <View style={styles.container}>
      <StatusBar />
      <TouchableOpacity
        onPress={() => navigation.navigate("Login")}
        style={styles.loginButton}
      >
        <Text style={styles.loginText}>Go to Login</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Currency Converter</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter amount"
          keyboardType="numeric"
          value={input}
          onChangeText={setInput}
        />
      </View>

      <View style={styles.dropdownContainer}>
        <View style={styles.dropdownWrapper}>
          <Text style={styles.label}>From</Text>
          <DropDownPicker
            open={openFrom}
            setOpen={setOpenFrom}
            value={from}
            items={options.map((currency) => ({
              label: currency.toUpperCase(),
              value: currency,
            }))}
            containerStyle={styles.dropdown}
            onSelectItem={(item) => setFrom(item.value)}
          />
        </View>

        <TouchableOpacity onPress={flip} style={styles.switchButton}>
          <Ionicons name="swap-horizontal" size={30} color="white" />
        </TouchableOpacity>

        <View style={styles.dropdownWrapper}>
          <Text style={styles.label}>To</Text>
          <DropDownPicker
            open={openTo}
            setOpen={setOpenTo}
            value={to}
            items={options.map((currency) => ({
              label: currency.toUpperCase(),
              value: currency,
            }))}
            containerStyle={styles.dropdown}
            onSelectItem={(item) => setTo(item.value)}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.convertButton} onPress={convert}>
        <Text style={styles.convertText}>Convert</Text>
      </TouchableOpacity>

      <Text style={styles.resultText}>
        {input && output
          ? `${input} ${from.toUpperCase()} = ${output} ${to.toUpperCase()}`
          : ""}
      </Text>
    </View>
  );
}

export const screenOptions = ({ navigation }) => {
  const { user, logoutUser } = useContext(UserContext);
  return {
    title: "Currency Converter",
    headerStyle: {
      backgroundColor: "#6200ea",
    },
    headerTintColor: "#fff",
    headerTitleStyle: {
      fontWeight: "bold", // Add this line
    },
    headerRight: () => (
      <View style={styles.headerButtons}>
        {user ? (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <TouchableOpacity onPress={() => logoutUser()}>
              <Text style={styles.headerText}>Logout</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.headerText}>Login</Text>
          </TouchableOpacity>
        )}
      </View>
    ),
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
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 15,
  },
  label: {
    color: "#bbb",
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#1e1e1e",
    color: "white",
    padding: 10,
    fontSize: 18,
    borderRadius: 10,
  },
  dropdownContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  dropdownWrapper: {
    width: "40%",
  },
  switchButton: {
    backgroundColor: "#6200ea",
    padding: 10,
    borderRadius: 10,
  },
  convertButton: {
    marginTop: 20,
    backgroundColor: "#03DAC5",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  convertText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
  resultText: {
    fontSize: 20,
    color: "white",
    marginTop: 20,
    fontWeight: "bold",
  },
  headerButtons: {
    flexDirection: "row",
    marginRight: 15,
  },
  headerText: {
    color: "#fff",
    fontSize: 16,
    marginHorizontal: 10,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 50,
    backgroundColor: "#f0a500",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
