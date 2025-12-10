import { Dimensions, Platform } from "react-native";
import { check, PERMISSIONS, request, RESULTS } from "react-native-permissions";

export const SCREEN_HIEGHT = Dimensions?.get('window').height;
export const SCREEN_WIDTH = Dimensions?.get('window').width;

export const checkLocationPermission = async () => {
  const permission =
    Platform.OS === 'android'
      ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
      : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

  const result = await check(permission);

  if (result === RESULTS.GRANTED) {
    console.log("Location permission already granted");
    return true;
  } else if (result === RESULTS.DENIED) {
    return false;
  } else if (result === RESULTS.BLOCKED) {
    return 'blocked';
  }
  return false;
};


export const requestLocationPermission = async () => {
  const permission =
    Platform.OS === 'android'
      ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
      : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

  const result = await request(permission);
  if (result === RESULTS.GRANTED) {
    return true;
  } else if (result === RESULTS.BLOCKED) {
    return 'blocked';
  }
  return false;
};

export const checkAndRequestLocation = async () => {
    const status = await checkLocationPermission();
    if (status === true) {
      return true;
    }
    if (status === 'blocked') {
      return 'blocked';
    }
    const requestStatus = await requestLocationPermission();
    return requestStatus;
  };

  export const cameraPermission = async () => {
    const permission = PERMISSIONS.ANDROID.CAMERA;
    const result = await check(permission);
    if(result === 'granted'){
      return;
    }
    return await request(permission);
  };

  export const checkPermission = async () => {
    const check = await cameraPermission();
    if(check === 'granted'){
      return await checkAndRequestLocation();
    }
  }