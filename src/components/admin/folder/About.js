import Header from "../homepage/Header";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import OfferScroll from "../homepage/OfferScroll";

export default function About()
{
    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.up('md'));

    return(<div>
        <div>
            <Header/>
        </div>
        
        <div>
            <div style={{margin:10,marginLeft:60,marginTop:0,fontSize:matches?48:16,color:'#003b73'}}>About Us</div>
              <hr style={{width:'95%'}}/>

              <div style={{display:'flex', flexDirection:matches?'row':'column',padding:5, gap: '50px',alignItems:'center',marginTop:0}}>

                <div style={{flex:1}}> 
                  <img src='b1.webp' alt="School" style={{width:'100%',borderRadius:6,height:'500px'}} />
                </div>

                  <div style={{flex:1,background: '#ffffff', padding: 40, boxShadow:' 10 20px 50px rgba(0,0,0,0.1)'}}>
                    <h2 style={{fontSize:matches?40:18,color:'#003b73',marginBottom:20}}>Welcome To SPS</h2>
                    <p style={{fontSize:16,lineHeight:1.8,color:'#444',marginBottom:15,fontWeight:'bolder'}}>
                     “Learning gives creativity, Creativity leads to thinking, Thinking provides knowledge, 
                      Knowledge makes you great.”
                     </p>

                     <p style={{fontSize:matches?16:12,lineHeight:1.8,color:'#444',marginBottom:15}}>
                       The Sanskriti Public School is devoted towards character building and 
                       all-round personality development covering area of -
                    <ul>
                      <li>Confidence Building</li>
                      <li>Fluency</li>
                      <li>Leadership</li>
                      <li>Physical Development</li>
                    </ul>
                   </p>

             <p style={{fontSize:matches?16:12,lineHeight:1.8,color:'#444',marginBottom:15}}>
              Our primary goal is to make a conscious effort to link group of students to one 
              another across the world and thus initiate understanding of global issues. We provide
              novel sports facilities and plethora of co-curricular activities to ensure a synchronized 
              growth of a child’s body, mind and soul besides keeping them very much attached to the
              elementary roots of Indian culture and ethos while developing in them the global outlook on life.
            </p>

          </div>


        </div>

         <div>
            <div style={{margin:10,marginLeft:60,marginTop:0,fontSize:matches?48:16,color:'#003b73'}}>Why Choose Us ?</div>
            <hr style={{width:'95%'}}/>
            <p  style={{fontSize:matches?16:12,lineHeight:1.8,color:'#444',marginBottom:15,padding:'20px 60px'}}>
                The school comes with an uncompromising commitment. It aims to achieve specific,
                measurable, observable and quantifiable results among all aspirants/students. 
                Because the School has a vision to provide value based education to young minds
                and provide a dynamic learning environment. However, the School aegis for every
                student which strives for excellence through active learning and education. Moreover,
                the School has the core committed faculty which has come from accomplished backgrounds with vast experience
            </p>

        </div>

         <div>
            <div style={{margin:10,marginLeft:60,marginTop:0,fontSize:matches?48:16,color:'#003b73'}}>Our View</div>
            <hr style={{width:'95%'}}/>
            <p  style={{fontSize:matches?16:12,lineHeight:1.8,color:'#444',marginBottom:15,padding:'20px 60px'}}>
                The school comes with an uncompromising commitment. It aims to achieve specific,
                measurable, observable and quantifiable results among all aspirants/students. 
                Because the School has a vision to provide value based education to young minds
                and provide a dynamic learning environment. However, the School aegis for every
                student which strives for excellence through active learning and education. Moreover,
                the School has the core committed faculty which has come from accomplished backgrounds with vast experience
            </p>

        </div>

           <div style={{flex:1,background: '#ffffff', padding: 5, marginLeft:50, boxShadow:' 10 20px 50px rgba(0,0,0,0.1)'}}>
              
                    <h2 style={{fontSize:matches?40:16,color:'#003b73',marginBottom:20}}>CHAIRPERSON MESSAGE</h2>
                    

                     <p style={{fontSize:matches?18:14,lineHeight:1.8,color:'#444',marginBottom:15,fontWeight:'bolder'}}>
                      "Somewhere, something incredible is waiting to be know."
                   </p>
                

             <p style={{fontSize:matches?16:12,lineHeight:1.8,color:'#444',marginBottom:15}}>
                 <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}><img src="chariman.jpeg" style={{width:300 }}/></div>
              I came across this amazing quote quite suddenly when I was looking for some
              information in the internet and realized how relevant it is for all of us:
              children, parents and teachers. There is never any point in the life of a 
              person when he can sit back and say. "There is nothing more to learn, I 
              can relax with the comforting thought that the universe around me is an open 
              book. I know it all."Education is not just about the subjects that are learnt 
              and taught in school. Becoming educated is not restricted to being in school 
              and then in college, gathering certificates and feeling proud for oneself. 
              It is a lifelong exercise that can be unbelievably exciting if only we wish to 
              jump onto the train of experience and take a trip to every conceivable place on the earth. 
              Now we know that this cannot be done literally, so how do we manage it, first in school and 
              then as we go on through the journey of life? First, we all have to on the same page: children, 
              teachers and parents have to understand that education is not restricted to lessons 
              taught in the classroom from text books. Parents and teachers must encourage children to ask as 
              many questions as they can. For it is in wanting to know that will result in actually 
              getting to know. Besides all of the above, that add to children becoming truly educated, 
              schools and teachers must ensure that children have a society of enriching experiences.
            </p>

          </div>

           <div style={{flex:1,background: '#ffffff', padding: 5, marginLeft:50, boxShadow:' 10 20px 50px rgba(0,0,0,0.1)'}}>
                    <h2 style={{fontSize:matches?40:16,color:'#003b73',marginBottom:20}}>PRINCIPAL MESSAGE</h2>
                    

                     <p style={{fontSize:matches?18:14,lineHeight:1.8,color:'#444',marginBottom:15,fontWeight:'bolder'}}>
                      "Children must be taught how to think, not what to think."
                   </p>

             <p style={{fontSize:matches?16:12,lineHeight:1.8,color:'#444',marginBottom:15}}>
                <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}><img src="principal.jpeg" style={{width:300 ,height:300}}/></div>
                We Believe in the perfection that exits in each individual and that can be 
                manifested through the right guidance on the part of the school. There is 
                a spark of genius in every student which needs a teacher to kindle it. 
                We as facilitators try to imbibe in our students the value of courage, 
                honesty, curiosity along with a spirit to work hard and be an achiever 
                which will help make the world deem even better place to live in. 
                SANSKRITI PUBLIC SCHOOL aims at: Mastery in communication skills, clarity 
                and independence in thoughts, an appreciation of scientific economic, mental 
                health and hygiene with ethical and cultural values. We specially seek 
                co-operation of community and parents in this Humans of tomorrow project 
                towards a better society. Constructive suggestions from our respected 
                parents and well-wishers will elevate us on the ladder of success. Let us 
                work together towards a better and happy world!!

            </p>

          </div>

           <div>
            <div style={{margin:10,marginLeft:60,marginTop:0,fontSize:matches?48:16,color:'#003b73'}}>Memorable Moments</div>
            <hr style={{width:'95%'}}/>
            <div style={{margin:50}}>
                <OfferScroll status='bottom'/>
            </div>

        </div>



        </div>
    </div>)
}