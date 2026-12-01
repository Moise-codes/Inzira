import { StyleSheet, Text, TouchableOpacity, View, SafeAreaView, Switch} from 'react-native'
import React, { useState} from 'react'
import tw from 'twrnc'
import { useNavigation } from '@react-navigation/native';
import { Icon } from '@rneui/themed';
import { useLang } from '../LanguageContext';
import Footer from '../components/Footer';

const LogbookScreen = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const { t } = useLang();
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  const navigation = useNavigation()

  const rows = [
    { icon: 'arrowright', key: 'toggleAutomatic' },
    { icon: 'car', key: 'createManual' },
    { icon: 'edit', key: 'viewEdit' },
    { icon: 'profile', key: 'report' },
    { icon: 'setting', key: 'settings' },
  ]

  return (
    <SafeAreaView style={tw`bg-white h-full`}>
      <View style={tw`m-3 mt-7 p-3 bg-gray-50 rounded-sm`}>
        {rows.map((row, index) => (
          <TouchableOpacity key={row.key} onPress={() => navigation.navigate('ManualLog')}>
            <View style={tw`flex-row items-center mb-3 justify-between`}>
              <View style={tw`flex-row items-center`}>
                <Icon style={tw`p-1 ${index === 4 ? 'w-8' : ''}`} name={row.icon} color="black" type="antdesign" />
                <Text style={tw`text-lg ${index === 0 ? 'text-black' : 'text-blue-500'} ml-2`}>{t(row.key)}</Text>
              </View>
              {index === 0 && (
                <Switch
                  trackColor={{false: '#adb5bd', true: '#70e000'}}
                  thumbColor={isEnabled ? '#ffffff' : '#f4f3f4'}
                  ios_backgroundColor="#adb5bd"
                  onValueChange={toggleSwitch}
                  value={isEnabled}
                />
              )}
            </View>
            <View style={tw`border-t-2 border-white mb-2`} />
          </TouchableOpacity>
        ))}
      </View>
      <Footer/>
    </SafeAreaView>
  )
}

export default LogbookScreen

const styles = StyleSheet.create({})
