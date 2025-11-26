import { createGlobalStyle } from "styled-components";



export const lightTheme = {
/*ssss: `#fff`,
fontColor :`#000`,*/
widthh: `800px`,
heightt:`99vh`
  

}
;
export const darkTheme = {
    /*ssss:`#000 `,
    fontColor : `#fff` ,*/
    widthh: `500px`,
    heightt:`100vh`
    }
    ;
export const GlobalStyles = createGlobalStyle`

 body {
     background-color : ${props =>props.theme.ssss};
     color : ${props =>props.theme.fontColor};
     width : ${props =>props.theme.widthh};
     height : ${props =>props.theme.heightt};

 }

 
`
