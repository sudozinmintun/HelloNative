import { Stack } from 'expo-router';

export default function UsersLayout() {
    return (
        <Stack
            screenOptions={{
                headerTintColor: '#6200ee',
            }}
        >
            <Stack.Screen
                name="index"
                options={{
                    title: 'Users',
                    headerBackVisible: false,
                }}
            />
            <Stack.Screen
                name="details"
                options={{
                    title: 'User Details',
                }}
            />
        </Stack>
    );
}
