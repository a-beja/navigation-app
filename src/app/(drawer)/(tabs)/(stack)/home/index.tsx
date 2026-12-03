import CustomButton from '@/components/shared/CustomButton';
import { Link, router } from 'expo-router';
import { View } from 'react-native';


const HomeScreen = () => {
  return (
    <View className='px-10 mt-5'>

        <CustomButton 
          className='mb-2'
          color='primary' 
          onPress={ () => router.push('/products')} 
        >
          Products
        </CustomButton>

        <CustomButton 
          onPress={ () => router.push('/profile')}
          className='mb-2'
          color='secondary'
        >
          Profile
        </CustomButton>

        <CustomButton 
          onPress={ () => router.push('/settings')}
          className='mb-2'
          color='tertiary'
        >
          Ajustes
        </CustomButton>

        <Link href="/products" asChild>
          <CustomButton 
            variant='text-only' 
            color='primary' 
            className='mb-10'
          >
            Productos
          </CustomButton>
        </Link>

        <CustomButton>
          Abrir Menu
        </CustomButton>
        
        {/* <Link className='mb-5' href='/settings'> Ajustes{' '} </Link> */}
    </View>
  )
}

export default HomeScreen;