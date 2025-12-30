import Header from "../homepage/Header";
import OfferScroll from "../homepage/OfferScroll";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';


export default function Facilities()
{
     const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.up('md'));

    return(<div>
        <div>
            <Header/>
        </div>

        <div>
            <div style={{margin:10,marginLeft:60,marginTop:0,fontSize:matches?48:16,color:'#003b73'}}>Facilities Offered</div>
              <hr style={{width:'95%'}}/>

               <div style={{display:'flex',flexDirection:matches?'row':'column',padding:'80px 60px', gap: '50px',alignItems:'center'}}>

          <div style={{flex:1,background: '#ffffff', padding: 40, boxShadow:' 0 10px 30px rgba(0,0,0,0.1)'}}>
            <h2 style={{fontSize:matches?40:18,color:'#003b73',marginBottom:20}}>Welcome To SPS</h2>
             <p style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
               SANSKRITI PUBLIC SCHOOL was established in 2017, with the aim to
               provide quality education for pupils from Pre-Primary to XII.
            </p>
<ul>
            <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
               School in 5.25 Acres of land with lush green environment
            </li>

             <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
              Experienced, qualified & dedicated staff
            </li>

             <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
               CCTV cameras in all classrooms for surveillance of the students
            </li>

             <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
                A school of learners
            </li>

             <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
              A great place to be and to learn
            </li>

             <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
               Well equipped labs
            </li>

            <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
              Strive for excellence in Academic, Sports and skills
            </li>

            <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
                Provide the best infrastructure and technology in emerging fields of study and knowledge
            </li>

            <li style={{fontSize:matches?16:14,lineHeight:1.8,color:'#444',marginBottom:15}}>
               Affordable fee
            </li>

</ul>
          </div>

        </div>
              

                <div style={{margin:50}}>
                   <OfferScroll status='bottom'/>
                </div>
            
        </div>
    </div>)
}