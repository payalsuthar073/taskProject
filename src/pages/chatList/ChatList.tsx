import Svg from '../../assets/svg';
import React, { useCallback } from 'react';
import { SCREEN_HIEGHT } from '../../helper/helper';
import { dummyData } from '../../constants/dummyData';
import { DummyData } from '../../interface/chatInterface';
import { View, FlatList, ColorValue, SafeAreaView, Text, StyleSheet, Pressable } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../constants/routeConstants';

const ChatList = () => {
  // const {
  //   getBranchName,
  //   onListPress,
  //   onAddPress,
  //   chatList,
  //   updateChatList,
  //   isLoading,
  //   isFetching,
  // } = useChatList();

  const navigation = useNavigation<NavigationProp<RootStackParamList, 'chatList'>>();


  const onListPress = (data: DummyData) => {
    navigation.navigate('chat', {
      chatData: data,
    });
  };

  const getBranchName = useCallback((title: string) => {
    var titleChar: string = title || '';
    const firstNameLatter: string =
      titleChar &&
      titleChar.charAt(0).toUpperCase() + titleChar.charAt(1).toUpperCase();
    return firstNameLatter;
  }, []);

  const renderLeftIcon = useCallback(
    (title: string, color: ColorValue) => {
      return (
        <View
          style={[
            styles.leftIconContainer,
            { backgroundColor: color ? color : "red" },
          ]}
        >
          <Text style={styles.chatPerson}>
            {getBranchName(title)}
          </Text>
        </View>
      );
    },
    [styles],
  );

  const renderItem = useCallback(
    ({ item }: { item: DummyData }) => (
      <Pressable style={styles.renderContainer} onPress={()=> onListPress(item)}>
        <View style={styles.messageSection}>
          {renderLeftIcon(item?.name, 'gray')}  
          <View>
            <Text style={styles.titleStyle}>{item?.name}</Text>
            {item?.messages.length !== 0 ? <Text style={styles.subtitleStyle}>{item?.messages[0].message}</Text> : <></>}
          </View>
        </View>
        <View style={styles.counter}>
          {item?.unreadCount !== 0 ? <View style={styles.counterContainer}>
            <Text style={styles.counterText}>{item?.unreadCount}</Text>
          </View> : <></>}
          <Text style={styles.time}>{item?.lastMessageTime}</Text>
        </View>
      </Pressable>
    ),
    [styles, renderLeftIcon],
  );

  const renderListEmpty = useCallback(
    () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.notFoundText}>No chat found</Text>
    </View>),
    []
  );

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <FlatList
          data={dummyData}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderListEmpty}
          keyExtractor={(_, i) => i.toString()}
          contentContainerStyle={styles.flatList}
        />
      </View>
    </View>
  );
};

export default ChatList;

const styles = StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: 'white',
      },
      subContainer: {
        flex: 1,
      },
      flatList: {
        marginHorizontal: 16,
      },
      leftIconContainer: {
        width: 45,
        height: 45,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
      },
      chatPerson: {
        fontWeight: '700',
        color: 'white',
      },
      chatbranchText: {
        fontSize: 16,
        color: 'white',
      },
      rightIconContainer: {
        alignItems: 'flex-end',
      },
      time: {
        fontSize: 10,
        color: 'gray',
      },
      titleStyle: {
        fontSize: 14,
      },
      subtitleStyle: {
        fontSize: 12,
        color: 'gray'
      },
      counterContainer: {
        width: 20,
        height: 20,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'green',
      },
      counterText: {
        fontSize: 10,
        color: 'white',
      },
      subTitleText: {
        fontSize: 14,
        color: 'gray',
      },
      renderContainer: {
        height: 58,
        borderRadius: 6,
        marginBottom: 6,
        flexDirection: 'row',
        paddingHorizontal: 6,
        alignItems: 'center',
        borderBottomWidth: 0.5,
        borderBottomColor: 'gray',
        justifyContent: 'space-between'
      },
      messageSection: {
        flexDirection: 'row'
      },
      counter: {
        width: 100,
        alignItems: 'center',
        justifyContent: 'center',
      },
      emptyContainer: {
        width: '100%',
        alignItems: 'center',
        height: SCREEN_HIEGHT,
        justifyContent: 'center',
      },
      notFoundText: {
        color: 'gray',
        fontWeight: '600'
      },
    });
