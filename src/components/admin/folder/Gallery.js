import Header from "../homepage/Header";
import { Grid, Box, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

export default function Gallery() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("md"));

  const data = ["a1.jpeg", "a2.jpg", "a3.jpg", "a4.jpg", "a5.jpg", "a6.jpg"];
  const par=["a2.jpg","c2.jpg","c1.jpg","c3.jpg","c4.jpg","a5.jpg","a6.jpg"]

  return (<div>
    <Box>
      <Header />

      <Box sx={{ px: matches ? 6 : 2, mt: 2 }}>
        <Typography
          variant={matches ? "h3" : "h6"}
          sx={{ color: "#003b73", fontWeight: "bold", mb: 1 }}
        >
          Activities
        </Typography>

        <Box sx={{ width: "100%", height: "2px", bgcolor: "#ccc", mb: 3 }} />

        <Grid container spacing={3}>
          {data.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Box sx={{width: "100%", height: 220, overflow: "hidden", borderRadius: 2, boxShadow: 3,}}>
                <img src={item} alt="activity" style={{ width: "100%", height: "100%",objectFit: "cover" }}/>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>

    <div style={{marginTop:20}}>
         <Box sx={{ px: matches ? 6 : 2, mt: 2 }}>
        <Typography
          variant={matches ? "h3" : "h6"}
          sx={{ color: "#003b73", fontWeight: "bold", mb: 1 }}
        >
          Events
        </Typography>

        <Box sx={{ width: "100%", height: "2px", bgcolor: "#ccc", mb: 3 }} />

         <Grid container spacing={3}>
          {par.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Box sx={{width: "100%", height: 220, overflow: "hidden", borderRadius: 2, boxShadow: 3,}}>
                <img src={item} alt="Event" style={{ width: "100%", height: "100%",objectFit: "cover" }}/>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
        

    </div>
  
    </div>);
}
