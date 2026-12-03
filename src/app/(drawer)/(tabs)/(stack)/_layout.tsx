import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useNavigation } from 'expo-router';
import { DrawerActions } from 'expo-router/build/react-navigation/index.js';

const StackLayout = () => {
 
  const navigation = useNavigation();

  const onHeaderLeftClick = (canGoBack?: boolean) => {
    if(canGoBack){
      router.back();
      return;
    }
    navigation.dispatch(DrawerActions.toggleDrawer());
  }


  return (
    <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#ffffff' },
          headerTransparent: false,
          // headerShown: false,
          headerShadowVisible: false,
          headerTitleAlign: 'center',
          contentStyle: {
            backgroundColor: 'white',
          },
          headerLeft: ({ tintColor, canGoBack }) => (
            <Ionicons 
              name={ canGoBack ? 'arrow-back-outline' : 'menu'}
              size={ 20 } 
              onPress={ () => onHeaderLeftClick(canGoBack) } 
            />
          ),
        }}
    >
      <Stack.Screen 
        name='home/index'
        options={{
          title: 'Inicio',
        }}
      />
      <Stack.Screen 
        name='products/index'
        options={{
          title: 'Productos',
        }}
      />
      <Stack.Screen 
        name='profile/index'
        options={{
          title: 'Perfil',
        }}
      />
      <Stack.Screen 
        name='products/[id]'
        options={{
          title: 'Product',
        }}
      />
      <Stack.Screen 
        name='settings/index'
        options={{
          title: 'Ajustes',
        }}
      />
    </Stack>
  )
}

export default StackLayout