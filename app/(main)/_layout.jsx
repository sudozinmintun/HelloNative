import { MaterialIcons } from '@expo/vector-icons';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function CustomDrawerContent(props) {
    return (
        <DrawerContentScrollView {...props}>
            <View style={styles.drawerHeader}>
                <View style={styles.profileCircle}>
                    <Text style={styles.profileLetter}>Z</Text>
                </View>
                <Text style={styles.userName}>Zion Admin</Text>
                <Text style={styles.userEmail}>zion@dev.com</Text>
            </View>

            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}

export default function DrawerLayout() {
    const isWeb = Platform.OS === 'web';

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                drawerContent={(props) => <CustomDrawerContent {...props} />}
                screenOptions={{
                    drawerType: isWeb ? 'permanent' : 'front',
                    swipeEnabled: !isWeb,
                    headerShown: !isWeb, // 👈 key
                    drawerStyle: isWeb ? { width: 260 } : undefined,
                    drawerActiveBackgroundColor: '#e8e0ff',
                    drawerActiveTintColor: '#6200ee',
                    headerTintColor: '#6200ee',
                }}
            >
                <Drawer.Screen
                    name="index"
                    options={{
                        title: 'Overview',
                        drawerLabel: 'Dashboard',
                        drawerIcon: ({ color }) => (
                            <MaterialIcons name="dashboard" size={22} color={color} />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="invoice"
                    options={{
                        title: 'Invoices',
                        headerShown: false,
                        drawerLabel: 'Invoice',
                        drawerIcon: ({ color }) => (
                            <MaterialIcons name="receipt" size={22} color={color} />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="users"
                    options={{
                        title: 'Users',
                        headerShown: false,
                        drawerLabel: 'Users',
                        drawerIcon: ({ color }) => (
                            <MaterialIcons name="person" size={22} color={color} />
                        ),
                    }}
                />
            </Drawer>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    drawerHeader: {
        padding: 20,
        backgroundColor: '#f8f9fa',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        marginBottom: 10,
    },
    profileCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#6200ee',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    profileLetter: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    userName: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    userEmail: {
        fontSize: 12,
        color: 'gray',
    },
});
