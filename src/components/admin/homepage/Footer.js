import React from 'react';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Divider } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import {Typography, } from "@mui/material";

export default function Footer() {
  const navigate = useNavigate();
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up('md')); // Check if screen width is medium or larger

  const data = [
    'jouranal.png',
    'peer-reviewed-journal.png',
    'issn-white.png',
    'cashfree.png',
    'visa-white.png',
    'master-card.png',
  ];

  const showImage = () => {
    return data.map((item, i) => (
      <div key={i} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: matches ? '20px' : '10px', }}>
        <img alt="" src={item} style={{ width: matches ? 200 : 120, height: 'auto' }} />
      </div>
    ));
  };

  return (
    <div style={{ background: '#39527fff', width: '100%', padding: '40px 20px', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', flexDirection: matches ? 'row' : 'column', justifyContent: 'space-between', alignItems: matches ? 'flex-start' : 'center', marginBottom: '40px', }}>
        <div style={{ marginBottom: matches ? '0' : '20px' }}>
           <Typography variant="h6" fontWeight="bold">
              Sanskriti Public School
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
              Shaping young minds with quality education, discipline, and values.
            </Typography>
        </div>

        <div style={{ marginBottom: matches ? '0' : '20px' }}>
          <div style={{ fontSize: 20, fontWeight: 'bold', marginBottom: '10px' }}>Quick Links</div>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: 1.8, cursor: 'pointer' }}>
            <li>Home</li>
            <li>About Us</li>
            <li>Admissions</li>
            <li>Contact</li>
          </ul>

        </div>


        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 'bold', marginBottom: '10px' }}>Contact Us</div>
          <div style={{ fontSize: 14, lineHeight: 1.8 }}>
            <div>WhatsApp us: +919728011723</div>
            <div>Call us: +919050435037</div>
            <div>8:00 AM to 8:00 PM, 365 days</div>
            <div>Village Khandra, P.O. Shera, Distt. Panipat, Haryana (Pin Code : 132113)</div>
            <div style={{ marginTop: '20px' }}>
              For bugs, glitches, or other issues, email us at:
              <br />
              <strong>spskhandra@gmail.com</strong>
            </div>
          </div>
        </div>
      </div>
      <Divider style={{ marginBottom: '40px' }} />

    </div>
  );
}