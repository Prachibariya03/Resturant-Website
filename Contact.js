import React from 'react';
import Layout from '../components/Layout/Layout';
import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import EmailIcon from '@mui/icons-material/Email';
import CallIcon from '@mui/icons-material/Call';

const Contact = () => {
  return (
    <Layout>
        <Box sx={{my:5,ml:10,"& h4":{fontWeight:'bold',mb:2}}}>
          <Typography variant='h4'>Contact FlavorFusion Bistro</Typography>
          <p>
          Get in touch with FlavorFusion Restaurant! Whether you have a question, feedback, or need a reservation, our team is here to help. Contact us at given Details for any info or help.
          </p>
        </Box>
        <Box sx={{m:3,width:'600px',ml:10,"@media(max-width:600px)":{
          width:'300px'
        }}}>
          <TableContainer component={Paper}>
          <Table aria-label='contact table'>
            <TableHead>
              <TableRow>
                <TableCell sx={{bgcolor:'black',color:'white',}} align='center'>Contact Details:</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>
                  <SupportAgentIcon sx={{color:'red',pt:1}}/> 1800-000-00 (toll-free)
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <EmailIcon sx={{color:'skyblue',pt:1}}/> help@flavorfusion.com
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <CallIcon sx={{color:'green',pt:1}}/> +91-1234567890
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          </TableContainer>
        </Box>
    </Layout>
  )
}

export default Contact