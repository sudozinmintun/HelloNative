import { Stack } from 'expo-router';

export default function InvoiceStack() {
    return (
        <Stack screenOptions={{
            headerTintColor: '#6200ee'
        }}>
            <Stack.Screen name="index"
                options={{
                    title: 'Invoices',
                    headerBackVisible: false,
                }}
            />
            <Stack.Screen name="[id]" />
        </Stack>
    );
}