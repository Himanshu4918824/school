
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { useEffect, useState } from 'react';
//import { getData, postData } from '../../../services/FetchNodeAdminServices';
import { Button, Menu, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function MyMenuBar() {

  var navigate = useNavigate()

  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
   /* fetchAllSubCategory(event.currentTarget.value)*/
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

{/*
  const fetchAllCategory = async () => {
    var result = await getData('userinterface/user_display_all_category')
    setCategory(result.data);

  }

  useEffect(function () {
    fetchAllCategory();
  }, [])


  const showCategoryMenu = () => {
    return category.map((item, i) => {

      return (<Button onClick={handleClick} value={item.categoryid} style={{ color: '#fff', margin: 10 }}>{item.categoryname}</Button>)

    })

  }


  const fetchAllSubCategory = async (categoryid) => {
    var result = await postData('userinterface/user_get_all_subcategory_by_categoryid', { categoryid })
    setSubCategory(result.data)

  }

  const showSubCategoryMenu = () => {
    return subCategory.map((item, i) => {

      return (<MenuItem onClick={() => fetchAllProductDetailsBySubCategory(item.subcategoryid)} value={item.categoryid} >{item.subcategoryname}</MenuItem>)

    })

  }


  const fetchAllProductDetailsBySubCategory = async (subcategoryid) => {
    var result = await postData('userinterface/user_display_all_product_details', { subcategoryid: subcategoryid })
    navigate('/showcategory', { state: { postData: result.data } })
  }
    */}

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" style={{ background: '#0c5273', height: 50 }}>
        <Toolbar style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/*showCategoryMenu()*/}

          <Button style={{ color: '#fff', margin: 10 }}>All Category</Button>

          <Menu

            aria-labelledby="demo-positioned-button"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >

            {/*showSubCategoryMenu()*/}


          </Menu>

        </Toolbar>
      </AppBar>
    </Box>
  );
}