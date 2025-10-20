import { View, Text, Button, TextInput } from "react-native";
import { useState } from "react";
import axios from "axios";


export default function EditUser({ route }) {
    const { user } = route.params;

    const [Course, setCourse] = useState(user.Course);
    const [StudentID, setStudentID] = useState(user.student_id);

    const handleUpdate = () => {
        axios.put(`http://127.0.0.1:8000/usersign/api/users/${user.id}/`,{
            Course: Course,
            student_id:StudentID,
        })
    }
    return (
        <View>
            <TextInput
            value={Course}
            onChangeText={setCourse}/>

            <TextInput
            value={StudentID}
            onChangeText={setStudentID}/>

            <Button
            title="Update Record"
            onPress={handleUpdate}/>

        </View>
    );
}
