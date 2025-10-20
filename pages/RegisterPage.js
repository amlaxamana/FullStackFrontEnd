import React from "react";
import { View, Text, Button, TextInput } from "react-native";
import {useState} from "react";

export default function Register({ navigation }) {

    const[formData, setFormData] = useState({
        Course:"",
        student_id:"",
    });

    const handleChange = (field, value) => {
        setFormData({...formData, [field]: value})
    };

    return (
        <View>
            <TextInput
            placeholder="Course"
            value={formData.Course}
            onChangeText={(text)=> handleChange("Course",text)}/>

            <TextInput
            placeholder="StudentID"
            value={formData.student_id}
            onChangeText={(text)=> handleChange("student_id",text)}/>

            <Button
            title="Review and Submit"
            onPress={() => navigation.navigate("Review",{formData})}/>

        </View>
    );
}
