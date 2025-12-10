import { DummyData } from "../interface/chatInterface";

export const dummyData: DummyData[] = [
  {
    id: 1,
    name: "Iron Man",
    realName: "Tony Stark",
    power: "Genius, Suit",
    team: "Avengers",
    planet: "Earth",
    rating: 9.8,
    lastMessageTime: "10:45 AM",
    unreadCount: 2,
    messages: [
      {
        id: '101',
        senderId: 1,
        message: "Hey, Mr. Stark here.",
        time: "10:40 AM",
        status: "read",
      },
      {
        id: '102',
        senderId: 0,
        message: "Welcome sir!",
        time: "10:42 AM",
        status: "read",
      },
      {
        id: '103',
        senderId: 1,
        message: "Jarvis, prepare the suit.",
        time: "10:45 AM",
        status: "delivered",
      }
    ]
  },

  {
    id: 2,
    name: "Captain America",
    realName: "Steve Rogers",
    power: "Super Soldier",
    team: "Avengers",
    planet: "Earth",
    rating: 9.5,
    lastMessageTime: "09:20 AM",
    unreadCount: 0,
    messages: [
      {
        id: '201',
        senderId: 2,
        message: "Good morning soldier!",
        time: "09:00 AM",
        status: "read",
      },
      {
        id: '202',
        senderId: 0,
        message: "Morning Cap!",
        time: "09:10 AM",
        status: "read",
      },
      {
        id: '203',
        senderId: 2,
        message: "Avengers, assemble!",
        time: "09:20 AM",
        status: "sent",
      }
    ]
  },

  {
    id: 3,
    name: "Thor",
    realName: "Thor Odinson",
    power: "Lightning",
    team: "Avengers",
    planet: "Asgard",
    rating: 9.6,
    lastMessageTime: "Yesterday",
    unreadCount: 5,
    messages: [
      {
        id: '301',
        senderId: 3,
        message: "I am Thor, Son of Odin.",
        time: "Yesterday 3:00 PM",
        status: "read",
      },
      {
        id: '302',
        senderId: 0,
        message: "Hello God of Thunder!",
        time: "Yesterday 3:05 PM",
        status: "read",
      },
      {
        id: '303',
        senderId: 3,
        message: "Bring me Thanos!",
        time: "Yesterday 4:00 PM",
        status: "sent",
      }
    ]
  },

  {
    id: 4,
    name: "Hulk",
    realName: "Bruce Banner",
    power: "Super Strength",
    team: "Avengers",
    planet: "Earth",
    rating: 9.2,
    lastMessageTime: "Today 7:15 AM",
    unreadCount: 1,
    messages: [
      {
        id: '401',
        senderId: 4,
        message: "Hulk hungry.",
        time: "7:00 AM",
        status: "read",
      },
      {
        id: '402',
        senderId: 0,
        message: "Want breakfast?",
        time: "7:10 AM",
        status: "delivered",
      },
      {
        id: '403',
        senderId: 4,
        message: "HULK SMASH!",
        time: "7:15 AM",
        status: "sent",
      }
    ]
  },

  {
    id: 5,
    name: "Spider-Man",
    realName: "Peter Parker",
    power: "Spider-Sense",
    team: "Avengers",
    planet: "Earth",
    rating: 9.4,
    lastMessageTime: "11:00 AM",
    unreadCount: 3,
    messages: [
      {
        id: '501',
        senderId: 5,
        message: "Swinging through NYC!",
        time: "10:55 AM",
        status: "read",
      },
      {
        id: '502',
        senderId: 0,
        message: "Be safe kid!",
        time: "10:57 AM",
        status: "delivered",
      },
      {
        id: '503',
        senderId: 5,
        message: "I’m on my way!",
        time: "11:00 AM",
        status: "sent",
      }
    ]
  }
];
