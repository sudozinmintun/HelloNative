import { DrawerToggleButton } from '@react-navigation/drawer';
import { router, Stack } from 'expo-router';
import { ScrollView, View } from 'react-native';
import {
    Button,
    Provider as PaperProvider,
    Text,
    TextInput,
    useTheme
} from 'react-native-paper';

export default function InvliceList() {
    const theme = useTheme();
    return (
        <PaperProvider>
            <Stack.Screen
                options={{
                    headerLeft: () => <DrawerToggleButton />
                }}
            />
            <ScrollView>
                <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>

                    <Text variant="headlineMedium" style={{ textAlign: 'center', marginBottom: 20 }}>
                        Enter Details
                    </Text>

                    <TextInput
                        label="Amount 1"
                        mode="outlined"
                        keyboardType="numeric"
                        left={<TextInput.Icon icon="currency-usd" />}
                        style={{ marginBottom: 10, backgroundColor: '#fff' }}
                    />

                    <TextInput
                        label="Amount 2"
                        mode="outlined"
                        keyboardType="numeric"
                        left={<TextInput.Icon icon="currency-usd" />}
                        style={{ marginBottom: 10 }}
                    />

                    <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
                        <TextInput
                            label="Left"
                            mode="outlined"
                            keyboardType="numeric"
                            style={{ flex: 1 }}
                            left={<TextInput.Icon icon="currency-usd" />}
                        />
                        <TextInput
                            label="Right"
                            mode="outlined"
                            keyboardType="numeric"
                            style={{ flex: 1 }}
                            left={<TextInput.Icon icon="currency-usd" />}
                        />
                    </View>

                    <Button icon="content-save"
                        mode="contained"
                        onPress={() => console.log('Saved')}
                        contentStyle={{ height: 50 }}
                        style={{ marginBottom: 10 }}>
                        Save Data
                    </Button>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 10, gap: 10 }}
                    >
                        <Button
                            mode="contained"
                            onPress={() => console.log('Left')}
                            style={{ flex: 1 }}
                            contentStyle={{ height: 50 }}
                        >
                            Left
                        </Button>

                        <Button
                            mode="contained"
                            onPress={() => console.log('Right')}
                            style={{ flex: 1 }}
                            contentStyle={{ height: 50 }}
                        >
                            Right
                        </Button>

                        <Button
                            mode="contained"
                            onPress={() => router.push({ pathname: '/invoice/[id]', params: { id: '101' } })}
                            style={{ flex: 1 }}
                            contentStyle={{ height: 50 }}
                        >
                            Invoice Details
                        </Button>

                        <Button
                            mode="contained"
                            onPress={() => router.push({
                                pathname: "/invoice/[id]",
                                params: { id: "INV-2024" }
                            })}
                        >
                            View Invoice INV-2024
                        </Button>
                    </ScrollView>
                </View>
            </ScrollView>
        </PaperProvider>
    );
}