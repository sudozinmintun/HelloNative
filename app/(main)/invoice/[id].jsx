import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import { Button, IconButton } from "react-native-paper";

export default function InvoiceDetails() {
    const router = useRouter();
    const { id } = useLocalSearchParams();

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <Stack.Screen
                options={{
                    title: `Invoice #${id}`,
                    headerTitleAlign: 'center',
                    headerLeft: () => (
                        <IconButton
                            icon="arrow-left"
                            onPress={() => router.back()}
                        />
                    ),
                }}
            />
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 20 }}>Viewing Invoice: {id}</Text>
                <Button
                    mode="outlined"
                    onPress={() => router.replace('/invoice')}
                    style={{ marginTop: 20 }}
                >
                    Back to all Invoices
                </Button>
            </View>
        </View>
    );
}