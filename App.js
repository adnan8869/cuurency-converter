import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import LoginScreen, {
  screenOptions as loginScreenOptions,
} from "./screens/LoginScreen"; // Import the login screen
import CurrencyConverter, {
  screenOptions as currencyConverterScreenOptions,
} from "./screens/CurrencyConverter"; // Import the currency converter screen
import { ToastProvider } from "react-native-toast-notifications";
import { UserProvider, UserContext } from "./context/userContext";

const Stack = createStackNavigator();

export default function App() {
  return (
    <UserProvider>
      <ToastProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Currency Converter">
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={loginScreenOptions}
            />
            <Stack.Screen
              name="Currency Converter"
              component={CurrencyConverter}
              options={currencyConverterScreenOptions}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </ToastProvider>
    </UserProvider>
  );
}
