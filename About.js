import React from 'react';
import Layout from '../components/Layout/Layout';
import { Box, Typography } from '@mui/material';

const About = () => {
  return (
    <Layout>
    <Box sx={{
      my:15,
      textAlign:"center",
      p:2,
      "& h4":{
        fontWeight:'bold',
        my:2,
        fontSize:'2rem'
      },
      "& p":{
        textAlign:"justify"
      },
      "@media(max-width:600px)":{
        mt:0,
        "& h4":{
          fontSize:"1.5rem"
        }
      }
    }}>
      <Typography variant='h4'> Welcome To FlavorFusion Bistro</Typography>
      <p>
      Welcome to FlavorFusion Bistro, a culinary heaven where passion meets flavor. Nestled in the heart of Anand, we offer a unique dining experience with a menu crafted from the freshest, locally-sourced ingredients. Our talented chefs blend traditional recipes with modern techniques, creating dishes that are as visually stunning as they are delicious. From our warm, inviting ambiance to our exceptional service, every detail is designed to make you feel at home. Whether you're joining us for a casual lunch, a romantic dinner, or a special celebration, [Restaurant Name] promises an unforgettable gastronomic journey. Come, savor the extraordinary!
      </p>
      <br/>
      <p>
      At FlavorFusion Bistro, we believe that dining is more than just eating; it's an experience to be cherished. Our carefully curated wine list features selections from around the world, perfectly complementing our diverse menu. Our commitment to excellence extends beyond the kitchen, with a dedicated team ensuring your visit is memorable. We also offer private dining options for those special occasions, providing an intimate setting with personalized service. Sustainability is at the heart of our operations, as we strive to minimize our environmental impact. Join us at [Restaurant Name] and discover why we are a beloved destination for food enthusiasts and casual diners alike.
      </p>
    </Box>
    </Layout>
  )
}

export default About