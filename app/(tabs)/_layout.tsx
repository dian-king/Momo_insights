import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { Home, Clock, Tag, Sliders } from '../../components/Icons';
import { colors, fonts } from '../../lib/theme';

function TabIcon({ Icon, label, focused }: { Icon: React.FC<any>; label: string; focused: boolean }) {
  const c = focused ? colors.navy : colors.lightGray;
  return (
    <View style={styles.tabItem}>
      <Icon size={22} color={c} />
      <Text style={[styles.tabLabel, { color: c }]}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon Icon={Home} label="Home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon Icon={Clock} label="History" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon Icon={Tag} label="Categories" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon Icon={Sliders} label="Settings" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopColor: '#eceef0',
    borderTopWidth: 1,
    paddingTop: 8,
    paddingBottom: 16,
    height: 64,
    backgroundColor: colors.white,
  },
  tabItem: {
    alignItems: 'center',
    gap: 4,
  },
  tabLabel: {
    fontSize: 10.5,
    fontFamily: fonts.sansMedium,
  },
});
