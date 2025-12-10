import Svg from '../assets/svg';
import React, { useEffect } from 'react';
import { StatusBar, Platform } from 'react-native';
import Locations from '../pages/location/location';
import CameraPage from '../pages/cameraPage/CameraPage';
import PreviewImage from '../pages/preview/PreviewImage';
import { cameraPermission, checkAndRequestLocation, checkPermission } from '../helper/helper';
import OpenCamera from '../pages/CameraScreen/CameraScreen';
import { NavigationContainer } from '@react-navigation/native';
import { RootStackParamList } from '../constants/routeConstants';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Chat from '../pages/chat/Chat';
import ChatList from '../pages/chatList/ChatList';

const Tab = createBottomTabNavigator<RootStackParamList>();
const App = createNativeStackNavigator<RootStackParamList>();

const AppStack = () => {
  return (
    <App.Navigator
      initialRouteName={'dashboard'}
      screenOptions={{
        headerShown: false,
        headerTitleAlign: 'center',
        headerTintColor: 'black',
      }}
    >
      <App.Screen name={'dashboard'} component={BottomTab} />
      <App.Screen name={'cameraPage'} component={OpenCamera} />
      <App.Screen name={'previewImage'} component={PreviewImage} options={{
        headerShown: true
      }}/>
      <App.Screen name={'chat'} component={Chat} options={{
        headerShown: true
      }}/>
    </App.Navigator>
  );
};

const getIcon = (routeName: keyof RootStackParamList) => {
  switch (routeName) {
    case 'camera':
      return Svg.cameraIcon;
    case 'chatList':
      return Svg.chatIcon;
    case 'location':
      return Svg.locationIcon;
  }
};

const BottomTab = () => {
  const getTabBarIcon = (
    routeName: keyof RootStackParamList,
    focused: boolean,
    color: string,
  ) => {
    const SvgImage: any = getIcon(routeName);
    return <SvgImage fill={color} />;
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarActiveTintColor: 'red',
        tabBarInactiveTintColor: 'gray',
        headerLeftLabelVisible: false,
        headerShadowVisible: true,
        headerStyle: {
          ...Platform.select({
            ios: {
              shadowColor: 'black',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 1,
            },
          }),
        },
        headerTitleAlign: 'center',
        tabBarStyle: {
          backgroundColor: 'white',
        },
        tabBarShowLabel: false,
        tabBarIcon: ({ focused, color }) =>
          getTabBarIcon(route.name, focused, color),
      })}
    >
      <Tab.Screen
        name={'camera'}
        component={CameraPage}
        options={{
          headerShown: true,
          headerTitle: 'Camera',
        }}
      />
      <Tab.Screen
        name={'chatList'}
        component={ChatList}
        options={{
          headerShown: true,
          headerTitle: 'Chat',
        }}
      />
      <Tab.Screen
        name={'location'}
        component={Locations}
        options={{
          headerShown: true,
          headerTitle: 'Location',
        }}
      />
    </Tab.Navigator>
  );
};

const Routes = () => {

  useEffect(()=> {
    checkPermission();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor={'black'} barStyle={'default'} />
      <NavigationContainer>
        <AppStack />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default Routes;
