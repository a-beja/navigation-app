import { Stack } from 'expo-router';

const StackLayout = () => {
  return (
    <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#ffffff' },
          headerTransparent: false,
        }}
    >
      <Stack.Screen 
        name='home/index'
        options={{
          title: 'Home Screen',
        }}
      />
    </Stack>
  )
}

export default StackLayout