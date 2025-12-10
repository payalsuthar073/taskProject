import { Pressable, StyleSheet, Text, View } from 'react-native';
import GeoLocation, { GeoPosition } from 'react-native-geolocation-service';
import React, { useCallback, useEffect, useState } from 'react';
import { checkAndRequestLocation } from '../../helper/helper';
import open from 'react-native-open-maps';

const Locations = () => {
  const [location, setLocation] = useState<GeoLocation.GeoPosition>();

  const getLocation = useCallback(async () => {
    const hasPermission = await checkAndRequestLocation();
    if(hasPermission){
      GeoLocation.getCurrentPosition((possition) => {
        open({
          latitude: possition?.coords?.latitude,
          longitude: possition?.coords?.longitude
        });
      })
    }
  }, []);

  const getCurrentLocation = useCallback(async () => {
    const hasPermission = await checkAndRequestLocation();
    if(hasPermission){
      GeoLocation.getCurrentPosition((possition) => {
        setLocation(possition);
      })
    }
  }, []);


  return (
    <View style={styles.container}>
      {location && <View>
        <Text>{`Latitude: ${location?.coords?.latitude || ''}`}</Text>
        <Text>{`Longitude: ${location?.coords?.longitude || ''}`}</Text>
      </View>}
      <Pressable style={styles.cameraButton} onPress={()=> getCurrentLocation()}>
        <Text style={styles.cameraText}>current Location</Text>
      </Pressable>
      <Pressable style={styles.cameraButton} onPress={()=> getLocation()}>
        <Text style={styles.cameraText}>get Location</Text>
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
});

export default Locations;


