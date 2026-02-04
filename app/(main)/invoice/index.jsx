import { DrawerToggleButton } from '@react-navigation/drawer';
import { Stack } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    View,
} from 'react-native';
import {
    Button,
    Card,
    Checkbox,
    Dialog,
    List,
    Portal,
    RadioButton,
    Text,
    TextInput,
    useTheme,
} from 'react-native-paper';

export default function InvoiceList() {
    const theme = useTheme();

    // ---------------- STATE ----------------
    const [category, setCategory] = useState('Category 1');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [search, setSearch] = useState('');

    const [checked, setChecked] = useState(false);
    const [priority, setPriority] = useState('low');

    // ---------------- DATA ----------------
    const categories = useMemo(
        () => Array.from({ length: 50 }, (_, i) => `Category ${i + 1}`),
        []
    );

    const filteredCategories = categories.filter(item =>
        item.toLowerCase().includes(search.toLowerCase())
    );

    // ---------------- CONTENT ----------------
    const Content = (
        <ScrollView
            contentContainerStyle={{
                padding: 16,
                paddingBottom: 200, // IMPORTANT for Android
                backgroundColor: theme.colors.background,
            }}
            keyboardShouldPersistTaps="handled"
        >
            <View
                style={{
                    alignSelf: 'center',
                    width: Platform.OS === 'web' ? 600 : '100%',
                }}
            >
                <Text
                    variant="headlineMedium"
                    style={{ textAlign: 'center', marginBottom: 16 }}
                >
                    Enter Details
                </Text>

                {/* -------- CATEGORY SELECT -------- */}
                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="labelLarge" style={{ marginBottom: 8 }}>
                            Category
                        </Text>

                        <Button
                            mode="outlined"
                            onPress={() => setDialogOpen(true)}
                            icon="chevron-down"
                            contentStyle={{ flexDirection: 'row-reverse' }}
                        >
                            {category}
                        </Button>
                    </Card.Content>
                </Card>

                {/* -------- FORM -------- */}
                <Card style={styles.card}>
                    <Card.Content>
                        {/* Checkbox */}
                        <View style={styles.row}>
                            <Checkbox.Android
                                status={checked ? 'checked' : 'unchecked'}
                                onPress={() => setChecked(!checked)}
                                color={theme.colors.primary}
                                uncheckedColor={theme.colors.outline}
                            />
                            <Text onPress={() => setChecked(!checked)}>
                                Tax Inclusive
                            </Text>
                        </View>

                        {/* Priority */}
                        <Text variant="labelLarge" style={{ marginTop: 8 }}>
                            Priority
                        </Text>

                        <RadioButton.Group
                            value={priority}
                            onValueChange={setPriority}
                        >
                            <View style={styles.row}>
                                <RadioButton.Android
                                    value="low"
                                    color={theme.colors.primary}
                                />
                                <Text>Low</Text>

                                <RadioButton.Android
                                    value="high"
                                    color={theme.colors.primary}
                                />
                                <Text>High</Text>
                            </View>
                        </RadioButton.Group>

                        {/* Inputs */}
                        <TextInput
                            label="Amount 1"
                            mode="outlined"
                            keyboardType="numeric"
                            style={styles.input}
                            left={<TextInput.Icon icon="currency-usd" />}
                        />

                        <TextInput
                            label="Amount 2"
                            mode="outlined"
                            keyboardType="numeric"
                            style={styles.input}
                            left={<TextInput.Icon icon="currency-usd" />}
                        />

                        <View style={{ flexDirection: 'row', gap: 10 }}>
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

                        <Button
                            mode="contained"
                            icon="content-save"
                            style={{ marginTop: 16 }}
                            contentStyle={{ height: 48 }}
                            onPress={() =>
                                console.log({ category, checked, priority })
                            }
                        >
                            Save Data
                        </Button>
                    </Card.Content>
                </Card>
            </View>
        </ScrollView>
    );

    // ---------------- UI ----------------
    return (
        <>
            <Stack.Screen
                options={{
                    headerLeft: () => <DrawerToggleButton />,
                    headerTitle: 'Invoice',
                }}
            />

            <SafeAreaView
                style={{ flex: 1, backgroundColor: theme.colors.background }}
            >
                {Platform.OS === 'ios' ? (
                    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
                        {Content}
                    </KeyboardAvoidingView>
                ) : (
                    Content
                )}
            </SafeAreaView>

            {/* -------- CATEGORY DIALOG -------- */}
            <Portal>
                <Dialog
                    visible={dialogOpen}
                    onDismiss={() => setDialogOpen(false)}
                >
                    <Dialog.Title>Select Category</Dialog.Title>

                    <Dialog.Content>
                        <TextInput
                            placeholder="Search category"
                            value={search}
                            onChangeText={setSearch}
                            mode="outlined"
                        />
                    </Dialog.Content>

                    <Dialog.ScrollArea style={{ maxHeight: 400 }}>
                        <ScrollView>
                            {filteredCategories.map(item => (
                                <List.Item
                                    key={item}
                                    title={item}
                                    onPress={() => {
                                        setCategory(item);
                                        setDialogOpen(false);
                                        setSearch('');
                                    }}
                                />
                            ))}
                        </ScrollView>
                    </Dialog.ScrollArea>
                </Dialog>
            </Portal>
        </>
    );
}

// ---------------- STYLES ----------------
const styles = {
    card: {
        marginBottom: 16,
        borderRadius: 12,
        elevation: Platform.OS === 'android' ? 3 : 0,
        shadowColor: Platform.OS === 'ios' ? '#000' : undefined,
        shadowOpacity: Platform.OS === 'ios' ? 0.1 : undefined,
        shadowRadius: Platform.OS === 'ios' ? 6 : undefined,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8,
    },
    input: {
        marginTop: 12,
    },
};
