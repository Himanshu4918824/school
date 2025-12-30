import { Divider } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import OfferScroll from './OfferScroll';

export default function Body()
{
    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.up('md'));

    return(<div>
    <div style={{width:'100%',display:'flex',minHeight:'300px'}}>

        <div style={{flex:1, padding: matches?'60px 40px':'20px 20px', color:'white', textAlign:'center',background: '#003b73',height:matches?'250px':'60px'}}>
          <h1 style={{fontSize:matches?48:14,marginBottom:15}}>Admission <span style={{color:'#ffd200'}}>now!</span> </h1>
         {matches? <p style={{fontSize:18,marginBottom:15}}>Rolling admissions means you can apply today.</p>:<></>}
          <button style={{padding: '12px 28px',background: '#002b5c',color: 'white',  border: 'none', cursor: 'pointer',fontSize:matches?15:10,borderRadius:4}}>START NOW</button>
        </div>


        <div style={{flex:1, padding: matches?'60px 40px':'20px 20px', color:'white', textAlign:'center',background: '#0a62b0',height:matches?'250px':'60px'}}>
          <h1 style={{fontSize:matches?48:14,marginBottom:15}}><span style={{color:'#ffd200'}}>Success</span> Snapshot. </h1>
         {matches?  <p style={{fontSize:18,marginBottom:15}}>SPS has remarkable award winning track record.</p> :<></>}
          <button style={{padding: '12px 28px',background: '#002b5c',color: 'white',  border: 'none', cursor: 'pointer',fontSize:matches?15:10,borderRadius:4}}>READ MORE</button>
        </div>

     </div>


   
         
         <div style={{display:'flex',flexDirection:matches?'row':'column',padding:'10px 6px', gap: '40px',alignItems:'center'}}>

          <div style={{flex:1}}> 
            <img src='b1.webp' alt="School" style={{width:'100%',borderRadius:6}} />
          </div>

          <div style={{flex:1,background: '#ffffff', padding: 40, boxShadow:' 0 10px 30px rgba(0,0,0,0.1)'}}>
            <h2 style={{fontSize:matches?40:20,color:'#003b73',marginBottom:20}}>Welcome To SPS</h2>
             <p style={{fontSize:16,lineHeight:1.8,color:'#444',marginBottom:15}}>
               SANSKRITI PUBLIC SCHOOL was established in 2017, with the aim to
               provide quality education for pupils from Pre-Primary to XII.
            </p>

            <p style={{fontSize:16,lineHeight:1.8,color:'#444',marginBottom:15}}>
              Since its inception, the Pragatians have been working with unflagging
              zeal to achieve their goal. Within a short span of time, the school
              has carved a niche for itself and today it is amongst the best
              institutions of our city.
            </p>
          </div>

        </div>


        <div>
            <div style={{margin:10,marginLeft:60,marginTop:0,fontSize:48,color:'#003b73'}}>Why Choose Us ?</div>
            <hr style={{width:'95%'}}/>
            <p  style={{fontSize:16,lineHeight:1.8,color:'#444',marginBottom:15,padding:'20px 60px'}}>
                The school comes with an uncompromising commitment. It aims to achieve specific,
                measurable, observable and quantifiable results among all aspirants/students. 
                Because the School has a vision to provide value based education to young minds
                and provide a dynamic learning environment. However, the School aegis for every
                student which strives for excellence through active learning and education. Moreover,
                the School has the core committed faculty which has come from accomplished backgrounds with vast experience
            </p>

        </div>


        <div>
            <div style={{margin:10,marginLeft:60,marginTop:0,fontSize:48,color:'#003b73'}}>Memorable Moments</div>
            <hr style={{width:'95%'}}/>
            <div style={{margin:40}}>
                <OfferScroll status='bottom'/>
            </div>

        </div>

        <div>
            
        </div>

    
      


</div>)
}