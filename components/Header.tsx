import React from 'react'
import { Text, View } from 'react-native'


const Header = () => {
  return (
        <View>
            <Text style={{
                color:'black', 
                fontSize:30,
                textAlign:'center',
                paddingTop:30,
                fontWeight:'bold',
                fontStyle:'italic'
                }}>Fuel Cost Calculator</Text>

        </View>
  )
}

export default Header