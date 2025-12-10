import {
  View,
  FlatList,
  Pressable,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import Svg from '../../assets/svg';
import React, { useCallback, useEffect, useState } from 'react';
import { useRoute, RouteProp, useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../constants/routeConstants';
import { ChatMessage } from '../../interface/chatInterface';

const Chat = () => {
  const { params } = useRoute<RouteProp<RootStackParamList, 'chat'>>();
  const navigation = useNavigation<NavigationProp<RootStackParamList, 'chat'>>();
  const [messageList, setMessageList] = useState<ChatMessage[]>(params?.chatData?.messages || []);
  const [message, setMessage] = useState<string>('');

  const getBranchName = useCallback((title: string) => {
    const titleChar = title || '';
    const firstNameLetter =
      titleChar.charAt(0).toUpperCase() + titleChar.charAt(1).toUpperCase();
    return firstNameLetter;
  }, []);

  const renderLeftIcon = useCallback(() => {
    return (
      <View style={styles.leftChatContainer}>
        <Pressable hitSlop={10} onPress={() => {
          navigation.goBack();
        }}>
          <Svg.backIcon fill={'black'} />
        </Pressable>
        <View
          style={[
            styles.imageContainer,
            { backgroundColor: 'gray' },
          ]}
        >
          <Text style={styles.chatbranchText}>
            {getBranchName(params?.chatData?.name || 'anonmus')}
          </Text>
        </View>
      </View>
    );
  }, [styles]);

  const sendMessage = () => {
    const currentTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    if(message){
      const newMessage = {
        id: '107',
        senderId: params?.chatData?.id,
        message: message.trimStart(),
        time: currentTime,
        status: "read",
      };
      setMessageList((pre: any) => [newMessage, ...pre,])
      setMessage("");
    }    
  };

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerLeft: renderLeftIcon,
      headerTitle: params?.chatData?.name,
      headerTitleAlign: 'left',
    });
  }, [navigation, renderLeftIcon]);

  const renderMessageBox = useCallback(() => {
    return (
      <View style={styles.chatContainer}>
        <View style={styles.inputContainer}>
          <TextInput
            value={message}
            style={styles.messageInput}
            placeholder="Write your message"
            onChangeText={setMessage}
            placeholderTextColor={'white'}
          />
        </View>
       
        <Pressable style={styles.sendContainer} onPress={sendMessage}>
          <Svg.sendIcon fill={'white'}/>
        </Pressable>
      </View>
    );
  }, [
    styles,
    message,
    setMessage
  ]);

  const senderMessage = useCallback(
    ({ item }: { item: ChatMessage }) => {
      const sender = item?.senderId === params?.chatData?.id;
      return (
        <View>
          <Pressable
            onPress={() => {}}
            style={
              sender
                ? styles.messageLeftContainer
                : styles.messageRightContainer
            }
          >
            <Text
              style={[
                styles.message,
                item?.attachment ? styles.file : {},
              ]}
            >
              {item?.message || item?.attachment || ''}
            </Text>
             <View
            style={
              sender
                ? styles.timeTextLeftContainer
                : styles.timeTextRightContainer
            }
          >
            <Text style={styles.timeText}>
              {item?.time}
            </Text>
            {sender &&
              <View style={styles.showDeliverIcon}>
                <Svg.checkedIcon height={14} width={14} fill={'white'}/>
              </View>
            }
          </View>
          </Pressable>
        </View>
      );
    },
    [styles],
  );

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <FlatList
          inverted
          data={messageList}
          bounces={false}
          renderItem={senderMessage}
          showsVerticalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          contentContainerStyle={styles.contentContainer}
        />
      </View>
      {renderMessageBox()}
    </View>
  );
};

export default Chat;


  const styles = StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: 'white',
      },
      subContainer: {
        flex: 1,
        flexGrow: 1,
        paddingHorizontal: 16,
      },
      chatbranchText: {
        color: 'white',
      },
      listContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        paddingHorizontal: 16,
        borderBottomColor: 'gray',
        // paddingTop: Platform.OS === 'ios' ? inset.top : 10,
      },
      imageContainer: {
        width: 35,
        height: 35,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'green',
        marginLeft: 10,
      },
      leftChatContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
      },
      chatContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 16,
      },
      inputContainer: {
        width: '85%',
        minHeight: 'auto',
        borderRadius: 100,
        flexDirection: 'row',
        paddingHorizontal: 16,
        backgroundColor: 'gray',
        justifyContent: 'space-between'
      },
      messageInput: {
        height: 48,
        width: '90%',
        paddingVertical: 6,
        paddingHorizontal: 16,
        color: 'white'
      },
      inputText: {
        width: '70%',
        fontSize: 16,
        height: 48,
        minHeight: 48,
        maxHeight: 100,
        backgroundColor: 'red',
        justifyContent: 'center',
        textAlignVertical: 'center',
        paddingVertical: 6,
      },
      sendContainer: {
        width: 48,
        height: 48,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
        backgroundColor: 'gray',
      },
      timeText: {
        fontSize: 10,
        color: 'white',
      },
      timeTextLeftContainer: {
        alignItems: 'center',
        alignSelf: 'flex-end',
        marginVertical: 6,
        flexDirection: 'row'
      },
      timeTextRightContainer: {
        alignItems: 'flex-start',
        alignSelf: 'flex-start',
        marginVertical: 6,
        flexDirection: 'row'
        
      },
      messageLeftContainer: {
        borderRadius: 20,
        alignSelf: 'flex-end',
        alignItems: 'flex-end',
        borderBottomRightRadius: 0,
        backgroundColor: 'green',
        marginVertical: 3,
        paddingVertical: 10,
        paddingHorizontal: 16,
      },
      messageRightContainer: {
        borderRadius: 20,
        alignSelf: 'flex-start',
        alignItems: 'flex-start',
        borderBottomLeftRadius: 0,
        marginVertical: 3,
        paddingVertical: 10,
        backgroundColor: 'gray',
        paddingHorizontal: 16,
      },
      message: {
        textAlign: 'left',
        color: 'white',
      },
      footerIndicator: {
        marginTop: 12,
      },
      contentContainer: {
        paddingBottom: 54,
      },
      file: {
        textDecorationLine: 'underline',
        color: 'gray',
      },
      showDeliverIcon: {
        paddingHorizontal: 4
      },
    });