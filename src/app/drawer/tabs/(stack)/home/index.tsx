import CustomButton from '@/components/shared/CustomButton';
import { Link, router } from 'expo-router';
import { View } from 'react-native';


const HomeScreen = () => {
  return (
    <View className='px-10 mt-5'>

        <CustomButton 
          className='mb-2'
          color='primary' 
          onPress={ () => router.push('/drawer/tabs/(stack)/products')} 
        >
          Products
        </CustomButton>

        <CustomButton 
          onPress={ () => router.push('/drawer/tabs/(stack)/profile')}
          className='mb-2'
          color='secondary'
        >
          Profile
        </CustomButton>

        <CustomButton 
          onPress={ () => router.push('/drawer/tabs/(stack)/settings')}
          className='mb-2'
          color='tertiary'
        >
          Ajustes
        </CustomButton>

        <Link href="/drawer/tabs/(stack)/products" asChild>
          <CustomButton 
            variant='text-only' 
            color='primary' 
            className='mb-10'
          >
            Productos
          </CustomButton>
        </Link>
        
        {/* <Link className='mb-5' href='/settings'> Ajustes{' '} </Link> */}
    </View>
  )
}

export default HomeScreen;