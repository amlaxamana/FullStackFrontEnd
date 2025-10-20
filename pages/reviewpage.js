import React from "react";
import { View, Text, Button } from "react-native";
import axios from "axios";
export default function Review({ route, navigation }) {
    const { formData } = route.params;


    const handleSubmit = async () => {
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/usersign/api/Users/",
                formData
            )
            navigation.goBack();
        } catch (err) {
            console.log("Error")
        }
    };

    return (
        <View>
            <Text>Review Page</Text>

            <Text>Course: {formData.Course}</Text>
            <Text>StudentID: {formData.student_id}</Text>

            <Button
                title="Go back and Edit"
                onPress={() => navigation.navigate("Register")} />

            <View>
                <Button
                title="Submit" onPress={handleSubmit} />
            </View>

        </View>
    );
}
