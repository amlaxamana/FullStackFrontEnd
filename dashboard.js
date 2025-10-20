import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


import Homescreen from "./pages/HomeScreen";
import Register from "./pages/RegisterPage";
import Review from "./pages/reviewpage";
import ViewUser from "./pages/userlistpage";
import EditUser from "./pages/edituserpage";

const stack = createNativeStackNavigator();


export default function Dashboard() {
  return (
    <NavigationContainer>
      <stack.Navigator initialRouteName="Home">
        <stack.Screen name="Home" component={Homescreen}/>
        <stack.Screen name="Register" component={Register}/>
        <stack.Screen name="Review" component={Review}/>
        <stack.Screen name="ViewUser" component={ViewUser}/>
        <stack.Screen name="EditUser" component={EditUser}/>
      </stack.Navigator>
    </NavigationContainer>
  );
}


