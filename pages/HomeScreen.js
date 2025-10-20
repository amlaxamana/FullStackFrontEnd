import React from "react";
import { View, Text, Button } from "react-native";

export default function Homescreen({ navigation }) {
    return (
        <View>
            <Button
                title="Add User"
                onPress={() => navigation.navigate("Register")} />
            <Button
                title="View User"
                onPress={() => navigation.navigate("ViewUser")} />

        </View>
    );
}
