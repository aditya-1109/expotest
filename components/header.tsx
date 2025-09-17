import React, {  useRef, useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import {Menu, Divider} from "react-native-paper"
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Drawer } from 'expo-router/drawer';

export default function Header() {

  const [openModel, setOpenModel] = useState(false);
  const [showMenuTab, setShowMenuTab] = useState(false);
  const anchorRef = useRef(null);
  const [anchorPosition, setAnchorPosition] = useState(null);
  const router = useRouter();

  const openMenu=()=>{
    anchorRef.current?.measureInWindow((x, y, width, height)=>{
      setAnchorPosition({x:x+width, y: y+height+30});  
        setOpenModel(true)
    })
  
  }
 
  return (
    <View className="bg-white border-b border-gray-200 shadow-sm h-10 justify-center mt-20 ">
      <View className="px-4 flex-row justify-between items-center h-16">

        <TouchableOpacity onPress={() => {setShowMenuTab(!showMenuTab)}} className="p-2 rounded-full bg-gray-100">
        <Ionicons name="menu" size={30} color="#0784c9" />
        </TouchableOpacity>

        <View className="flex-row ml-2 items-center">
          <Image source={require("../assets/images/demoLogo.jpg")} className="h-10 w-10" />
        </View>

        <View ref={anchorRef} className="flex-row items-center gap-3">

          <TouchableOpacity onPress={openMenu} className="h-8 w-8 rounded-full overflow-hidden bg-blue-600 items-center justify-center">
            <Ionicons name="person" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

    
       <Menu
          visible={openModel}
          onDismiss={()=> setOpenModel(false)}
          anchor={anchorPosition}
          anchorPosition="bottom"
          style={{
            backgroundColor: "white"
          }}
          contentStyle={{
            backgroundColor: "white",
            
          }}
          >

            <Text>Aditya</Text>
            <Text>Number</Text>
          
          <Menu.Item  onPress={() => {router.push("/(tabs)/profile")}} title="Profile" />
          <Menu.Item onPress={() => {router.push("/(tabs)/setting")}} title="Settings" />
          <Divider />
          <Menu.Item onPress={() => {}} contentStyle={{ color: "red" }} title="SignOut" />
        </Menu>

        {showMenuTab && (
          <Drawer>
            <Drawer.Screen name="index" options={{ title: "Home" }} />
            <Drawer.Screen name="profile" options={{ title: "Profile" }} />
            <Drawer.Screen name="setting" options={{ title: "Setting" }} />
          </Drawer>
        )}
      </View>
  );
}
