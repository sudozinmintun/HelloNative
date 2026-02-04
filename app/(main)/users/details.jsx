import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { usePost } from "../../../hooks/usePosts";

export default function UserDetails() {
    const { id } = useLocalSearchParams();
    const { data, isLoading, error } = usePost(id);

    if (isLoading) return <ActivityIndicator style={{ marginTop: 20 }} />;
    if (error) return <Text style={{ color: 'red' }}>Error loading post {id}</Text>;

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Post ID: {id}</Text>
            <Text style={styles.title}>{data?.title}</Text>
            <Text style={styles.body}>{data?.body}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20 },
    label: { color: 'gray', marginBottom: 5 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
    body: { fontSize: 16, lineHeight: 24 }
});