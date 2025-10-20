import { View, Text, FlatList, Button } from "react-native";
import axios from "axios";
import { useState, useEffect } from "react";


export default function ViewUser({ navigation }) {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/usersign/api/RegisteredUsers/")
            .then((res) => {
                setUsers(res.data);
            })
            .catch((err) => {
                console.log(err);
            });

    }, []);

    const handleEdit = (user) =>{
        navigation.navigate("EditUser", {user});
    };

    const handleDelete = (id) =>{
        axios.delete(`http://127.0.0.1:8000/usersign/api/users/${id}/`)
    }

    return (
        <View >
            <Text>USER LIST PAGE</Text>

            <FlatList
                data={users}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View>
                        <Text>Course: {item.Course}</Text>
                        <Text>StudentID: {item.student_id}</Text>
                        <Button
                        title="Edit"
                        onPress={()=> handleEdit(item)}/>
                        <Button
                        title="Delete"
                        onPress={() => handleDelete(item.id)}/>

                    </View>
                )}

            />
        </View>
    );
}
