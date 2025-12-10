import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useCameraPermission } from 'react-native-vision-camera';
import { RootStackParamList } from '../../constants/routeConstants';
import { NavigationProp, useNavigation } from '@react-navigation/native';

const CameraPage = () => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const navigation = useNavigation<NavigationProp<RootStackParamList, 'dashboard'>>();


  useEffect(() => {
    !hasPermission && requestPermission();
  }, [])

  const onCameraPress = () => {
    if (!hasPermission) {
      return requestPermission();
    }
    return navigation.navigate('cameraPage', {});
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.cameraButton} onPress={onCameraPress}>
        <Text style={styles.cameraText}>Camera</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 16,
  },
  cameraButton: {
    height: 48,
    width: '100%',
    marginVertical: 20,
    alignItems: 'center',
    backgroundColor: 'red',
    justifyContent: 'center',
  },
  cameraText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },
  cameraContainer: {
    height: '80%',
    width: '100%',
  },
  openCamera: {
    height: '100%',
    width: '100%',
  },
});

export default CameraPage;
