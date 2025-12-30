import Header from "../homepage/Header";
import { useState } from "react";
import { TextField, Button } from "@mui/material";


export default function Contact() {

    var [name, setName] = useState('');
    var [email, setEmail] = useState('');
    var [phone, setPhone] = useState('');
    var [message, setMessage] = useState('');

 



    return (<div>
        <div>
            <Header />
        </div>

        <div style={{ background: 'lightgrey', color: 'black', width: '100%', height: 250, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginBottom: 40, textAlign: 'center' }}>

            <div style={{ fontSize: '2.2rem', fontWeight: 500, letterSpacing: 1.2 }}>CONTACT US</div>

        </div>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
            <div style={{ fontSize: 20, fontWeight: 500 }}>Addresses:</div>
            <div style={{ fontSize: 16, letterSpacing: 0.5, marginTop: 3, marginLeft: 25 }}>Sanskriti Public School, Village Khandra, P.O. Shera</div>
            <div style={{}}> Distt. Panipat, Haryana (Pin Code : 132113)</div>

        </div>





        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 30, marginBottom: 20, textAlign: 'center' }}>

            <div>
                <i className="bi bi-envelope-fill fs-5"><div>spskhandra@gmail.com</div></i>
            </div>

            <div>
                <i className="bi bi-telephone-fill fs-5"><div> +91 8396035037</div></i>
            </div>

        </div>

        <hr></hr>


        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 40, marginBottom: 40 }}>
            <div style={{ width: 500, height: 'auto', background: "#f7f1e3", padding: 10, margin: 10,borderRadius:10 }}>
                <div className="mb-3 mt-2">
                   <TextField id="outlined-basic" label="Enter Name" variant="standard" fullWidth  value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div className="mb-3 mt-2">
                    <TextField id="outlined-basic" label="Enter Number" variant="standard" fullWidth value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>

                <div className="mb-3 mt-2">
                    <TextField id="outlined-basic" label="Enter Email" variant="standard" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div className="mb-3 mt-2">
                    <TextField id="outlined-basic" label="Enter Message" variant="standard" fullWidth value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>

                <div className="mb-3" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' ,marginTop:10 }}>
                   <Button variant="contained">Submit</Button>
                </div>

            </div>
        </div>
    </div>)
}