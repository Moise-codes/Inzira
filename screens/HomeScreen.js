import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity } from 'react-native'
import React from 'react'
import tw from 'twrnc'
import NavOptions from '../components/NavOptions'
import Footer from '../components/Footer'
import { useLang } from '../LanguageContext'

const HomeScreen = () => {
  const { t, lang, toggle } = useLang()
  return (
    <SafeAreaView style={tw`bg-white h-full`}>
      <View style={tw`p-5`}>
        <View style={tw`flex-row items-center justify-between pb-2`}>
          <Text style={tw`text-7 pl-2`}>{t('appName')}</Text>
          <TouchableOpacity onPress={toggle} style={tw`bg-black rounded-full px-4 py-2`}>
            <Text style={tw`text-white font-bold`}>{lang === 'en' ? 'Kinyarwanda' : 'English'}</Text>
          </TouchableOpacity>
        </View>
        <NavOptions/>
      </View>
      <Footer/>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})
