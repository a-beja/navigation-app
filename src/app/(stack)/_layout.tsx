import { Stack } from 'expo-router';

const StackLayout = () => {
  return (
    <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#ffffff' },
          headerTransparent: false,
        }}
    />
  )
}

export default StackLayout