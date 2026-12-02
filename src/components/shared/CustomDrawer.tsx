import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItemsList } from 'expo-router/build/layouts/Drawer.js';
import { Text, View } from 'react-native';

const CustomDrawer = (props: DrawerContentComponentProps) => {
  return (
    <DrawerContentScrollView {...props} scrollEnabled={false}>
      <View className='flex justify-center items-center mx-3 p-10 mb-10 h-[150px] rounded-xl bg-primary'>
        <View className='flex justify-center items-center bg-white rounded-full h-24 w-24'>
            <Text className='text-primary font-work-black text-3xl'>AB</Text>
        </View>
      </View>

      <DrawerItemsList {... props} />
    </DrawerContentScrollView>
  )
}

export default CustomDrawer