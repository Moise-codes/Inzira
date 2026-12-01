import { FlatList, StyleSheet, Image, TouchableOpacity, View, Text } from 'react-native'
import React from 'react'
import tw from 'twrnc'
import { Icon } from '@rneui/themed';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useLang } from '../LanguageContext'

const NavOptions = () => {
  const { t } = useLang()
  const data = [
    {
      id: "100",
      titleKey: "logbook",
      image: require('../assets/map_inzira.png'),
      screen: "LogbookScreen"
    },
    {
      id: "200",
      titleKey: "expense",
      image: require('../assets/expense_inzira.png'),
      screen: "ExpenseTrackerScreen"
    }
  ]

  const navigation = useNavigation()

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      horizontal
      renderItem={({item}) => (
        <TouchableOpacity onPress={() => navigation.navigate('Logbook')} style={tw`p-1 pb-4 pt-4 bg-gray-200 m-2 w-40`}>
          <View>
            <Image
              style={{width: 150, height: 150, resizeMode: 'contain'}}
              source={item.image}
            />
            <Text style={tw`mt-2 text-lg font-semibold pl-6`}>{t(item.titleKey)}</Text>
            <Icon
              style={tw`p-2 bg-black rounded-full w-10 mt-4 ml-6`}
              name="arrowright" color="white" type="antdesign"
            />
          </View>
        </TouchableOpacity>
      )}
    />
  )
}

export default NavOptions

const styles = StyleSheet.create({})
