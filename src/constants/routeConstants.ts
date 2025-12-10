import { DummyData } from "../interface/chatInterface";
import { ImageData } from "../interface/imageInterface";

export type RootStackParamList = {
  chat: {
    chatData?: DummyData,
  },
  camera: {};
  location: {};
  chatList: {};
  dashboard: {};
  cameraPage: {};
  previewImage: {
    imageData: ImageData
  };
};
