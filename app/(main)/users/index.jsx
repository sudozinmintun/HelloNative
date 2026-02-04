import { DrawerToggleButton } from '@react-navigation/drawer';
import { router, Stack } from 'expo-router';
import { ActivityIndicator, Button, FlatList, Pressable, Text, View } from 'react-native';
import { usePosts } from '../../../hooks/usePosts';

export default function UserProfile() {
    const { data, isLoading, error } = usePosts();

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Stack.Screen
                options={{
                    title: 'User Profile',
                    headerLeft: () => <DrawerToggleButton />
                }}
            />

            {isLoading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

            {error && <Text style={{ color: 'red', textAlign: 'center' }}>Failed to load posts</Text>}

            <FlatList
                data={data}
                keyExtractor={(item) => item.id.toString()}
                ListHeaderComponent={() => (
                    <View style={{ padding: 20, alignItems: 'center' }}>
                        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>User Posts</Text>
                    </View>
                )}
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => router.push({ pathname: "/users/details", params: { id: item.id } })}
                        style={{ padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' }}
                    >
                        <Text style={{ fontWeight: '600' }}>{item.title}</Text>
                    </Pressable>
                )}
            />

            <Button
                title='Go to Details'
                onPress={() => router.push("/users/details")}
            />
        </View>
    );
}