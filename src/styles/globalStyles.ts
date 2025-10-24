import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get('screen');

export const Sizes = {
  padding: 20,
  margin: 10,
  radius: 10,
  
  fontTitle: width < 375 ? 20 : 24,  
  fontHeading: width < 375 ? 16 : 18,
  fontText: width < 375 ? 14 : 16,

  windowWidth: width,
  windowHeight: height,
};

export const Colors ={

  primary: '#5f9ea0', 
  primaryLight: '#FFECB3',

  background: '#F5F5F5', 

  textPrimary: '#333333',   
  textSecondary: '#666666',

}

export const globalStyles = StyleSheet.create({
    container:{
      flexGrow:1,
        paddingHorizontal:20,
        marginVertical:10        
    },
    textBoxContainer:{
      width:'100%',
      backgroundColor:'white',
      borderRadius:22,
      borderWidth:1,
      paddingLeft:20,
      marginBottom:10,
      marginTop:5
    },

})