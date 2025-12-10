import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { RootStackParamList } from '../../constants/routeConstants';
import { NavigationProp, RouteProp, useNavigation, useRoute } from '@react-navigation/native';

const PreviewImage = () => {
  const {params} = useRoute<RouteProp<RootStackParamList, 'previewImage'>>();
  const navigation = useNavigation<NavigationProp<RootStackParamList, 'previewImage'>>();
  console.log("==>> ", JSON.stringify(params, null, 4));

  useEffect(() => {
    const title = params?.imageData?.path?.split("/").pop()
    navigation?.setOptions({
      headerTitle: title || "Preview"
    });
  }, [params]);

  return (
    <View style={styles.mainContainer}>
      <Image source={{
        uri: "file://" + params?.imageData?.path
      }} style={styles.image} resizeMethod={'auto'} resizeMode={'contain'} />
    </View>
  );
};
export default PreviewImage;

const styles = StyleSheet.create({
  container: {
    height: 60,
    bottom: 80,  
    width: '100%',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraSrceen: {
    height: '100%'
  },
  mainContainer: {
    height: '100%',
    width: '100%'
  },
  cameraButton: {
    width: 100,
    height: 100,
    borderWidth: 6,
    borderRadius: 100,
    alignItems:'center',
    borderColor: 'white',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  image: {
    width: "100%",
    height: "100%",
  }
})