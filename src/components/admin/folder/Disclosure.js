import Header from "../homepage/Header";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Link } from "react-router-dom";

export default function Disclosure()
{
     const theme = useTheme();
     const matches = useMediaQuery(theme.breakpoints.up('md'));

    return(<div>
        <div>
            <Header/>
        </div>

        
            <div style={{margin:10,marginLeft:60,marginTop:0,fontSize:matches?48:16,color:'#003b73',fontWeight:'bolder'}}>Gernal Information</div>
              <hr style={{width:'95%',height:"2px"}}/>

              <div style={{width:'90%',marginLeft:50,marginTop:20}}>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow style={{fontWeight:'bold'}}>
                                <TableCell>Sno.</TableCell>
                                <TableCell>Information</TableCell>
                                <TableCell>Details</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            <TableRow>
                                <TableCell>1.</TableCell>
                                <TableCell>Name of the School</TableCell>
                                <TableCell>Sanskriti Public School</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>2.</TableCell>
                                <TableCell>Affiliation No.</TableCell>
                                <TableCell>531551</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>3.</TableCell>
                                <TableCell>School Code</TableCell>
                                <TableCell>41525</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>4.</TableCell>
                                <TableCell>Address</TableCell>
                                <TableCell>Village Khandra, P.O. Shera, Panipat, Haryana (132113)</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>5.</TableCell>
                                <TableCell>Principal Name & Qualification</TableCell>
                                <TableCell>Ms.Jyoti Gehlawat (M.A, M.Ed)</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>6.</TableCell>
                                <TableCell>School email id</TableCell>
                                <TableCell>spskhandra@gmail.com</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>7.</TableCell>
                                <TableCell>Contact Details</TableCell>
                                <TableCell>S9050435037, 8396035037</TableCell>
                            </TableRow>


                        </TableBody>
                    </Table>
                </TableContainer>
              </div>


              

                       


               <div style={{margin:10,marginLeft:60,marginTop:20,fontSize:matches?48:16,color:'#003b73',fontWeight:'bolder'}}>Documents</div>
              <hr style={{width:'95%',height:"2px"}}/>

              <div style={{width:'90%',marginLeft:50,marginTop:20,marginBottom:20}}>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow style={{fontWeight:'bold'}}>
                                <TableCell>Sno.</TableCell>
                                <TableCell>Documents</TableCell>
                                <TableCell>View</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            <TableRow>
                                <TableCell>1.</TableCell>
                                <TableCell>Copies Of Affiliation/Upgradation Letter And Recent Extension Of Affiliation</TableCell> 
                                <TableCell><Link to="https://drive.google.com/file/d/1gqoS3o3OBloggsRLiQR1uF9GIQYKa_zo/view?usp=drive_link" target="">View</Link></TableCell>  
                            </TableRow>

                            <TableRow>
                                <TableCell>2.</TableCell>
                                <TableCell>Copies Of Societies/Trust/Company Registration/Renewal Certificate</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1FRwEDv3TJtRuHEjqnjyk3qqcPvAI3tzz/view?usp=drive_link" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>3.</TableCell>
                                <TableCell>Copy Of No Objection Certificate (NOC)</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1Owtzv0NYDNAMSc2fp3RWg-KbGqfswSpk/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>4.</TableCell>
                                <TableCell>Copies Of Recognition Certificate</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1PgW10xQ0hgn_PazQpzBaBpjZDyK_92k0/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>5.</TableCell>
                                <TableCell>Copy Of Building Safety Certificate</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1e5WZZS8DL9IaHKfANw7wainXaOPkWYl1/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>6.</TableCell>
                                <TableCell>Copy Of Fire Safety Certificate</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1RKo3A6J7dhRUhd7dmqt3CALRu3Vfc-M_/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>7.</TableCell>
                                <TableCell>Copy Of The DEO Certificate</TableCell>
                                  <TableCell><Link to="#" target="">View</Link></TableCell>
                            </TableRow>

                             <TableRow>
                                <TableCell>8.</TableCell>
                                <TableCell>Copy Of valid Water, Health & Sanitation Certificate</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1Si04NSAiixSFI_pOeFvNgcLtr4h8utu0/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                             <TableRow>
                                <TableCell>9.</TableCell>
                                <TableCell>Copy Of The DEO Certificate</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/11bfNGEPOLFqZtxKtZqjpbDTCLZCdAWw9/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>


                        </TableBody>
                    </Table>
                </TableContainer>
              </div>


               <div style={{margin:10,marginLeft:60,marginTop:20,fontSize:matches?48:16,color:'#003b73',fontWeight:'bolder',marginTop:20}}>Result & Academics</div>
              <hr style={{width:'95%',height:"2px"}}/>

              <div style={{width:'90%',marginLeft:50,marginTop:20}}>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow style={{fontWeight:'bold'}}>
                                <TableCell>Sno.</TableCell>
                                <TableCell>Information</TableCell>
                                <TableCell>View</TableCell>
                                
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            <TableRow>
                                <TableCell>1.</TableCell>
                                <TableCell>Fee Structure</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1x8iERYTr5nQXDgO3UNs5AVwuZ6nWhSD7/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>2.</TableCell>
                                <TableCell>Annual Academic Calendar - Junior</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1UjtsGSMIFDBDO7FU_2jEuQo-aLFpk3Ni/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>3.</TableCell>
                                <TableCell>Annual Academic Calendar - Senior</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/17rfZsMhdh2HqP6Zk39pNXVaVd0ZLWW0R/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>4.</TableCell>
                                <TableCell>Exam Calendar</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1cBbrrMZD-5SChiBB3r9FRK9634EbGVEI/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>5.</TableCell>
                                <TableCell>List Of Management Committee</TableCell>
                                  <TableCell><Link to="#" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>6.</TableCell>
                                <TableCell>List Of Parents Teacher's Association</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1N3BD9OGMBUFwAKx7dL0DXO7D3xZtRmAA/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>7.</TableCell>
                                <TableCell>Board Exams Result</TableCell>
                                  <TableCell><Link to="https://drive.google.com/file/d/1fTiOcDH-IeR4MNX2VQbYwI7_oxqIW7MV/view?usp=sharing" target="">View</Link></TableCell>
                            </TableRow>


                        </TableBody>
                    </Table>
                </TableContainer>
              </div>


               <div style={{margin:10,marginLeft:60,marginTop:20,fontSize:matches?48:16,color:'#003b73',fontWeight:'bolder'}}>Staff (Teaching)</div>
              <hr style={{width:'95%',height:"2px"}}/>

              <div style={{width:'90%',marginLeft:50,marginTop:20}}>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow style={{fontWeight:'bold'}}>
                                <TableCell>Sno.</TableCell>
                                <TableCell>Information</TableCell>
                                <TableCell>Details</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            <TableRow>
                                <TableCell>1.</TableCell>
                                <TableCell>Principal</TableCell>
                                <TableCell>1</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>2.</TableCell>
                                <TableCell>Total No. Of Teachers</TableCell>
                                <TableCell>28</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>3.</TableCell>
                                <TableCell>PGT</TableCell>
                                <TableCell>11</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>4.</TableCell>
                                <TableCell>TGT</TableCell>
                                <TableCell>5</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>5.</TableCell>
                                <TableCell>PRT</TableCell>
                                <TableCell>12</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>6.</TableCell>
                                <TableCell>PTI</TableCell>
                                <TableCell>1</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>7.</TableCell>
                                <TableCell>Teachers Section Ratio</TableCell>
                                <TableCell>1:1.5</TableCell>
                            </TableRow>

                             <TableRow>
                                <TableCell>8.</TableCell>
                                <TableCell>Details Of Special Educator</TableCell>
                                <TableCell>1</TableCell>
                            </TableRow>

                             <TableRow>
                                <TableCell>7.</TableCell>
                                <TableCell>Details of Counsellor and Wellness Teacher</TableCell>
                                <TableCell>1</TableCell>
                            </TableRow>


                        </TableBody>
                    </Table>
                </TableContainer>
              </div>


               <div style={{margin:10,marginLeft:60,marginTop:20,fontSize:matches?48:16,color:'#003b73',fontWeight:'bolder',marginBottom:20}}>School Infrastructure</div>
              <hr style={{width:'95%',height:"2px"}}/>

              <div style={{width:'90%',marginLeft:50,marginTop:20}}>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow style={{fontWeight:'bold'}}>
                                <TableCell>Sno.</TableCell>
                                <TableCell>Information</TableCell>
                                <TableCell>Details</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            <TableRow>
                                <TableCell>1.</TableCell>
                                <TableCell>Total Campus Area of the School (in sq mtr)</TableCell>
                                <TableCell>12473</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>2.</TableCell>
                                <TableCell>No. & Size of Classrooms (in sq mtr)</TableCell>
                                <TableCell>22 (1087)</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>3.</TableCell>
                                <TableCell>No. & Size of Laboratories including Computer Labs (in sq mtr)</TableCell>
                                <TableCell>5 (276)</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>4.</TableCell>
                                <TableCell>Internet Facility (Y/N)</TableCell>
                                <TableCell>Y</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>5.</TableCell>
                                <TableCell>No. of Girls Toilet</TableCell>
                                <TableCell>12</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>6.</TableCell>
                                <TableCell>No. of Boys Toilet</TableCell>
                                <TableCell>15</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell>7.</TableCell>
                                <TableCell>No. of Staff Toilet</TableCell>
                                <TableCell>8</TableCell>
                            </TableRow>


                        </TableBody>
                    </Table>
                </TableContainer>
              </div>



       
    </div>)
}