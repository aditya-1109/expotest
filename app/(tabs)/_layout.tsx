import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { View, Text } from "react-native";
import Header from "../../components/header";

const TabIcon = ({ focused, icon }) => {
  if (focused) {
    return (
      <View className="justify-center items-center text-white flex flex-col pt-2">
        {icon.type === "ion" ? (
          <Ionicons name={icon.name} size={30} color={"white"} />
        ) : (
          <MaterialCommunityIcons name={icon.name} size={30} color={"white"} />
        )}
        <Text className="text-white">{icon.title}</Text>
      </View>
    );
  } else {
    return (
      <View>
        {icon.type === "ion" ? (
          <Ionicons name={icon.name} size={30} color={"white"} />
        ) : (
          <MaterialCommunityIcons
            name="star-four-points-outline"
            size={30}
            color={"white"}
          />
        )}
      </View>
    );
  }
};

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        header: () => <Header />, 
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 60,
          paddingVertical: 6,
          backgroundColor: "#0784c9",
          borderRadius: 50,
          width: "90%",
          marginBottom: 30,
          marginLeft: 20,
          position: "absolute",

        },
        tabBarIconStyle: {
          width: "20vw",
        },
     
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon={{ type: "ion", name: "home-outline", title: "Home" }}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon={{
                type: "ion",
                name: "person-circle-outline",
                title: "Profile",
              }}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="setting"
        options={{
          title: "Setting",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon={{
                type: "ion",
                name: "settings-outline",
                title: "Setting",
              }}
            />
          ),
        }}
      />
    </Tabs>
  );
}

