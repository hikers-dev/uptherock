import * as React from 'react';
import {
  createStaticNavigation,
  NavigationContainer,
} from '@react-navigation/native';
import {View, Image} from 'react-native';
import {useLinkBuilder, useTheme} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import HomePage from '../pages/Home';
import HistoryPage from '../pages/History';
import NavigationPage from '../pages/Navigation';
import UpTheRockPage from '../pages/UpTheRock';
import ProfilePage from '../pages/Profile';
import {Text4Regular} from './FontText';
import styled from 'styled-components';

import SvgHome from '../assets/bottomTab/Home.svg';

function TabBar({state, descriptors, navigation}) {
  const {colors} = useTheme();
  const {buildHref} = useLinkBuilder();

  return (
    <View style={{flexDirection: 'row'}}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Option
            key={index}
            href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}>
            <SvgHome width={24} height={24} />
            <Text4Regular
              style={{color: isFocused ? colors.primary : colors.text}}>
              {label}
            </Text4Regular>
          </Option>
        );
      })}
    </View>
  );
}

const Tabs = createBottomTabNavigator({
  tabBar: props => <TabBar {...props} />,
  screens: {
    Home: HomePage,
    History: HistoryPage,
    Navigation: NavigationPage,
    UpTheRock: UpTheRockPage,
    Profile: ProfilePage,
  },
  screenOptions: {
    tabBarLabelStyle: {fontSize: 12, fontFamily: '', fontWeight: 400},
  },
});

const Navigation = createStaticNavigation(Tabs);
export default function BottomTab() {
  return <Navigation />;
}

const Option = styled.Pressable`
  display: flex;
  padding: 10px 14px 4px 14px;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1 0 0;
`;
