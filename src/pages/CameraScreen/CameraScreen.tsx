import { useCallback, useRef, useState } from 'react';
import Svg from '../../assets/svg';
import { Pressable, StyleSheet, View } from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../constants/routeConstants';

interface Props {
  isActive?: boolean;
}

const OpenCamera = ({ isActive }: Props) => {
  const cameraRef = useRef<Camera>(null);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [cameraPosition, setCameraPosition] = useState<'front' | 'back'>('back')
  const [flash, setFlash] = useState<'on' | 'off'>('off');
  const device = useCameraDevice(cameraPosition);

  const onCameraPress = async () => {
    const imageData = await cameraRef?.current?.takePhoto({
      enableShutterSound: true,
      flash: flash,
      enableAutoDistortionCorrection: true
    });
    if(imageData){
      navigation?.navigate("previewImage", {
        imageData: imageData
      });
    }
  };

  const onFlipCameraPressed = useCallback(() => {
    setCameraPosition((p) => (p === 'back' ? 'front' : 'back'))
  }, [])

    const onFlashTap = useCallback(() => {
    setFlash((p) => (p === 'off' ? 'on' : 'off'))
  }, [])

  return (
    <View style={styles.mainContainer}>
      {device && (
      <Camera
        photo
        focusable
        ref={cameraRef}
        device={device}
        isActive={true}
        style={[StyleSheet.absoluteFill, styles.cameraSrceen]}
      />
    )}
      <View style={styles.container}>
        <Pressable style={styles.cameraButton} onPress={onCameraPress}>
          <Svg.cameraIcon width={30} height={30} fill={'white'}/>
        </Pressable>
        <View style={styles.cameraSwitch}>
        <Pressable onPress={onFlipCameraPressed}>
          <Svg.cameraSwitch width={24} height={24} fill={'white'}/>
        </Pressable>
      </View>
      <View style={styles.flashContainer}>
        <Pressable onPress={onFlashTap} hitSlop={10}>
          {flash === 'off' ? <Svg.flashOffIcon width={24} height={24} fill={'white'}/>
           : <Svg.flashOnIcon width={24} height={24} fill={'white'}/>}
        </Pressable>
      </View>
      </View>
      
    </View>
  );
};
export default OpenCamera;

const styles = StyleSheet.create({
  container: {
    height: 80,
    bottom: 50,  
    width: '100%',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: "row",
  },
  cameraSrceen: {
    height: '100%'
  },
  mainContainer: {
    height: '100%',
    width: '100%'
  },
  cameraButton: {
    width: 70,
    height: 70,
    borderWidth: 6,
    borderRadius: 100,
    alignItems:'center',
    borderColor: 'white',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  cameraSwitch: {
    position: 'absolute',
    left: 40,
  },
  flashContainer: {
    position: 'absolute',
    right: 40,
  }
})