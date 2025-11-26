import React, { Component, useState } from 'react'
import styled from "styled-components";




const CardWrapper = styled.div`
width:100%;
max-width: 600px;
flex-direction:column;
display:flex;
align-items:center;
box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
background-color: ${({ open}) => open ? '#fff' : '#2C394B'};
`;
const Card = styled.div`
width:80%;
max-width: 600px;
flex-direction:column;
border:none;
background-color: ${({ open}) => open ? '#fff' : '#2C394B'};
display:flex;
padding: 2em;
text-align:center;
align-items:center;
@media (min-width:600px) {
 flex-direction:row;
 justify-content:space-between;
 width:80%;
 
}
`;
const ButtonBox = styled.div`
width:60px;
height:30px;
margin-right: -350px;
right:auto;
top:auto;
margin-top:10px;
background-color:#EEEEEE;
border-radius:50px;
outline:none;
align-items:center;
justify-content:start;
display:flex;
position:absolute;
@media (min-width:600px) {
margin-right: -500px;
right:auto;
top:auto;
  
}

`;
const Buttondark = styled.button`
width:30px;
height:30px;
opacity: ${({ open}) => open ? '0.01' : '1'};
justify-content:center;
align-items:center;
background-color:#2C394B;
color:#fff;
border-radius:30px;
border:none;
`;
const Buttonlight = styled.button`
width:30px;
height:30px;
opacity: ${({ open}) => open ? '1' : '0.01'};
justify-content:center;
align-items:center;
background-color:#fff;
color:#2C394B;
border-radius:30px;
border:none;
`;
const Title = styled.h1`
font-size:2rem;
line-height:1;

&:after {
content: "" ;
display:block;
height:3px;
width:5em;
background:  ${({ open}) => open ? '#000' : '#fff'};
margin: 0.7em auto 0.5em;
opacity:0.5;

@media (min-width:600px) {
 margin-left:0;
 width:3em;
}
};
`;
const Titlet = styled.h2`
margin:0;
text-transform:uppercase;
font-size:0.875rem;
letter-spacing:3px;
`;


const RightCard = styled.div`
width:400px;
height:400px;
margin-top:50px;
font-weight:400;
font-family: 'Bree Serif', serif;
color:${({ open}) => open ? '#000' : '#fff'};
background-color: ${({ open}) => open ? '#fff' : '#2C394B'};
p{
    opacity:0.8;
}
@media (min-width:600px) {
 text-align:left;
 width:600px;
 margin-left:30px;
}
`;
const LeftCard = styled.div`
width:300px;
height:200px;
margin-top:50px;
@media (min-width:600px) {
 margin-top:-120px;}
`;
const Image = styled.img`
width:110px;
height:110px;
border-radius:50%;
background-repeat:none;
background-size:cover;
background-image:url(https://images.unsplash.com/photo-1615109398623-88346a601842?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=334&q=80);
border: 4px solid white;
`;
const SocialIcon = styled.ul`
display:flex;
list-style:none;
margin:0;
padding:0;
width:150px;
color:${({ open}) => open ? '#000' : '#fff'};
margin: 0 auto;
justify-content:space-around;
`;
const Iconbox = styled.li`
list-style:none;
margin-top:15px;
`;
const Icon = styled.i`
width:50px;
height:50px;
`;



const Darkmode = () => {
    const [open, setOpen] = useState(false)
       
            return (
                <CardWrapper open={open}>
                <ButtonBox open={open}>
                        <Buttondark open={open} onClick={() => setOpen(!open)} ><i class="fas fa-moon"></i></Buttondark>
                        <Buttonlight open={open} onClick={() => setOpen(!open)} ><i class="fas fa-sun"></i></Buttonlight>
                        </ButtonBox>
                    <Card open={open}>

                        

                        <LeftCard>
                            <Image>
                                
                            </Image>

                            <SocialIcon open={open}>
                                <Iconbox><Icon><i class="fab fa-facebook-f"></i></Icon></Iconbox>
                                <Iconbox><Icon><i class="fab fa-twitter"></i></Icon></Iconbox>
                                <Iconbox><Icon><i class="fab fa-linkedin-in"></i></Icon></Iconbox>
                            </SocialIcon>
                        </LeftCard>

                        <RightCard open={open}>
                        
                            
                            
                            <Title open={open}>ANIS</Title>
                            <Titlet>Web Dev</Titlet>
                         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, 
                             perferendis dolores fugiat tenetur 
                             alias quasi minus aspernatur temporibus repellat aperiam rem 
                             omnis quisquam laudantium provident
                              abus repellat aperiam rem 
                             omnis quisquam laudantium provident
                              accusantium! Id nihil natus temporibus. </p></RightCard>
                       
                         
                    </Card>
                    </CardWrapper>
            )
       
    }
    export default Darkmode






